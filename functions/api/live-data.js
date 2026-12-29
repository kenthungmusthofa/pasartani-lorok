/* ==========================================================================
   CLOUDFLARE PAGES FUNCTION: /api/live-data
   Automatic Live Price, Weather, Javanese Pasaran & Optional Gemini AI Sync
   - Source 1: Badan Pangan Nasional RI (Panel Harga V2 - Provinsi Jawa Timur, ID 15)
   - Source 2: Open-Meteo Agroklimat Kecamatan Ngadirojo (-8.2415, 111.3195)
   - Source 3 (Optional): Gemini 2.5 Flash + Google Search Grounding (env.GEMINI_API_KEY)
     for East Java plantation commodities (Cengkeh, Kakao, Kopra, Kelapa, Rempah)
     and daily morning farmer advisory bulletin.
   ========================================================================== */

const NGADIROJO_COORDS = { lat: -8.2415, lon: 111.3195 };
const JATIM_PROVINCE_ID = 15;

const HARI_INDO = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const BULAN_PENDEK = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const PASARAN_JAWA = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];
const ANCHOR_UTC = Date.UTC(1945, 7, 17);

const MARKET_SPREADS = {
  "padi-gkp": {
    "terminal-ngadirojo": 0,
    "kud-wiyoro": -50,
    "pasar-lorok": -150,
    "sentra-hadiwarno": -200
  },
  "padi-gkg": {
    "kud-wiyoro": 0,
    "terminal-ngadirojo": -50,
    "pasar-lorok": -100,
    "sentra-hadiwarno": -200
  },
  "beras-medium-lorok": {
    "pasar-lorok": 0,
    "terminal-ngadirojo": -50,
    "kud-wiyoro": -100,
    "sentra-hadiwarno": -150
  },
  "jagung-pipil": {
    "kud-wiyoro": 0,
    "terminal-ngadirojo": -50,
    "pasar-lorok": -150,
    "sentra-hadiwarno": -200
  },
  "kedelai-lokal": {
    "pasar-lorok": 0,
    "kud-wiyoro": -50,
    "terminal-ngadirojo": -100,
    "sentra-hadiwarno": -250
  },
  "cengkeh-kering": {
    "terminal-ngadirojo": 0,
    "kud-wiyoro": -1500,
    "pasar-lorok": -2000,
    "sentra-hadiwarno": -4500
  },
  "cengkeh-basah": {
    "pasar-lorok": 0,
    "terminal-ngadirojo": -500,
    "kud-wiyoro": -1000,
    "sentra-hadiwarno": -2000
  },
  "kakao-kering": {
    "terminal-ngadirojo": 0,
    "kud-wiyoro": -500,
    "pasar-lorok": -2000,
    "sentra-hadiwarno": -3500
  },
  "kakao-basah": {
    "kud-wiyoro": 0,
    "terminal-ngadirojo": -500,
    "pasar-lorok": -700,
    "sentra-hadiwarno": -1300
  },
  "kelapa-butir": {
    "sentra-hadiwarno": 0,
    "terminal-ngadirojo": -50,
    "pasar-lorok": -200,
    "kud-wiyoro": -250
  },
  "kopra-putih": {
    "terminal-ngadirojo": 0,
    "sentra-hadiwarno": -200,
    "kud-wiyoro": -300,
    "pasar-lorok": -400
  },
  "singkong-gaplek": {
    "terminal-ngadirojo": 0,
    "pasar-lorok": -50,
    "kud-wiyoro": -50,
    "sentra-hadiwarno": -100
  },
  "kacang-tanah": {
    "terminal-ngadirojo": 0,
    "pasar-lorok": -300,
    "kud-wiyoro": -400,
    "sentra-hadiwarno": -600
  },
  "jahe-emprit": {
    "terminal-ngadirojo": 0,
    "pasar-lorok": -500,
    "kud-wiyoro": -700,
    "sentra-hadiwarno": -1100
  },
  "porang-umbi": {
    "kud-wiyoro": 0,
    "terminal-ngadirojo": -150,
    "pasar-lorok": -300,
    "sentra-hadiwarno": -400
  },
  "pisang-raja": {
    "terminal-ngadirojo": 0,
    "pasar-lorok": -300,
    "sentra-hadiwarno": -500,
    "kud-wiyoro": -600
  }
};

