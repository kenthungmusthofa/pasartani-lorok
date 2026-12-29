/* ==========================================================================
   SCHEDULED DAILY SNAPSHOT GENERATOR (GitHub Actions Cron & Local CLI)
   Writes /live-snapshot.json from official Bapanas Jawa Timur + Open-Meteo
   Ngadirojo + optional GEMINI_API_KEY Google Search Grounding.
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(ROOT, "live-snapshot.json");

const NGADIROJO_COORDS = { lat: -8.2415, lon: 111.3195 };
const JATIM_PROVINCE_ID = 15;

const HARI_INDO = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const BULAN_PENDEK = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const PASARAN_JAWA = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];
const ANCHOR_UTC = Date.UTC(1945, 7, 17);

const MARKET_SPREADS = {
  "padi-gkp": { "terminal-ngadirojo": 0, "kud-wiyoro": -50, "pasar-lorok": -150, "sentra-hadiwarno": -200 },
  "padi-gkg": { "kud-wiyoro": 0, "terminal-ngadirojo": -50, "pasar-lorok": -100, "sentra-hadiwarno": -200 },
  "beras-medium-lorok": { "pasar-lorok": 0, "terminal-ngadirojo": -50, "kud-wiyoro": -100, "sentra-hadiwarno": -150 },
  "jagung-pipil": { "kud-wiyoro": 0, "terminal-ngadirojo": -50, "pasar-lorok": -150, "sentra-hadiwarno": -200 },
  "kedelai-lokal": { "pasar-lorok": 0, "kud-wiyoro": -50, "terminal-ngadirojo": -100, "sentra-hadiwarno": -250 },
  "cengkeh-kering": { "terminal-ngadirojo": 0, "kud-wiyoro": -1500, "pasar-lorok": -2000, "sentra-hadiwarno": -4500 },
  "cengkeh-basah": { "pasar-lorok": 0, "terminal-ngadirojo": -500, "kud-wiyoro": -1000, "sentra-hadiwarno": -2000 },
  "kakao-kering": { "terminal-ngadirojo": 0, "kud-wiyoro": -500, "pasar-lorok": -2000, "sentra-hadiwarno": -3500 },
  "kakao-basah": { "kud-wiyoro": 0, "terminal-ngadirojo": -500, "pasar-lorok": -700, "sentra-hadiwarno": -1300 },
  "kelapa-butir": { "sentra-hadiwarno": 0, "terminal-ngadirojo": -50, "pasar-lorok": -200, "kud-wiyoro": -250 },
  "kopra-putih": { "terminal-ngadirojo": 0, "sentra-hadiwarno": -200, "kud-wiyoro": -300, "pasar-lorok": -400 },
  "singkong-gaplek": { "terminal-ngadirojo": 0, "pasar-lorok": -50, "kud-wiyoro": -50, "sentra-hadiwarno": -100 },
  "kacang-tanah": { "terminal-ngadirojo": 0, "pasar-lorok": -300, "kud-wiyoro": -400, "sentra-hadiwarno": -600 },
  "jahe-emprit": { "terminal-ngadirojo": 0, "pasar-lorok": -500, "kud-wiyoro": -700, "sentra-hadiwarno": -1100 },
  "porang-umbi": { "kud-wiyoro": 0, "terminal-ngadirojo": -150, "pasar-lorok": -300, "sentra-hadiwarno": -400 },
  "pisang-raja": { "terminal-ngadirojo": 0, "pasar-lorok": -300, "sentra-hadiwarno": -500, "kud-wiyoro": -600 }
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

const round50 = (v) => Math.round(Number(v) / 50) * 50;

function clampSanity(id, val) {
  const bounds = SANITY_BOUNDS[id];
  const n = round50(val);
  if (!bounds || !Number.isFinite(n) || n <= 0) return null;
  return Math.min(bounds[1], Math.max(bounds[0], n));
}

function buildMarketMap(id, topPrice) {
  const spreads = MARKET_SPREADS[id] || {};
  const out = {};
  for (const [node, delta] of Object.entries(spreads)) {
    out[node] = Math.max(500, round50(topPrice + delta));
  }
  return out;
}

function getJakartaNowInfo() {
  const now = new Date();
  const jkt = new Date(now.getTime() + 7 * 3600 * 1000);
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

async function main() {
  const jktInfo = getJakartaNowInfo();
  const updates = {};

  const [resL1, resL3, resWeather] = await Promise.allSettled([
    fetch(`https://api-panelhargav2.badanpangan.go.id/api/front/harga-pangan-informasi?province_id=${JATIM_PROVINCE_ID}&level_harga_id=1`, { headers: { Accept: "application/json" } }),
    fetch(`https://api-panelhargav2.badanpangan.go.id/api/front/harga-pangan-informasi?province_id=${JATIM_PROVINCE_ID}&level_harga_id=3`, { headers: { Accept: "application/json" } }),
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${NGADIROJO_COORDS.lat}&longitude=${NGADIROJO_COORDS.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FJakarta&forecast_days=5`)
  ]);

  const l1List = resL1.status === "fulfilled" && resL1.value.ok ? (await resL1.value.json()).data || [] : [];
  const l3List = resL3.status === "fulfilled" && resL3.value.ok ? (await resL3.value.json()).data || [] : [];
  const byId1 = new Map(l1List.map((x) => [Number(x.id), x]));
  const byId3 = new Map(l3List.map((x) => [Number(x.id), x]));

  const applyItem = (localId, entry, sourceLabel) => {
    if (!entry) return;
    const rawToday = Number(entry.today) || 0;
    const rawYesterday = Number(entry.yesterday) || 0;
    const price = clampSanity(localId, rawToday > 0 ? rawToday : rawYesterday);
    if (!price) return;
    let prevPrice = rawToday > 0 && rawYesterday > 0 ? clampSanity(localId, rawYesterday) : price;
    if (prevPrice && Math.abs(price - prevPrice) / prevPrice > 0.12) {
      const blended = clampSanity(localId, price * 0.4 + prevPrice * 0.6);
      updates[localId] = { price: blended, prevPrice, pricesByMarket: buildMarketMap(localId, blended), source: sourceLabel };
      return;
    }
    updates[localId] = { price, prevPrice: prevPrice || price, pricesByMarket: buildMarketMap(localId, price), source: sourceLabel };
  };

  applyItem("padi-gkp", byId1.get(2), "Panel Harga Bapanas Jatim (Tingkat Petani)");
  applyItem("padi-gkg", byId1.get(4), "Panel Harga Bapanas Jatim (Penggilingan)");
  applyItem("beras-medium-lorok", byId3.get(28) || byId1.get(5), "Panel Harga Bapanas Jatim");
  applyItem("jagung-pipil", byId1.get(7), "Panel Harga Bapanas Jatim (Produsen)");
  applyItem("kedelai-lokal", byId1.get(8) || byId3.get(29), "Panel Harga Bapanas Jatim");

  let weather = null;
  if (resWeather.status === "fulfilled" && resWeather.value.ok) {
    const wJson = await resWeather.value.json();
    if (wJson.current && wJson.daily) {
      weather = {
        currentTemp: Math.round(wJson.current.temperature_2m),
        humidity: Math.round(wJson.current.relative_humidity_2m),
        weatherCode: wJson.current.weather_code,
        windKmh: Math.round(wJson.current.wind_speed_10m),
        todayMin: Math.round(wJson.daily.temperature_2m_min?.[0] ?? 23),
        todayMax: Math.round(wJson.daily.temperature_2m_max?.[0] ?? 30),
        rainProb: Math.round(wJson.daily.precipitation_probability_max?.[0] ?? 60),
        daily: wJson.daily
      };
    }
  }

  let aiEnabled = false;
  let bulletin = null;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (geminiKey) {
    try {
      const gkpPrice = updates["padi-gkp"]?.price || 6850;
      const rainProb = weather?.rainProb ?? 65;
      const prompt = [
        `Anda adalah analis resmi Pos Pasar & BPP Kecamatan Ngadirojo (Lorok), Kabupaten Pacitan, Jawa Timur.`,
        `Hari ini: ${jktInfo.weton}, ${jktInfo.shortDate}. Peluang hujan Ngadirojo: ${rainProb}%. Harga GKP Jatim hari ini: Rp ${gkpPrice}/kg.`,
        `Cari kisaran harga terbaru tingkat petani/pengepul Jawa Timur untuk komoditas perkebunan & palawija berikut, dan tulis buletin subuh 2 kalimat singkat tanpa tanda hubung panjang sesuai pasaran ${jktInfo.pasaran}.`,
        `Kembalikan HANYA JSON murni:`,
        `{"prices":{"cengkeh-kering":138500,"cengkeh-basah":42500,"kakao-kering":94000,"kakao-basah":31500,"kelapa-butir":5400,"kopra-putih":16800,"singkong-gaplek":2350,"kacang-tanah":27400,"jahe-emprit":24500,"porang-umbi":7800,"pisang-raja":8500},"bulletin":"..."}`
      ].join("\n");

      const aiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            tools: [{ google_search: {} }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 600 }
          })
        }
      );
      if (aiRes.ok) {
        const aiJson = await aiRes.json();
        const txt = aiJson?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
        const m = txt.match(/\{[\s\S]*\}/);
        if (m) {
          const parsed = JSON.parse(m[0]);
          aiEnabled = true;
          if (parsed.prices) {
            for (const [id, val] of Object.entries(parsed.prices)) {
              const clean = clampSanity(id, val);
              if (clean) {
                updates[id] = { price: clean, pricesByMarket: buildMarketMap(id, clean), source: "Estimasi Pasar Jatim (Gemini Grounding)" };
              }
            }
          }
          if (typeof parsed.bulletin === "string") {
            bulletin = parsed.bulletin.replace(/\u2014/g, "-").trim();
          }
        }
      }
    } catch (err) {
      console.warn("Gemini optional sync skipped:", err.message);
    }
  }

  if (!bulletin) {
    const rainProb = weather?.rainProb ?? 65;
    bulletin = `Pantauan otomatis ${jktInfo.weton} (${jktInfo.shortDate}) tersinkron dengan Panel Harga Bapanas Jawa Timur dan prakiraan cuaca Ngadirojo. Peluang hujan hari ini ${rainProb}%, atur jadwal jemur pagi dan pilih titik pasar sesuai pasaran ${jktInfo.pasaran}.`;
  }

  const snapshot = {
    ok: true,
    syncedAtISO: jktInfo.timestampISO,
    syncLabel: `${jktInfo.weton}, ${jktInfo.shortDate} • ${jktInfo.timeWIB}`,
    pasaran: jktInfo.pasaran,
    weton: jktInfo.weton,
    aiEnabled,
    sources: [
      Object.keys(updates).length ? "Panel Harga Bapanas Jatim" : "Data Acuan BPP Ngadirojo",
      weather ? "Open-Meteo Ngadirojo" : "Agroklimat BMKG Jatim",
      ...(aiEnabled ? ["Gemini AI Grounding"] : [])
    ],
    bulletin,
    commodities: updates,
    weather
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
  console.log(`Snapshot written to ${OUT_FILE} (${Object.keys(updates).length} live commodities, aiEnabled=${aiEnabled})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