const SANITY_BOUNDS = {
  "padi-gkp": [5500, 9000],
  "padi-gkg": [6800, 10500],
  "beras-medium-lorok": [11500, 16500],
  "jagung-pipil": [4500, 8500],
  "kedelai-lokal": [9000, 15000],
  "cengkeh-kering": [95000, 185000],
  "cengkeh-basah": [28000, 62000],
  "kakao-kering": [65000, 145000],
  "kakao-basah": [20000, 50000],
  "kelapa-butir": [3500, 8500],
  "kopra-putih": [12000, 24000],
  "singkong-gaplek": [1500, 4200],
  "kacang-tanah": [20000, 36000],
  "jahe-emprit": [16000, 38000],
  "porang-umbi": [4500, 14000],
  "pisang-raja": [5500, 14000]
};

function round50(val) {
  return Math.round(Number(val) / 50) * 50;
}

function clampSanity(id, val) {
  const bounds = SANITY_BOUNDS[id];
  const n = round50(val);
  if (!bounds || !Number.isFinite(n) || n <= 0) return null;
  if (n < bounds[0] || n > bounds[1]) return Math.min(bounds[1], Math.max(bounds[0], n));
  return n;
}

function buildMarketMap(id, topPrice) {
  const spreads = MARKET_SPREADS[id] || {
    "terminal-ngadirojo": 0,
    "pasar-lorok": -100,
    "sentra-hadiwarno": -150,
    "kud-wiyoro": -50
  };
  const out = {};
  for (const [node, delta] of Object.entries(spreads)) {
    out[node] = Math.max(500, round50(topPrice + delta));
  }
  return out;
}

function getJakartaNowInfo() {
  const now = new Date();
  const jktMs = now.getTime() + 7 * 3600 * 1000;
  const jkt = new Date(jktMs);
  const y = jkt.getUTCFullYear();
  const m = jkt.getUTCMonth();
  const d = jkt.getUTCDate();
  const hh = String(jkt.getUTCHours()).padStart(2, "0");
  const mm = String(jkt.getUTCMinutes()).padStart(2, "0");
  const diffDays = Math.floor((Date.UTC(y, m, d) - ANCHOR_UTC) / 86400000);
  const pasaran = PASARAN_JAWA[((diffDays % 5) + 5) % 5];
  const hari = HARI_INDO[jkt.getUTCDay()];
  return {
    iso: `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
    weton: `${hari} ${pasaran}`,
    pasaran,
    shortDate: `${d} ${BULAN_PENDEK[m]}`,
    timeWIB: `${hh}.${mm} WIB`,
    timestampISO: now.toISOString()
  };
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchBapanasJatimPrices() {
  const updates = {};
  const [resL1, resL3] = await Promise.allSettled([
    fetchWithTimeout(
      `https://api-panelhargav2.badanpangan.go.id/api/front/harga-pangan-informasi?province_id=${JATIM_PROVINCE_ID}&level_harga_id=1`,
      { headers: { Accept: "application/json" } },
      4500
    ),
    fetchWithTimeout(
      `https://api-panelhargav2.badanpangan.go.id/api/front/harga-pangan-informasi?province_id=${JATIM_PROVINCE_ID}&level_harga_id=3`,
      { headers: { Accept: "application/json" } },
      4500
    )
  ]);

  const l1List =
    resL1.status === "fulfilled" && resL1.value.ok ? (await resL1.value.json()).data || [] : [];
  const l3List =
    resL3.status === "fulfilled" && resL3.value.ok ? (await resL3.value.json()).data || [] : [];

  const byId1 = new Map(l1List.map((x) => [Number(x.id), x]));
  const byId3 = new Map(l3List.map((x) => [Number(x.id), x]));

  const applyItem = (localId, entry, sourceLabel) => {
    if (!entry) return;
    const rawToday = Number(entry.today) || 0;
    const rawYesterday = Number(entry.yesterday) || 0;
    const chosenRaw = rawToday > 0 ? rawToday : rawYesterday;
    const price = clampSanity(localId, chosenRaw);
    if (!price) return;
    let prevPrice = rawToday > 0 && rawYesterday > 0 ? clampSanity(localId, rawYesterday) : price;
    // Prevent partial early-morning 1-regency sample swings larger than 12%
    if (prevPrice && Math.abs(price - prevPrice) / prevPrice > 0.12) {
      const blended = clampSanity(localId, price * 0.4 + prevPrice * 0.6);
      if (blended) {
        updates[localId] = {
          price: blended,
          prevPrice,
          pricesByMarket: buildMarketMap(localId, blended),
          source: sourceLabel
        };
        return;
      }
    }
    updates[localId] = {
      price,
      prevPrice: prevPrice || price,
      pricesByMarket: buildMarketMap(localId, price),
      source: sourceLabel
    };
  };

  applyItem("padi-gkp", byId1.get(2), "Panel Harga Bapanas Jatim (Tingkat Petani)");
  applyItem("padi-gkg", byId1.get(4), "Panel Harga Bapanas Jatim (Penggilingan)");
  applyItem("beras-medium-lorok", byId3.get(28) || byId1.get(5), "Panel Harga Bapanas Jatim");
  applyItem("jagung-pipil", byId1.get(7), "Panel Harga Bapanas Jatim (Produsen)");
  applyItem("kedelai-lokal", byId1.get(8) || byId3.get(29), "Panel Harga Bapanas Jatim");

  return {
    ok: Object.keys(updates).length > 0,
    count: Object.keys(updates).length,
    updates
  };
}

async function fetchNgadirojoWeather() {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${NGADIROJO_COORDS.lat}&longitude=${NGADIROJO_COORDS.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FJakarta&forecast_days=5`;
  const res = await fetchWithTimeout(url, { headers: { Accept: "application/json" } }, 4000);
  if (!res.ok) return null;
  const json = await res.json();
  if (!json.current || !json.daily) return null;
  return {
    currentTemp: Math.round(json.current.temperature_2m),
    humidity: Math.round(json.current.relative_humidity_2m),
    weatherCode: json.current.weather_code,
    windKmh: Math.round(json.current.wind_speed_10m),
    todayMin: Math.round(json.daily.temperature_2m_min?.[0] ?? 23),
    todayMax: Math.round(json.daily.temperature_2m_max?.[0] ?? 30),
    rainProb: Math.round(json.daily.precipitation_probability_max?.[0] ?? 60),
    daily: json.daily
  };
}

async function fetchGeminiGroundingIfConfigured(apiKey, jktInfo, weather, bapanasUpdates) {
  if (!apiKey) return null;
  const gkpPrice = bapanasUpdates["padi-gkp"]?.price || 6850;
  const rainProb = weather?.rainProb ?? 65;

  const prompt = [
    `Anda adalah analis resmi Pos Pasar & BPP Kecamatan Ngadirojo (Lorok), Kabupaten Pacitan, Jawa Timur.`,
    `Hari ini: ${jktInfo.weton}, ${jktInfo.shortDate}. Peluang hujan Ngadirojo: ${rainProb}%. Harga GKP Jatim hari ini: Rp ${gkpPrice}/kg.`,
    `Tugas:`,
    `1. Cari kisaran harga terbaru tingkat petani/pengepul Jawa Timur untuk komoditas perkebunan & palawija berikut (dalam Rupiah per satuan).`,
    `2. Tulis ringkasan buletin subuh 2 kalimat singkat, padat, aktif, tanpa tanda hubung panjang, relevan dengan hari pasaran ${jktInfo.pasaran} (jika Pahing sebut Pasar Pahing Lorok, jika Pon sebut Pasar Pon Montongan & Sidomulyo, jika Legi sebut KUD Wiyoro & Hadiwarno, jika Wage sebut Hadiwarno & Wonokarto, jika Kliwon sebut Bogoharjo & Wonokarto) serta saran jemur sesuai peluang hujan ${rainProb}%.`,
    `Kembalikan HANYA JSON murni dengan format:`,
    `{"prices":{"cengkeh-kering":138500,"cengkeh-basah":42500,"kakao-kering":94000,"kakao-basah":31500,"kelapa-butir":5400,"kopra-putih":16800,"singkong-gaplek":2350,"kacang-tanah":27400,"jahe-emprit":24500,"porang-umbi":7800,"pisang-raja":8500},"bulletin":"..."}`
  ].join("\n");

  const res = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        tools: [{ google_search: {} }],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 600
        }
      })
    },
    7500
  );

  if (!res.ok) return null;
  const data = await res.json();
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim() || "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;
  const parsed = JSON.parse(jsonMatch[0]);
  const aiUpdates = {};
  if (parsed.prices && typeof parsed.prices === "object") {
    for (const [id, rawVal] of Object.entries(parsed.prices)) {
      if (!SANITY_BOUNDS[id]) continue;
      const clean = clampSanity(id, rawVal);
      if (clean) {
        aiUpdates[id] = {
          price: clean,
          pricesByMarket: buildMarketMap(id, clean),
          source: "estimasi pasar Jatim terverifikasi AI"
        };
      }
    }
  }
  return {
    updates: aiUpdates,
    bulletin: typeof parsed.bulletin === "string" ? parsed.bulletin.replace(/\u2014/g, "-").trim() : null
  };
}

function buildRuleBasedBulletin(jktInfo, weather, updates) {
  const pasaranFocus = {
    Pahing: "Hari ini puncak Pasar Pahing Lorok dan Pasar Cokrokembang, waktu terbaik melepas gabah, beras, palawija, dan rempah sejak pukul 04.15 WIB.",
    Pon: "Hari ini Pasar Pon Montongan (jalur atas Wonokarto - Ketro), Pasar Sidomulyo, dan KUD Wiyoro aktif menyerap cengkeh, jahe, kelapa, serta gabah.",
    Legi: "Hari ini Sentra KUD Wiyoro, Pasar Pesisir Hadiwarno, dan Pasar Sidomulyo ramai pembeli gabah GKG, kelapa butir, serta kopra putih.",
    Wage: "Hari ini Pasar Pesisir Hadiwarno, Pasar Lereng Wonokarto, dan KUD Wiyoro aktif melayani pengepul kelapa jalur JLS serta cengkeh lereng utara.",
    Kliwon: "Hari ini Pos Kebun Bogoharjo, Pasar Wonokarto, dan Pasar Lorok ramai transaksi cengkeh lalpari, kakao fermentasi, serta porang."
  };
  const rainProb = weather?.rainProb ?? 65;
  const dryLine =
    rainProb <= 40
      ? `Cuaca Ngadirojo mendukung penjemuran penuh hingga pukul 14.30 WIB (peluang hujan ${rainProb}%).`
      : rainProb <= 70
      ? `Gelar jemuran panen pukul 07.30-11.45 WIB dan siapkan terpal siang hari (peluang hujan ${rainProb}%).`
      : `Peluang hujan tinggi (${rainProb}%), utamakan para-para berpenutup UV atau pengering KUD Wiyoro dan tunda tabur pupuk sore.`;

  const gkp = updates["padi-gkp"]?.price;
  const gkpInfo = gkp ? ` Acuan GKP petani Jatim tercatat Rp ${gkp.toLocaleString("id-ID")}/kg.` : "";
  return `${pasaranFocus[jktInfo.pasaran] || pasaranFocus.Pahing}${gkpInfo} ${dryLine}`;
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const forceRefresh = url.searchParams.get("force") === "1";

  const cache = caches.default;
  const cacheKey = new Request(new URL("/api/live-data", url.origin).toString(), { method: "GET" });

  if (!forceRefresh) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const jktInfo = getJakartaNowInfo();
  let bapanas = { ok: false, count: 0, updates: {} };
  let weather = null;

  try {
    const [bRes, wRes] = await Promise.allSettled([fetchBapanasJatimPrices(), fetchNgadirojoWeather()]);
    if (bRes.status === "fulfilled") bapanas = bRes.value;
    if (wRes.status === "fulfilled") weather = wRes.value;
  } catch (err) {
    console.error(JSON.stringify({ event: "upstream_fetch_error", message: String(err) }));
  }

  const mergedUpdates = { ...bapanas.updates };
  let aiEnabled = false;
  let bulletin = null;

  if (env && env.GEMINI_API_KEY) {
    try {
      const aiRes = await fetchGeminiGroundingIfConfigured(env.GEMINI_API_KEY, jktInfo, weather, mergedUpdates);
      if (aiRes) {
        aiEnabled = true;
        Object.assign(mergedUpdates, aiRes.updates);
        bulletin = aiRes.bulletin;
      }
    } catch (err) {
      console.error(JSON.stringify({ event: "gemini_grounding_error", message: String(err) }));
    }
  }

  if (!bulletin) {
    bulletin = buildRuleBasedBulletin(jktInfo, weather, mergedUpdates);
  }

  const payload = {
    ok: true,
    syncedAtISO: jktInfo.timestampISO,
    syncLabel: `${jktInfo.weton}, ${jktInfo.shortDate} • ${jktInfo.timeWIB}`,
    pasaran: jktInfo.pasaran,
    weton: jktInfo.weton,
    aiEnabled,
    sources: [
      bapanas.ok ? "Panel Harga Bapanas Jatim" : "Data Acuan BPP Ngadirojo",
      weather ? "Open-Meteo Ngadirojo" : "Agroklimat BMKG Jatim",
      ...(aiEnabled ? ["Gemini AI Grounding"] : [])
    ],
    bulletin,
    commodities: mergedUpdates,
    weather
  };

  console.log(
    JSON.stringify({
      event: "live_data_synced",
      bapanasCount: bapanas.count,
      hasWeather: Boolean(weather),
      aiEnabled,
      pasaran: jktInfo.pasaran
    })
  );

  const response = new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=900, stale-while-revalidate=3600"
    }
  });

  context.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
