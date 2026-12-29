/* ==========================================================================
   DATA RESMI PORTAL PASARTANI NGADIROJO LOROK (KEC. NGADIROJO, KAB. PACITAN)
   Mencakup:
   - 16 Komoditas Utama & 4 Titik Serap Pasar Kecamatan
   - 9 Jadwal Pasar Tumpah & Hari Pasaran Jawa (Termasuk Pasar Pahing Lorok & Pasar Pon Montongan)
   - 18 Profil Lengkap Desa se-Kecamatan Ngadirojo (Rekomendasi Panen, Strategi,
     Cuaca Lokal, Dosis Pupuk Resmi, Pengendalian OPT)
   - Rujukan Lembaga Resmi (Kementan, BMKG, Puslitkoka, BSIP Balittro, BPS)
   ========================================================================== */

window.PASARTANI_DATA = {
  meta: {
    portalName: "PasarTani Ngadirojo Lorok",
    agency: "Pusat Informasi Harga Tani, Agroklimat & Profil 18 Desa Kecamatan Ngadirojo",
    region: "Kawasan Terminal Ngadirojo - Lorok, Kab. Pacitan, Jawa Timur",
    coordinates: { lat: -8.2415, lon: 111.3195 },
    verificationOfficer: "Tim Pemantau Harga BPP & Pos Pasar Lorok",
    morningWindow: "04.15 - 07.30 WIB",
    hotline: "0357-481204",
    email: "infotani@ngadirojo-lorok.id",
    address: "Jl. Raya Pacitan - Trenggalek Km 42, Area Terminal Ngadirojo Lorok"
  },

  weatherFallback: {
    seasonLabel: "Puncak Musim Hujan (Dasarian Agroklimat Jawa Timur)",
    tempMin: 23,
    tempMax: 30,
    humidity: 84,
    rainProb: 75,
    windKmh: 16,
    dryingWindow: "07.30 - 11.30 WIB (4 Jam Cerah Pagi)",
    dryingAdvice: "Gelar jemuran gabah, cengkeh, atau kopra maksimal pukul 07.15 WIB di atas terpal lipat. Siapkan penutup sebelum pukul 12.00 WIB karena awan konvektif hujan sore sering turun dari perbukitan utara.",
    fertilizerWeatherRule: "Tabur pupuk pukul 06.30 - 09.00 WIB saat tanah lembap, lalu benamkan atau tutup tanah tipis. Hindari menabur pupuk menjelang hujan deras sore hari agar unsur Nitrogen dan Kalium tidak hanyut.",
    pestWeatherAlert: "Kelembapan udara >80% memicu Wereng Batang Cokelat pada padi sawah lembah, jamur busuk buah pada kakao, serta penularan Bakteri Pembuluh Kayu Cengkeh (BPKC) di lereng utara."
  },

  marketNodes: [
    {
      id: "terminal-ngadirojo",
      shortName: "Terminal Ngadirojo",
      fullName: "Pasar Tumpah Subuh Terminal Ngadirojo Lorok",
      transportCostPerKg: 50,
      peakHours: "03.45 - 07.30 WIB",
      buyerType: "Grosir Antar-Kota & Tengkulak Truk"
    },
    {
      id: "pasar-lorok",
      shortName: "Pasar Induk Lorok",
      fullName: "Pasar Umum Lorok (Kios Dalam & Los Timur)",
      transportCostPerKg: 40,
      peakHours: "05.00 - 10.30 WIB",
      buyerType: "Pedagang Pasar Harian & Pengepul Tetap"
    },
    {
      id: "sentra-hadiwarno",
      shortName: "Sentra Hadiwarno",
      fullName: "Pos Timbang & Pasar Desa Hadiwarno",
      transportCostPerKg: 25,
      peakHours: "05.30 - 09.00 WIB",
      buyerType: "Pengepul Jalur Pesisir Selatan"
    },
    {
      id: "kud-wiyoro",
      shortName: "KUD Tani Wiyoro",
      fullName: "Gudang Serap KUD & Selepan Terpadu Wiyoro",
      transportCostPerKg: 30,
      peakHours: "07.00 - 15.00 WIB",
      buyerType: "Koperasi Tani & Mitra Penggilingan"
    }
  ],

  commodities: [
    {
      id: "padi-gkp",
      name: "Gabah Kering Panen (GKP)",
      category: "Padi",
      price: 6850,
      prevPrice: 6600,
      govRefPrice: 6500,
      unit: "kg",
      moistureStd: "Maks. 25% kadar air, hampa maks. 3%",
      market_location: "Terminal Ngadirojo Lorok",
      best_time: "04.30 - 06.30 WIB",
      demandLevel: "Tinggi",
      note: "Serapan truk penggilingan Ponorogo & lokal naik sejak subuh.",
      history7d: [6450, 6500, 6500, 6550, 6600, 6700, 6850],
      pricesByMarket: {
        "terminal-ngadirojo": 6850,
        "pasar-lorok": 6700,
        "sentra-hadiwarno": 6650,
        "kud-wiyoro": 6800
      }
    },
    {
      id: "padi-gkg",
      name: "Gabah Kering Giling (GKG)",
      category: "Padi",
      price: 8200,
      prevPrice: 8050,
      govRefPrice: 8000,
      unit: "kg",
      moistureStd: "Maks. 14% kadar air, bersih jemur lantai",
      market_location: "Gudang Serap KUD Wiyoro",
      best_time: "07.00 - 11.00 WIB",
      demandLevel: "Tinggi",
      note: "Harga stabil tinggi untuk gabah jemur kering siap masuk selepan.",
      history7d: [7900, 7950, 8000, 8000, 8050, 8100, 8200],
      pricesByMarket: {
        "terminal-ngadirojo": 8150,
        "pasar-lorok": 8100,
        "sentra-hadiwarno": 8000,
        "kud-wiyoro": 8200
      }
    },
    {
      id: "beras-medium-lorok",
      name: "Beras Medium Selepan Lokal",
      category: "Padi",
      price: 13400,
      prevPrice: 13400,
      govRefPrice: 12500,
      unit: "kg",
      moistureStd: "Patahan maks. 15%, putih alami tanpa pemutih",
      market_location: "Pasar Umum Lorok",
      best_time: "05.30 - 09.00 WIB",
      demandLevel: "Stabil",
      note: "Pasokan selepan Wiyoro, Hadiluwih, dan Ngadirojo mencukupi warga.",
      history7d: [13300, 13350, 13400, 13400, 13400, 13400, 13400],
      pricesByMarket: {
        "terminal-ngadirojo": 13350,
        "pasar-lorok": 13400,
        "sentra-hadiwarno": 13250,
        "kud-wiyoro": 13300
      }
    },
    {
      id: "cengkeh-kering",
      name: "Cengkeh Kering Lalpari Super",
      category: "Cengkeh",
      price: 138500,
      prevPrice: 134000,
      govRefPrice: 125000,
      unit: "kg",
      moistureStd: "Kadar air 10-12%, gagang maks. 2%, patah renyah",
      market_location: "Terminal Ngadirojo Lorok",
      best_time: "04.30 - 07.00 WIB",
      demandLevel: "Sangat Tinggi",
      note: "Pengepul pabrik rokok ambil partai karungan di ruko timur Terminal.",
      history7d: [131000, 132000, 132500, 133000, 134000, 136500, 138500],
      pricesByMarket: {
        "terminal-ngadirojo": 138500,
        "pasar-lorok": 136500,
        "sentra-hadiwarno": 134000,
        "kud-wiyoro": 137000
      }
    },
    {
      id: "cengkeh-basah",
      name: "Cengkeh Basah Petik Kebun",
      category: "Cengkeh",
      price: 42500,
      prevPrice: 41000,
      govRefPrice: 38000,
      unit: "kg",
      moistureStd: "Bunga utuh belum mekar, sudah lepas gagang daun",
      market_location: "Pasar Umum Lorok",
      best_time: "05.00 - 08.30 WIB",
      demandLevel: "Tinggi",
      note: "Kiriman kebun Wonokarto, Wonoasri, Bogoharjo, dan Nogosari ramai tiap pagi.",
      history7d: [39500, 40000, 40000, 40500, 41000, 41500, 42500],
      pricesByMarket: {
        "terminal-ngadirojo": 42000,
        "pasar-lorok": 42500,
        "sentra-hadiwarno": 40500,
        "kud-wiyoro": 41500
      }
    },
    {
      id: "kakao-kering",
      name: "Kakao Biji Kering Fermentasi",
      category: "Kakao",
      price: 94000,
      prevPrice: 91500,
      govRefPrice: 85000,
      unit: "kg",
      moistureStd: "Kadar air maks. 7,5%, fermentasi 5 hari, bebas jamur",
      market_location: "Terminal Ngadirojo Lorok",
      best_time: "05.00 - 08.00 WIB",
      demandLevel: "Sangat Tinggi",
      note: "Harga kakao global masih kuat; biji fermentasi dihargai selisih tinggi.",
      history7d: [88000, 89000, 89500, 90000, 91500, 92500, 94000],
      pricesByMarket: {
        "terminal-ngadirojo": 94000,
        "pasar-lorok": 92000,
        "sentra-hadiwarno": 90500,
        "kud-wiyoro": 93500
      }
    },
    {
      id: "kakao-basah",
      name: "Kakao Biji Basah / Asalan Kering",
      category: "Kakao",
      price: 31500,
      prevPrice: 32000,
      govRefPrice: 29000,
      unit: "kg",
      moistureStd: "Biji segar bebas kulit ari tebal dan plasenta buah",
      market_location: "Gudang Serap KUD Wiyoro",
      best_time: "07.00 - 12.00 WIB",
      demandLevel: "Sedang",
      note: "Disarankan jemur & fermentasi dulu untuk tambah nilai Rp 18.000+/kg setara kering.",
      history7d: [32500, 32500, 32200, 32000, 32000, 31800, 31500],
      pricesByMarket: {
        "terminal-ngadirojo": 31000,
        "pasar-lorok": 30800,
        "sentra-hadiwarno": 30200,
        "kud-wiyoro": 31500
      }
    },
    {
      id: "kelapa-butir",
      name: "Kelapa Butir Tua Kupas Sabut",
      category: "Kelapa",
      price: 5400,
      prevPrice: 5100,
      govRefPrice: 4800,
      unit: "butir",
      moistureStd: "Berat kupas di atas 1,1 kg/butir, batok tua cokelat penuh",
      market_location: "Sentra Hadiwarno",
      best_time: "05.00 - 08.00 WIB",
      demandLevel: "Tinggi",
      note: "Truk muatan kelapa ke Trenggalek & Tulungagung parkir pagi di Hadiwarno & Terminal.",
      history7d: [4800, 4900, 5000, 5000, 5100, 5250, 5400],
      pricesByMarket: {
        "terminal-ngadirojo": 5350,
        "pasar-lorok": 5200,
        "sentra-hadiwarno": 5400,
        "kud-wiyoro": 5150
      }
    },
    {
      id: "kopra-putih",
      name: "Kopra Putih Kering Jemur",
      category: "Kelapa",
      price: 16800,
      prevPrice: 16300,
      govRefPrice: 15000,
      unit: "kg",
      moistureStd: "Kadar air maks. 6%, daging putih bersih tidak berasap hitam",
      market_location: "Terminal Ngadirojo Lorok",
      best_time: "04.30 - 07.30 WIB",
      demandLevel: "Tinggi",
      note: "Kopra jemur matahari dihargai Rp 1.400/kg lebih tinggi dibanding kopra asap.",
      history7d: [15800, 16000, 16000, 16100, 16300, 16500, 16800],
      pricesByMarket: {
        "terminal-ngadirojo": 16800,
        "pasar-lorok": 16400,
        "sentra-hadiwarno": 16600,
        "kud-wiyoro": 16500
      }
    },
    {
      id: "jagung-pipil",
      name: "Jagung Pipil Kering Pakan",
      category: "Palawija",
      price: 5650,
      prevPrice: 5500,
      govRefPrice: 5500,
      unit: "kg",
      moistureStd: "Kadar air maks. 15%, biji utuh bebas jamur aflatoksin",
      market_location: "Gudang Serap KUD Wiyoro",
      best_time: "07.00 - 13.00 WIB",
      demandLevel: "Tinggi",
      note: "Serapan peternak ayam petelur Blitar masuk rutin hari Pahing dan Pon.",
      history7d: [5350, 5400, 5450, 5450, 5500, 5550, 5650],
      pricesByMarket: {
        "terminal-ngadirojo": 5600,
        "pasar-lorok": 5500,
        "sentra-hadiwarno": 5450,
        "kud-wiyoro": 5650
      }
    },
    {
      id: "kedelai-lokal",
      name: "Kedelai Lokal Biji Bersih",
      category: "Palawija",
      price: 11200,
      prevPrice: 11200,
      govRefPrice: 10775,
      unit: "kg",
      moistureStd: "Kadar air maks. 13%, sudah tampi bersih kerikil",
      market_location: "Pasar Umum Lorok",
      best_time: "05.30 - 09.30 WIB",
      demandLevel: "Stabil",
      note: "Dibeli langsung perajin tempe tahu se-Kecamatan Ngadirojo dan Sudimoro.",
      history7d: [11000, 11100, 11100, 11200, 11200, 11200, 11200],
      pricesByMarket: {
        "terminal-ngadirojo": 11100,
        "pasar-lorok": 11200,
        "sentra-hadiwarno": 10950,
        "kud-wiyoro": 11150
      }
    },
    {
      id: "singkong-gaplek",
      name: "Singkong Segar & Gaplek Kering",
      category: "Palawija",
      price: 2350,
      prevPrice: 2450,
      govRefPrice: 2200,
      unit: "kg",
      moistureStd: "Umbi segar kupas tanah, potongan tangkai rapat",
      market_location: "Terminal Ngadirojo Lorok",
      best_time: "04.00 - 06.45 WIB",
      demandLevel: "Sedang",
      note: "Diserap perajin kolong klithik Cangkring, Bodag, dan pengepul tepung.",
      history7d: [2550, 2500, 2500, 2450, 2450, 2400, 2350],
      pricesByMarket: {
        "terminal-ngadirojo": 2350,
        "pasar-lorok": 2300,
        "sentra-hadiwarno": 2250,
        "kud-wiyoro": 2300
      }
    },
    {
      id: "kacang-tanah",
      name: "Kacang Tanah Ose (Kupas Kering)",
      category: "Palawija",
      price: 27400,
      prevPrice: 26800,
      govRefPrice: 25000,
      unit: "kg",
      moistureStd: "Biji bernas kering, sortir biji keriput maks. 4%",
      market_location: "Terminal Ngadirojo Lorok",
      best_time: "04.30 - 07.30 WIB",
      demandLevel: "Tinggi",
      note: "Permintaan pedagang pasar Ponorogo meningkat menjelang akhir bulan.",
      history7d: [26200, 26400, 26500, 26600, 26800, 27100, 27400],
      pricesByMarket: {
        "terminal-ngadirojo": 27400,
        "pasar-lorok": 27100,
        "sentra-hadiwarno": 26800,
        "kud-wiyoro": 27000
      }
    },
    {
      id: "jahe-emprit",
      name: "Jahe Emprit Segar Cuci Tanah",
      category: "Rempah",
      price: 24500,
      prevPrice: 23500,
      govRefPrice: 21000,
      unit: "kg",
      moistureStd: "Rimpang tua usia di atas 9 bulan, bebas busuk lunak",
      market_location: "Terminal Ngadirojo Lorok",
      best_time: "04.15 - 07.00 WIB",
      demandLevel: "Tinggi",
      note: "Rimpang lereng Tanjungpuro, Tanjung Lor & Wonokarto diminati bakul jamu.",
      history7d: [22500, 22800, 23000, 23200, 23500, 24000, 24500],
      pricesByMarket: {
        "terminal-ngadirojo": 24500,
        "pasar-lorok": 24000,
        "sentra-hadiwarno": 23400,
        "kud-wiyoro": 23800
      }
    },
    {
      id: "porang-umbi",
      name: "Porang Umbi Bersih Kebun",
      category: "Palawija",
      price: 7800,
      prevPrice: 7500,
      govRefPrice: 7000,
      unit: "kg",
      moistureStd: "Bobot minimal 0,5 kg/umbi, tanah sudah disikat kering",
      market_location: "Gudang Serap KUD Wiyoro",
      best_time: "07.30 - 14.00 WIB",
      demandLevel: "Sedang",
      note: "Penerimaan partai karungan kebun Wonoasri & Wonodadi langsung masuk gudang.",
      history7d: [7200, 7300, 7350, 7400, 7500, 7650, 7800],
      pricesByMarket: {
        "terminal-ngadirojo": 7650,
        "pasar-lorok": 7500,
        "sentra-hadiwarno": 7400,
        "kud-wiyoro": 7800
      }
    },
    {
      id: "pisang-raja",
      name: "Pisang Raja & Kepok Kuning Tua",
      category: "Rempah",
      price: 8500,
      prevPrice: 8500,
      govRefPrice: 7500,
      unit: "sisir",
      moistureStd: "Tua pohon penuh bulat, kulit mulus bebas memar angkut",
      market_location: "Terminal Ngadirojo Lorok",
      best_time: "03.45 - 06.30 WIB",
      demandLevel: "Tinggi",
      note: "Bongkar muat pikap pisang ke Surabaya & Solo paling ramai pukul 04.30 WIB.",
      history7d: [8200, 8300, 8400, 8500, 8500, 8500, 8500],
      pricesByMarket: {
        "terminal-ngadirojo": 8500,
        "pasar-lorok": 8200,
        "sentra-hadiwarno": 8000,
        "kud-wiyoro": 7900
      }
    }
  ],

  /* ==========================================================================
     DAFTAR LENGKAP 18 DESA DI KECAMATAN NGADIROJO (KABUPATEN PACITAN)
     Urutan alfabetis resmi: Bodag s/d Wonosobo
     ========================================================================== */
  villages: [
    {
      id: "desa-bodag",
      name: "Bodag",
      zone: "Perbukitan & Lereng Utara",
      elevation: "140 - 320 mdpl",
      distanceToTerminal: "3,2 km Utara",
      nearestMarket: "Pasar Umum Induk Lorok & KUD Wiyoro",
      recommendedHarvest: ["Singkong Bahan Olahan", "Padi Sawah Terasering / Ketan", "Cengkeh", "Kakao"],
      plantingFocus: "Padi sawah terasering MT I dan tumpangsari ubi kayu varietas rendah sianida untuk bahan baku rengginang serta kerupuk kolong.",
      harvestStrategy: "Panen singkong pada umur 8-9 bulan sebelum serat mengayu agar harga beli perajin kerupuk kolong lokal lebih tinggi Rp 250/kg dibanding harga gaplek biasa. Untuk gabah, manfaatkan KUD Wiyoro sebelum dibawa ke Terminal.",
      localWeatherNote: "Curah hujan menengah-tinggi dengan aliran limpasan lereng cepat. Perkuat pematang terasering sawah supaya pupuk dasar tidak tergerus hujan.",
      fertilizerAdvice: "Padi Terasering: Urea 225 kg/ha + NPK Phonska 250 kg/ha + kompos 2 ton/ha (3 tahap: 7, 21, 35 HST). Cengkeh Produktif: NPK 400 g/pohon dibagi awal & akhir musim hujan (Acuan PHSL Kementan & BSIP Balittro).",
      pestControl: "Waspada blas daun padi di sawah lembap lereng dan penggerek batang cengkeh; pangkas cabang tidak produktif agar sinar matahari pagi masuk ke tajuk."
    },
    {
      id: "desa-bogoharjo",
      name: "Bogoharjo",
      zone: "Perbukitan & Lereng Utara",
      elevation: "180 - 410 mdpl",
      distanceToTerminal: "4,1 km Timur Laut",
      nearestMarket: "Pos Kumpul Kebun Bogoharjo & Terminal Ngadirojo",
      recommendedHarvest: ["Cengkeh Kering Lalpari", "Kakao Biji Fermentasi", "Kelapa Lereng", "Porang"],
      plantingFocus: "Rehabilitasi tajuk kakao rakyat, sulam cengkeh unggul Zanzibar, dan budidaya porang di bawah naungan kebun campuran.",
      harvestStrategy: "Petik bunga cengkeh saat kepala bunga penuh berwarna merah muda namun belum mekar. Kumpulkan hasil kakao kelompok tani untuk fermentasi kotak kayu 5 hari agar laku Rp 94.000/kg di pasaran Kliwon.",
      localWeatherNote: "Embun pagi tebal dan hujan orografis sering turun mulai pukul 13.00 WIB. Jemur cengkeh di para-para panggung berventilasi supaya tidak berjamur.",
      fertilizerAdvice: "Cengkeh (>5 th): Pupuk kandang matang 20 kg + NPK 15-15-15 sebanyak 400-500 g/pohon/tahun. Kakao Berbuah: NPK 13-6-27+4 dosis 250-300 g/pohon + Dolomit 200 g di alur piringan tajuk (Acuan Puslitkoka).",
      pestControl: "Cegah Penggerek Buah Kakao (PBK) dengan panen sering seminggu sekali dan sarungisasi buah ukuran 8-10 cm memakai plastik berlubang bawah."
    },
    {
      id: "desa-cangkring",
      name: "Cangkring",
      zone: "Lembah Sungai Lorok",
      elevation: "35 - 125 mdpl",
      distanceToTerminal: "2,4 km Utara-Barat",
      nearestMarket: "Pasar Umum Induk Lorok & Terminal Ngadirojo",
      recommendedHarvest: ["Padi Sawah (GKP/GKG)", "Singkong Olahan Kolong Klithik", "Kelapa", "Jagung"],
      plantingFocus: "Padi sawah lembah Sungai Lorok-Sungai Cangkring sistem Jajar Legowo 2:1, disusul palawija jagung dan singkong manis.",
      harvestStrategy: "Pasok singkong segar pilihan langsung ke sentra rumah produksi Kolong Klithik dusun Sidorejo dan Salamrejo untuk menghemat ongkos angkut. Jual gabah kering panen pada pukul 04.30 WIB di Terminal Ngadirojo.",
      localWeatherNote: "Berada di cekungan pertemuan Sungai Lorok dan Sungai Cangkring sehingga muka air tanah tinggi; bersihkan saluran pembuangan sawah setiap habis hujan lebat.",
      fertilizerAdvice: "Padi Sawah Lembah Aluvial: Urea 200-250 kg/ha + NPK 250 kg/ha + pupuk organik 1,5 ton/ha. Jangan berlebihan Urea di musim hujan agar batang padi kokoh tidak mudah rebah (Acuan Kementan).",
      pestControl: "Pantau populasi Wereng Batang Cokelat (WBC) di pangkal rumpun seminggu sekali; lestarikan laba-laba musuh alami dan keringkan sawah berkala (intermiten)."
    },
    {
      id: "desa-cokrokembang",
      name: "Cokrokembang",
      zone: "Lembah Sungai Lorok",
      elevation: "40 - 165 mdpl",
      distanceToTerminal: "2,6 km Barat Daya",
      nearestMarket: "Pasar Hasil Bumi Cokrokembang (Pahing) & Terminal Ngadirojo",
      recommendedHarvest: ["Jagung Pipil Kering", "Kacang Tanah Ose", "Singkong / Gaplek", "Padi Tadah Hujan"],
      plantingFocus: "Optimalisasi sawah tadah hujan varietas padi umur genjah (Inpari 32/42) dan rotasi cepat jagung hibrida serta kacang tanah tegalan.",
      harvestStrategy: "Pipil dan jemur jagung hingga kadar air maksimal 15% sebelum dijual ke KUD Wiyoro atau pasar Pahing Cokrokembang agar bebas potongan harga pakan ternak.",
      localWeatherNote: "Suhu siang cukup terik dengan angin lembah lancar; sangat mendukung pengeringan palawija biji-bijian pada pukul 08.00 - 12.00 WIB.",
      fertilizerAdvice: "Jagung Lahan Kering/Tadah Hujan: Urea 300-350 kg/ha (bertahap umur 10, 30, 45 HST) + NPK 250-300 kg/ha. Kacang Tanah: tambahkan kapur pertanian/Dolomit 300-500 kg/ha saat olah tanah agar polong bernas (Acuan Balitkabi Kementan).",
      pestControl: "Waspada penyakit bulai (*Peronosclerospora*) pada jagung muda; gunakan benih tahan bulai dan cabut tanaman bergejala daun belang kuning sejak umur 14 HST."
    },
    {
      id: "desa-hadiluwih",
      name: "Hadiluwih",
      zone: "Lembah Sungai Lorok",
      elevation: "30 - 115 mdpl",
      distanceToTerminal: "2,1 km Barat",
      nearestMarket: "Terminal Ngadirojo Lorok & Gudang KUD Wiyoro",
      recommendedHarvest: ["Padi Sawah Produktif (GKP & GKG)", "Beras Medium", "Kedelai Lokal", "Kacang Tanah"],
      plantingFocus: "Intensifikasi lumbung padi sawah di dusun Gareng Kidul, Gareng Lor, Nglebeng, dan Bandarangin dengan benih bersertifikat label ungu/biru.",
      harvestStrategy: "Panen padi saat 90-95% bulir malai menguning memakai sabit bergerigi atau *combine* kecil, rontokkan di atas terpal lebar. Tahan sebagian menjadi GKG (kadar air 14%) untuk selisih tambah Rp 1.350/kg.",
      localWeatherNote: "Dataran sawah terbuka mendapat penyinaran matahari penuh sejak pukul 06.30 WIB, namun rawan angin kencang saat hujan deras yang merobohkan padi menjelang panen.",
      fertilizerAdvice: "Padi Sawah Intensif: Urea 225 kg/ha + NPK 250-300 kg/ha. Gunakan Bagan Warna Daun (BWD) pada umur 28-35 HST di pendampingan PPL BPP Ngadirojo supaya takaran Urea susulan tepat sasaran (Acuan PHSL Kementan).",
      pestControl: "Kendalikan tikus sawah secara serentak pra-tanam (gropyokan & burung hantu *Tyto alba*) serta cegah Hawar Daun Bakteri (kresek) dengan pemupukan Kalium cukup."
    },
    {
      id: "desa-hadiwarno",
      name: "Hadiwarno",
      zone: "Pesisir Selatan & JLS",
      elevation: "10 - 95 mdpl",
      distanceToTerminal: "3,2 km Selatan",
      nearestMarket: "Pasar Tumpah Pesisir Hadiwarno (Legi & Wage)",
      recommendedHarvest: ["Kelapa Butir Tua", "Kopra Putih Jemur", "Padi Sawah Pesisir", "Jagung"],
      plantingFocus: "Peremajaan kelapa dalam pesisir, pengolahan kopra putih bebas asap, dan padi toleran salinitas ringan di lahan dekat muara.",
      harvestStrategy: "Petik kelapa tua berumur 11-12 bulan (sabut cokelat kering, air kocokan nyaring). Pasarkan langsung pada pasaran Legi dan Wage di simpang Hadiwarno saat truk JLS tujuan Trenggalek dan Tulungagung memuat barang.",
      localWeatherNote: "Angin laut Samudra Hindia bertiup kencang membawa uap garam dengan sinar matahari siang kuat. Cocok untuk rumah pengering kopra berplastik UV agar putih bersih.",
      fertilizerAdvice: "Kelapa Dalam Produktif: Pupuk kandang 15-20 kg/pohon + NPK 1,0-1,5 kg/pohon/tahun (dibagi 2 kali: awal & akhir musim hujan) dibenamkan melingkar radius 1,5 m dari batang (Acuan Balit Palma Kementan).",
      pestControl: "Bersihkan tumpukan batang kelapa lapuk dan kotoran ternak terbuka untuk memutus sarang kumbang badak (*Oryctes rhinoceros*) perusak pucuk janur kelapa."
    },
    {
      id: "desa-ngadirojo",
      name: "Ngadirojo",
      zone: "Lembah Sungai Lorok",
      elevation: "25 - 90 mdpl",
      distanceToTerminal: "0 - 0,8 km (Pusat Kecamatan)",
      nearestMarket: "Terminal Ngadirojo Lorok & Pasar Umum Induk Lorok",
      recommendedHarvest: ["Padi Sawah (GKP/Beras)", "Kedelai Lokal Bahan Tempe", "Pisang Raja/Kepok", "Sayur Pekarangan"],
      plantingFocus: "Padi sawah irigasi teknis/semi-teknis, kedelai lokal pemasok perajin tahu-tempe pasar kota Lorok, dan hortikultura pekarangan cepat panen.",
      harvestStrategy: "Manfaatkan keunggulan jarak nol kilometer ke Terminal Ngadirojo: bawa komoditas segar pukul 04.00 WIB untuk menangkap harga beli pertama tengkulak luar kota sebelum pasokan desa jauh turun.",
      localWeatherNote: "Suhu harian hangat 24-31°C dengan drainase pusat kecamatan relatif baik; tetap waspadai hujan lebat mendadak sore hari saat menjemur gabah.",
      fertilizerAdvice: "Padi Sawah: Urea 225 kg/ha + NPK 250 kg/ha. Kedelai: NPK 150 kg/ha + SP-36 100 kg/ha + inokulan *Rhizobium* pada benih sebelum tanam agar bintil akar pengikat Nitrogen terbentuk maksimal (Acuan Balitkabi).",
      pestControl: "Pasang perangkap likat kuning di pematang kedelai dan cabai pekarangan untuk menekan kutu kebul pembawa virus kuning tanpa residu pestisida berlebih."
    },
    {
      id: "desa-nogosari",
      name: "Nogosari",
      zone: "Perbukitan & Lereng Utara",
      elevation: "170 - 420 mdpl",
      distanceToTerminal: "4,6 km Utara",
      nearestMarket: "Pos Kumpul Bogoharjo & Terminal Ngadirojo",
      recommendedHarvest: ["Cengkeh Kering & Basah", "Kakao Fermentasi", "Jahe Emprit", "Singkong"],
      plantingFocus: "Tumpangsari jahe emprit di sela tegakan muda cengkeh/kakao serta penguatan teras bangku lahan miring.",
      harvestStrategy: "Panen jahe emprit pada umur tua (>9-10 bulan) saat daun mulai mengering supaya bobot susut rendah dan minyak atsiri pedas; cuci tanah bersih lalu tiriskan angin sebelum ditimbang subuh di Terminal.",
      localWeatherNote: "Kelembapan tanah lereng bertahan lama namun rawan genangan lokal di cekungan kebun; buat parit cacing antar-barisan rimpang jahe.",
      fertilizerAdvice: "Jahe Emprit: Pupuk kandang sapi/kambing matang 15-20 ton/ha sebagai dasar + Urea 200 kg/ha + SP-36 150 kg/ha + KCl 150 kg/ha bertahap umur 1, 2, dan 3 bulan (Acuan BSIP Balittro).",
      pestControl: "Cegah busuk rimpang/layu bakteri jahe (*Ralstonia*) dengan benih sehat, drainase lancar, dan penaburan agens hayati *Trichoderma* bersama pupuk kandang."
    },
    {
      id: "desa-pagerejo",
      name: "Pagerejo",
      zone: "Lembah Sungai Lorok",
      elevation: "75 - 230 mdpl",
      distanceToTerminal: "3,4 km Timur",
      nearestMarket: "Terminal Ngadirojo Lorok & Pasar Umum Lorok",
      recommendedHarvest: ["Kakao Rakyat", "Padi Sawah", "Kelapa Butir", "Pisang Raja"],
      plantingFocus: "Integrasi sawah lembah dengan kebun kakao-kelapa di lahan pekarangan dan lereng bawah serta pemanfaatan limbah kulit kakao untuk kompos.",
      harvestStrategy: "Panen tandan pisang raja saat sudut buah sudah membulat penuh (tua pohon 85%), lapisi daun pisang kering di keranjang motor supaya kulit mulus dan dihargai kelas super Rp 8.500/sisir.",
      localWeatherNote: "Peralihan lembah ke bukit membuat udara pagi sejuk dan siang hangat; ideal untuk proses pemeraman fermentasi biji kakao dalam kotak kayu tertutup daun pisang.",
      fertilizerAdvice: "Kakao Produktif: NPK 13-6-27+4 dosis 250 g/pohon (2x setahun) + kompos kulit buah kakao yang sudah difermentasi 10-15 kg/pohon. Pisang: NPK 200 g/rumpun tiap 3 bulan (Acuan Puslitkoka & Balitbu).",
      pestControl: "Cegah penyakit darah/layu bakteri pisang dengan membungkus jantung/tandan muda dan mensterilkan sabit panen memakai larutan disinfektan atau api."
    },
    {
      id: "desa-sidomulyo",
      name: "Sidomulyo",
      zone: "Pesisir Selatan & JLS",
      elevation: "10 - 110 mdpl",
      distanceToTerminal: "4,8 km Tenggara",
      nearestMarket: "Pasar Tumpah Pagi Sidomulyo (Legi & Pon) & JLS",
      recommendedHarvest: ["Kelapa Dalam & Muda", "Kopra Putih", "Pisang Kepok/Raja", "Singkong"],
      plantingFocus: "Kelapa pesisir sepanjang koridor Pantai Soge - JLS, pisang tahan kering, dan palawija lahan pasir berlempung.",
      harvestStrategy: "Bagi dua segmen kelapa: jual kelapa muda segar ke warung wisata koridor JLS Pantai Soge saat akhir pekan, dan olah kelapa tua menjadi kopra putih untuk dijual partai karungan ke Terminal Ngadirojo hari Pon.",
      localWeatherNote: "Penyinaran matahari pesisir sangat tinggi dengan hembusan angin selatan kencang; pasang tanaman pemecah angin di tepi kebun pisang agar daun tidak robek.",
      fertilizerAdvice: "Kelapa Pesisir: Organik 15 kg/pohon + NPK 1,2 kg/pohon/tahun (unsur Kalium/KCl tinggi sangat dibutuhkan kelapa untuk menebalkan daging buah kopra). Lahan berpasir wajib tambah bahan organik (Acuan Balit Palma).",
      pestControl: "Awasi hama kutu perisai (*Aspidiotus destructor*) pada daun kelapa saat kemarau/pancaroba; pangkas pelepah tua yang mengering secara teratur."
    },
    {
      id: "desa-tanjung-lor",
      name: "Tanjung Lor",
      zone: "Perbukitan & Lereng Utara",
      elevation: "190 - 460 mdpl",
      distanceToTerminal: "5,0 km Barat Laut",
      nearestMarket: "Pasar Pon Montongan, Pasar Umum Lorok & Terminal Ngadirojo",
      recommendedHarvest: ["Cengkeh Kering Lalpari", "Jahe Emprit", "Kakao", "Porang"],
      plantingFocus: "Kebun cengkeh dan kakao lereng perbatasan Tulakan, dikombinasikan tanaman sela jahe emprit dan kunyit bernilai jual tunai cepat.",
      harvestStrategy: "Gabungkan muatan panen cengkeh dan jahe antar-anggota kelompok tani dalam satu pikap subuh pukul 04.00 WIB menuju Terminal Ngadirojo agar biaya angkut turun di bawah Rp 35/kg.",
      localWeatherNote: "Kabut pagi dan curah hujan perbukitan barat cukup tinggi; pastikan lantai jemur semen/terpal memiliki kemiringan aliran air agar cepat kering setelah hujan reda.",
      fertilizerAdvice: "Cengkeh Produktif: Pupuk kandang 20 kg/pohon + NPK 400-500 g/pohon + Kieserit/Dolomit 150 g/pohon untuk menetralkan keasaman tanah perbukitan (Acuan BSIP Balittro).",
      pestControl: "Waspada Bakteri Pembuluh Kayu Cengkeh (BPKC): segera potong ranting mati pucuk, olesi bekas potongan dengan bakterisida/fungisida tembaga, dan bersihkan gulma sekitar akar."
    },
    {
      id: "desa-tanjungpuro",
      name: "Tanjungpuro",
      zone: "Pesisir Selatan & JLS",
      elevation: "15 - 150 mdpl",
      distanceToTerminal: "4,5 km Selatan-Timur",
      nearestMarket: "Sentra Hadiwarno, Pasar Sidomulyo & Terminal Ngadirojo",
      recommendedHarvest: ["Kelapa & Kopra", "Jagung Pipil", "Kacang Tanah", "Jahe Emprit"],
      plantingFocus: "Lahan kering pesisir-perbukitan selatan untuk jagung hibrida tahan kekeringan, kacang tanah, serta tegakan kelapa rakyat.",
      harvestStrategy: "Sortir kacang tanah kupas (ose) dari biji keriput di rumah sebelum dibawa ke pasar subuh; selisih harga kacang sortir bersih mencapai Rp 1.800 - Rp 2.400/kg lebih mahal.",
      localWeatherNote: "Tanah kapur-pesisir cepat meresapkan air hujan; manfaatkan awal dan pertengahan musim hujan secara disiplin agar pengisian biji jagung dan polong kacang tidak kekurangan air.",
      fertilizerAdvice: "Jagung Tegalan Selatan: Pupuk organik 2 ton/ha di lubang tanam + Urea 300 kg/ha + NPK 250 kg/ha. Tutup lubang pupuk dengan tanah supaya tidak menguap terkena panas pesisir (Acuan Kementan).",
      pestControl: "Kendalikan ulat grayak jagung (*Spodoptera frugiperda* / FAW) sejak daun muda dengan pengamatan pucuk dan semprot agens hayati *Bacillus thuringiensis* pada sore hari."
    },
    {
      id: "desa-wiyoro",
      name: "Wiyoro",
      zone: "Lembah Sungai Lorok",
      elevation: "30 - 110 mdpl",
      distanceToTerminal: "1,8 km Utara",
      nearestMarket: "Sentra Gabah & Gudang KUD Wiyoro (Dalam Desa)",
      recommendedHarvest: ["Gabah Kering Giling (GKG)", "Gabah Kering Panen (GKP)", "Jagung Pipil", "Kedelai"],
      plantingFocus: "Sentra utama perberasan Kecamatan Ngadirojo, penangkaran benih padi unggul, dan palawija rotasi musim kemarau.",
      harvestStrategy: "Manfaatkan lantai jemur bersama dan alat ukur *moisture tester* digital di Gudang KUD Wiyoro untuk mengolah GKP menjadi GKG (Rp 8.200/kg) atau beras medium tanpa keluar ongkos truk jauh.",
      localWeatherNote: "Lembah datar terbuka dengan akses irigasi baik; atur jadwal tanam serempak satu hamparan untuk memutus siklus hama dan memudahkan panen mekanis.",
      fertilizerAdvice: "Padi Sawah Produktivitas Tinggi: Urea 225-250 kg/ha + NPK 250-300 kg/ha + pengembalian jerami kompos ke sawah untuk menjaga kalium alami tanah (Acuan Buku PHSL Padi Pacitan - Litbang Kementan).",
      pestControl: "Terapkan tanam serempak maksimal selisih 14 hari satu blok irigasi untuk mencegah ledakan penggerek batang padi (sundep/beluk) dan tungro."
    },
    {
      id: "desa-wonoasri",
      name: "Wonoasri",
      zone: "Perbukitan & Lereng Utara",
      elevation: "380 - 650 mdpl",
      distanceToTerminal: "6,5 km Utara",
      nearestMarket: "Pasar Pon Montongan, Pasar Pagi Wonokarto & Terminal Ngadirojo",
      recommendedHarvest: ["Cengkeh Aromatik Dataran Tinggi", "Kakao Fermentasi", "Porang Umbi", "Jahe Merah/Emprit"],
      plantingFocus: "Agroforestri pegunungan ramah konservasi: cengkeh, kakao, porang bawah tegakan kayu rakyat, serta tanaman rempah bernilai ekonomi tinggi.",
      harvestStrategy: "Karena jarak ke Terminal cukup jauh dan menanjak, utamakan menjual komoditas dalam bentuk **kering simpan** (cengkeh lalpari kadar air 11%, kakao kering 7,5%) sehingga sekali angkut bernilai jutaan rupiah.",
      localWeatherNote: "Suhu sejuk 19-27°C dengan curah hujan tinggi dan kabut sore. Gunakan *solar dryer dome* plastik UV sederhana kelompok tani agar pengeringan cengkeh tetap jalan meski mendung.",
      fertilizerAdvice: "Cengkeh Pegunungan: Pupuk kandang kambing/sapi matang 25 kg/pohon + NPK 450 g/pohon/tahun + Dolomit 250 g/pohon di parit melingkar tajuk bagian atas lereng agar tidak hanyut (Acuan BSIP Balittro).",
      pestControl: "Pangkas tunas air kakao dan cabang naungan terlalu rimbun setiap awal musim hujan untuk menekan penyakit Busuk Buah Kakao (*Phytophthora palmivora*)."
    },
    {
      id: "desa-wonodadi-kulon",
      name: "Wonodadi Kulon",
      zone: "Perbukitan & Lereng Utara",
      elevation: "220 - 480 mdpl",
      distanceToTerminal: "5,2 km Utara-Barat",
      nearestMarket: "Pasar Pon Montongan, Pasar Wonokarto & Terminal Ngadirojo",
      recommendedHarvest: ["Cengkeh Kering", "Kakao", "Jagung Tegalan", "Pisang Raja/Kepok"],
      plantingFocus: "Perkebunan rakyat cengkeh dan kakao berlapis tanaman penguat teras (rumput pakan ternak & pisang) untuk integrasi tani-ternak kambing/sapi.",
      harvestStrategy: "Olah kotoran ternak rumah tangga menjadi pupuk kompos kebun untuk memangkas biaya pupuk beli hingga 35%. Jual hasil kebun di Pasar Pon Montongan saat hari Pon atau ke Pasar Pahing Lorok di Terminal.",
      localWeatherNote: "Kontur perbukitan miring membutuhkan rorak (lubang resapan) sedalam 40 cm di sela pohon kakao/cengkeh untuk menampung air hujan dan serasah daun.",
      fertilizerAdvice: "Kakao + Integrasi Ternak: Pupuk kandang fermentasi 15 kg/pohon dimasukkan ke dalam rorak + NPK 13-6-27+4 sebanyak 200-250 g/pohon pada awal & akhir musim hujan (Acuan Puslitkoka).",
      pestControl: "Waspada serangan kepik penghisap buah kakao (*Helopeltis* spp.) saat pucuk dan pentil buah keluar; manfaatkan semut hitam kebun sebagai pengendali hayati alami."
    },
    {
      id: "desa-wonodadi-wetan",
      name: "Wonodadi Wetan",
      zone: "Perbukitan & Lereng Utara",
      elevation: "230 - 490 mdpl",
      distanceToTerminal: "5,3 km Utara-Timur",
      nearestMarket: "Pos Kumpul Bogoharjo, Pasar Wonokarto & Terminal Ngadirojo",
      recommendedHarvest: ["Cengkeh Lalpari", "Kakao Biji Kering", "Porang Umbi", "Jahe Emprit"],
      plantingFocus: "Optimalisasi kebun campuran cengkeh-kakao produktif serta budidaya umbi porang dan rimpang jahe di lahan miring bernaungan.",
      harvestStrategy: "Panen porang saat tanaman sudah dorman (rebah kering alami) dan bersihkan tanah dengan sikat kering sebelum dikirim ke Gudang Serap KUD Wiyoro agar tidak kena potongan tara tanah basah.",
      localWeatherNote: "Hujan lereng turun intensif pada siang-sore hari; hindari penggalian umbi atau penaburan pupuk kimia saat hujan sedang berlangsung.",
      fertilizerAdvice: "Porang Bawah Tegakan: Kompos matang 10-15 ton/ha + NPK 15-15-15 sekitar 20-30 g/tanaman dibagi dua aplikasi saat tunas mekar dan fase pembesaran umbi (Acuan Puslitbangbun Kementan).",
      pestControl: "Jaga kebersihan pangkal batang porang dari gulma rapat untuk mencegah jamur busuk pangkal batang (*Sclerotium*) di musim penghujan."
    },
    {
      id: "desa-wonokarto",
      name: "Wonokarto",
      zone: "Perbukitan & Lereng Utara",
      elevation: "420 - 750 mdpl",
      distanceToTerminal: "5,8 km Utara",
      nearestMarket: "Pasar Pon Montongan (Jalur Ketro) & Pasar Pagi Lereng Wonokarto",
      recommendedHarvest: ["Cengkeh Super Dataran Tinggi", "Jahe Merah & Emprit", "Kakao", "Pisang Pegunungan"],
      plantingFocus: "Sentra cengkeh dataran tinggi berkualitas minyak atsiri tinggi (~700 mdpl) dan rimpang obat (jahe merah/emprit, kapulaga bawah tegakan).",
      harvestStrategy: "Cengkeh dataran tinggi Wonokarto memiliki bobot bunga padat dan aroma tajam; pasarkan partai menengah di Pasar Pon Montongan tiap hari Pon atau turun ke Pasar Pahing Lorok untuk partai karungan Rp 138.500/kg.",
      localWeatherNote: "Titik tertinggi Kecamatan Ngadirojo (hingga 750 mdpl), udara dingin berkabut dan hujan paling awal turun. Wajib gunakan para-para pengering tertutup plastik transparan saat musim hujan.",
      fertilizerAdvice: "Cengkeh Tua Produktif (>10 th): Pupuk organik matang 25-30 kg/pohon + NPK 500 g/pohon/tahun + Boron/mikro dan Dolomit 300 g/pohon untuk mencegah gugur bunga akibat tanah masam pegunungan (Acuan BSIP Balittro).",
      pestControl: "Pantau ketat gejala mati ranting/BPKC dan kutu dompolan putih pada bunga muda; lakukan pemangkasan sanitasi dan sterilisasi gergaji pangkas setiap pindah pohon."
    },
    {
      id: "desa-wonosobo",
      name: "Wonosobo",
      zone: "Perbukitan & Lereng Utara",
      elevation: "320 - 620 mdpl",
      distanceToTerminal: "6,2 km Utara",
      nearestMarket: "Pasar Pon Montongan, Pasar Wonokarto & Terminal Ngadirojo",
      recommendedHarvest: ["Cengkeh Kering", "Jagung Tegalan Lereng", "Singkong / Gaplek Kering", "Kakao"],
      plantingFocus: "Lahan kering perbukitan kapur-pegunungan dengan pola konservasi teras batu/tanaman penguat, jagung hibrida, ubi kayu, dan cengkeh rakyat.",
      harvestStrategy: "Untuk ubi kayu dan jagung lereng jauh, olah menjadi bentuk kering (gaplek kupas putih bersih & jagung pipil kering 14%) lalu pasarkan ke Pasar Pon Montongan tiap hari Pon atau ke Pasar Pahing Lorok.",
      localWeatherNote: "Solum tanah perbukitan kapur relatif tipis sehingga cepat kering saat jeda hujan (kemarau pendek); mulsa daun kering sangat penting untuk menahan kelembapan akar.",
      fertilizerAdvice: "Lahan Perbukitan Kapur: Wajib pupuk kandang minimal 2-3 ton/ha (atau 20 kg/pohon cengkeh) untuk menambah daya simpan air tanah, ditambah Urea + NPK dibenamkan dalam lubang tugal tertutup (Acuan PUTK Kementan).",
      pestControl: "Cegah erosi hara dan serangan jamur akar putih pada tanaman keras dengan menanam tanaman penutup tanah legum serta aplikasi jamur antagonis *Trichoderma*."
    }
  ],

  trustedReferences: [
    {
      code: "PEDOMAN KEMENTAN",
      institution: "Kementerian Pertanian RI (BRMP Pertanian)",
      title: "Rekomendasi Pemupukan N, P, dan K Spesifik Lokasi (PHSL) Padi Sawah & Palawija Kab. Pacitan",
      scope: "Acuan takaran Urea, NPK majemuk, bahan organik kompos, penggunaan Bagan Warna Daun (BWD), serta Perangkat Uji Tanah Sawah/Kering (PUTS/PUTK) bersama PPL BPP.",
      url: "https://pertanian.go.id"
    },
    {
      code: "AGROKLIMAT BMKG",
      institution: "BMKG Stasiun Klimatologi Jawa Timur",
      title: "Prakiraan Cuaca Kecamatan & Buletin Dasarian Agroklimat Jawa Timur",
      scope: "Acuan peluang curah hujan harian, kelembapan udara, perencanaan jendela jemur panen pagi, serta waktu aman aplikasi pupuk agar tidak tercuci limpasan hujan.",
      url: "https://www.bmkg.go.id"
    },
    {
      code: "PEDOMAN PUSLITKOKA",
      institution: "Pusat Penelitian Kopi dan Kakao Indonesia (Jember)",
      title: "Pedoman Teknis Budidaya, Pemupukan NPK Berimbang, Fermentasi 5 Hari & Pengendalian PBK Kakao Rakyat",
      scope: "Acuan dosis NPK formula tinggi Kalium (200-300 g/pohon menghasilkan), pembuatan rorak kebun lereng, sarungisasi buah, dan standar biji kakao fermentasi kadar air 7,5%.",
      url: "https://iccri.net"
    },
    {
      code: "STANDAR BSIP",
      institution: "BSIP Balittro & Balit Palma Kementan",
      title: "Standar Budidaya Cengkeh Rakyat, Jahe Emprit, Kelapa Dalam & Pengendalian BPKC",
      scope: "Acuan pemupukan cengkeh produktif (300-500 g NPK + 15-30 kg organik/pohon), sanitasi Bakteri Pembuluh Kayu Cengkeh, serta pemupukan kelapa kopra (1-1,5 kg NPK/pohon/tahun).",
      url: "https://perkebunan.bsip.pertanian.go.id"
    },
    {
      code: "PERINGATAN PHT",
      institution: "BPTPH Provinsi Jawa Timur & BBPPTP Surabaya",
      title: "Pedoman Pengendalian Hama Terpadu (PHT) & Peringatan Dini OPT Musim Hujan",
      scope: "Acuan pengendalian ramah lingkungan Wereng Batang Cokelat (jajar legowo & musuh alami), ulat grayak jagung, busuk buah *Phytophthora*, dan kumbang *Oryctes* kelapa.",
      url: "https://ditjenbun.pertanian.go.id"
    },
    {
      code: "MONOGRAFI BPS",
      institution: "Badan Pusat Statistik Kabupaten Pacitan",
      title: "Publikasi Resmi Kecamatan Ngadirojo Dalam Angka (Monografi 18 Desa)",
      scope: "Acuan pembagian 18 desa definitif Kecamatan Ngadirojo, rentang ketinggian 10-750 mdpl, serta pemetaan zona pesisir selatan, lembah Sungai Lorok, dan perbukitan utara.",
      url: "https://pacitankab.bps.go.id"
    }
  ],

  markets: [
    {
      id: "mkt-terminal-lorok",
      name: "Pasar Tumpah Subuh Terminal Ngadirojo Lorok",
      mapsQuery: "Terminal Ngadirojo Lorok Pacitan",
      pasaran: ["Legi", "Pahing", "Pon", "Wage", "Kliwon"],
      peakPasaran: ["Pahing"],
      schedule_days: "Setiap Subuh (Pasaran Tumpah Besar: Pahing)",
      hours: "03.30 - 07.45 WIB",
      distanceFromTerminal: "0 meter (Pelataran Timur & Selatan Terminal)",
      location_detail: "Sisi Timur & Selatan Terminal Bus Ngadirojo Lorok, tepi Jl. Nasional Pacitan-Trenggalek",
      topCommodities: ["Cengkeh", "Kakao", "Gabah GKP", "Kopra", "Pisang", "Jahe"],
      crowdStatus: "Sangat Ramai",
      vehicleAccess: "Truk Engkel, Pikap L300, Tossa, Motor Keranjang",
      weighingFacility: "Tersedia Pos Timbang Ulang Resmi Kecamatan",
      description: "Titik temu utama tengkulak besar lintas kabupaten (Trenggalek, Ponorogo, Tulungagung). Tumpah ruah paling padat pada hari pasaran Pahing sejak pukul 03.45 WIB."
    },
    {
      id: "mkt-induk-lorok",
      name: "Pasar Lorok (Pasar Pahing Wiyoro - Ngadirojo)",
      mapsQuery: "Pasar Lorok Ngadirojo Pacitan",
      pasaran: ["Pahing", "Kliwon"],
      peakPasaran: ["Pahing"],
      schedule_days: "Buka Harian (Puncak Pasaran Pahing)",
      hours: "04.30 - 11.30 WIB",
      distanceFromTerminal: "Berhadapan Langsung Barat Terminal Lorok",
      location_detail: "Kawasan Pasar Lorok (Desa Wiyoro - Ngadirojo), berhadapan langsung dengan Terminal Lorok",
      topCommodities: ["Beras Lokal", "Kedelai", "Cengkeh Basah", "Kacang Tanah", "Singkong"],
      crowdStatus: "Ramai",
      vehicleAccess: "Pikap, Becak Barang, Motor Bronjong",
      weighingFacility: "Timbangan Duduk Kios Tetap Tertera Tera Ulang",
      description: "Dikenal warga sebagai Pasar Pahing Lorok karena puncak keramaian pedagang hasil bumi, perajin jajanan tradisional, dan pengepul kios tumpah ruah setiap siklus hari Pahing."
    },
    {
      id: "mkt-pon-montongan",
      name: "Pasar Pon Montongan (Jalur Lereng Wonokarto - Ketro)",
      mapsQuery: "Pasar Montongan Ketro Tulakan Pacitan",
      pasaran: ["Pon"],
      peakPasaran: ["Pon"],
      schedule_days: "Khusus Pasaran Pon (5 Hari Sekali)",
      hours: "04.45 - 11.00 WIB",
      distanceFromTerminal: "9,5 km Utara (Rute Lorok - Wonokarto - Montongan)",
      location_detail: "Dusun Montongan, Desa Ketro, Kec. Tulakan (Perbatasan langsung jalur pegunungan Wonokarto Ngadirojo - tembusan Ngrayun Ponorogo)",
      topCommodities: ["Cengkeh", "Jahe Emprit", "Kakao", "Sayur Pegunungan", "Pisang Raja", "Anyaman Bambu"],
      crowdStatus: "Sangat Ramai Pasaran Pon",
      vehicleAccess: "Pikap Gardan Kuat, Truk Engkel Jalur Pegunungan, Motor Kebun",
      weighingFacility: "Timbangan Duduk & Dacin Pedagang Pengepul Pon",
      description: "Pasar tradisional pegunungan legendaris bernuansa tempo dulu yang hanya buka tiap pasaran Pon. Menjadi pusat jual-beli hasil bumi petani lereng utara Ngadirojo (Wonokarto, Wonoasri, Wonosobo, Tanjung Lor, Wonodadi) dan pedagang perbatasan Pacitan-Ponorogo."
    },
    {
      id: "mkt-hadiwarno",
      name: "Pasar Tumpah Pesisir Hadiwarno",
      pasaran: ["Legi", "Wage"],
      peakPasaran: ["Legi", "Wage"],
      schedule_days: "Pasaran Legi & Wage",
      hours: "05.00 - 09.00 WIB",
      distanceFromTerminal: "3,2 km Selatan Terminal Ngadirojo",
      location_detail: "Simpang Balai Desa Hadiwarno arah Jalur Lintas Selatan (JLS)",
      topCommodities: ["Kelapa Butir", "Kopra Putih", "Jagung", "Singkong"],
      crowdStatus: "Ramai Pasaran",
      vehicleAccess: "Truk Kelapa JLS, Pikap, Motor",
      weighingFacility: "Pos Timbang BUMDes Hadiwarno",
      description: "Sentra utama jual-beli kelapa butir tua dan kopra putih bagi petani Hadiwarno serta Tanjungpuro karena langsung dilalui truk pengangkut jalur selatan."
    },
    {
      id: "mkt-cokrokembang",
      name: "Pasar Hasil Bumi & Palawija Cokrokembang",
      pasaran: ["Pahing"],
      peakPasaran: ["Pahing"],
      schedule_days: "Pasaran Pahing",
      hours: "05.00 - 09.30 WIB",
      distanceFromTerminal: "2,6 km Barat Daya Terminal Ngadirojo",
      location_detail: "Lapangan & Los Pasar Desa Cokrokembang",
      topCommodities: ["Singkong", "Gaplek", "Jagung Pipil", "Kelapa", "Kacang Tanah"],
      crowdStatus: "Ramai Pasaran",
      vehicleAccess: "Pikap & Motor Roda Tiga",
      weighingFacility: "Timbangan Gantung & Duduk Paguyuban Pedagang",
      description: "Titik kumpul hasil tegalan dan palawija kering Cokrokembang serta Hadiluwih sebelum dibawa rombongan ke Terminal Ngadirojo."
    },
    {
      id: "mkt-wiyoro",
      name: "Sentra Gabah & Gudang KUD Wiyoro",
      pasaran: ["Legi", "Pon", "Wage"],
      peakPasaran: ["Legi"],
      schedule_days: "Senin - Sabtu (Ramai Pasaran Legi)",
      hours: "06.30 - 15.00 WIB",
      distanceFromTerminal: "1,8 km Utara Terminal Ngadirojo",
      location_detail: "Jalur Desa Wiyoro dekat Kompleks Selepan & Lantai Jemur KUD",
      topCommodities: ["Gabah GKP", "Gabah GKG", "Jagung Pipil", "Porang", "Kakao"],
      crowdStatus: "Lancar Terjadwal",
      vehicleAccess: "Truk, Traktor Angkut, Pikap, Motor",
      weighingFacility: "Jembatan Timbang Kecil & Moisture Tester Digital",
      description: "Rekomendasi terbaik untuk petani padi Wiyoro, Hadiluwih, Cangkring, dan Bodag yang ingin takaran kadar air transparan memakai alat ukur digital."
    },
    {
      id: "mkt-wonokarto",
      name: "Pasar Pagi Lereng Wonokarto",
      pasaran: ["Wage", "Kliwon"],
      peakPasaran: ["Wage"],
      schedule_days: "Pasaran Wage & Kliwon",
      hours: "04.45 - 08.30 WIB",
      distanceFromTerminal: "5,8 km Utara Terminal Ngadirojo",
      location_detail: "Pertigaan Pasar Desa Wonokarto jalur perbukitan utara",
      topCommodities: ["Cengkeh", "Kakao", "Jahe Emprit", "Pisang Raja"],
      crowdStatus: "Ramai Pagi",
      vehicleAccess: "Pikap Gardan Kuat & Motor Kebun",
      weighingFacility: "Pos Timbang Kelompok Tani Margo Rukun",
      description: "Melayani petani perbukitan utara (Wonokarto, Wonoasri, Wonosobo, Wonodadi Kulon, Wonodadi Wetan) agar hemat ongkos angkut turun lereng."
    },
    {
      id: "mkt-bogoharjo",
      name: "Pos Kumpul Kebun Bogoharjo - Nogosari",
      pasaran: ["Pahing", "Kliwon"],
      peakPasaran: ["Kliwon"],
      schedule_days: "Pasaran Pahing & Kliwon",
      hours: "05.15 - 08.45 WIB",
      distanceFromTerminal: "4,1 km Timur Laut Terminal Ngadirojo",
      location_detail: "Halaman Ruko Pertigaan Desa Bogoharjo arah Nogosari",
      topCommodities: ["Cengkeh Kering", "Cengkeh Basah", "Kakao Fermentasi", "Porang"],
      crowdStatus: "Sedang - Ramai",
      vehicleAccess: "Pikap & Motor",
      weighingFacility: "Timbangan Duduk 300 Kg Terverifikasi",
      description: "Titik transaksi khusus komoditas perkebunan nilai tinggi bagi warga Bogoharjo, Nogosari, Pagerejo, dan Tanjung Lor."
    },
    {
      id: "mkt-sidomulyo",
      name: "Pasar Tumpah Pagi Sidomulyo",
      pasaran: ["Legi", "Pon"],
      peakPasaran: ["Pon"],
      schedule_days: "Pasaran Legi & Pon",
      hours: "05.00 - 08.30 WIB",
      distanceFromTerminal: "4,8 km Tenggara Terminal Ngadirojo",
      location_detail: "Area Pasar Desa Sidomulyo dekat jalur akses Pantai Soge",
      topCommodities: ["Kelapa", "Singkong", "Pisang", "Rempah Rimpang"],
      crowdStatus: "Ramai Pagi",
      vehicleAccess: "Pikap & Motor Bronjong",
      weighingFacility: "Timbangan Duduk Pengelola Pasar Desa",
      description: "Pasar pagi andalan petani wilayah tenggara Lorok (Sidomulyo & Tanjungpuro) untuk menjual hasil kebun sebelum berangkat ke ladang pukul 07.30 WIB."
    }
  ],

  qualityGuides: [
    {
      step: "01",
      title: "Cek Harga Acuan, Cuaca Pagi & Hari Pasaran Pukul 04.00 WIB",
      summary: "Buka halaman ini dari HP sebelum memuat karung ke motor atau pikap. Cek peluang hujan siang dan bandingkan harga Terminal Ngadirojo dengan gudang KUD Wiyoro."
    },
    {
      step: "02",
      title: "Takar Kadar Air Agar Bebas Potongan Rafaksi Berlebih",
      summary: "Gabah GKP standar kadar air maksimal 25%, Cengkeh Kering Lalpari 10-12% (dipatahkan bunyi renyah), Kakao Fermentasi maksimal 7,5%, dan Kopra Putih maksimal 6%."
    },
    {
      step: "03",
      title: "Datang di Jam Bongkar Tengkulak Besar (04.15 - 06.30 WIB)",
      summary: "Di sekitar Terminal Ngadirojo Lorok, truk pembeli dari Ponorogo, Trenggalek, dan Blitar mulai menimbang pukul 04.15 WIB. Datang sebelum pukul 06.30 memberi posisi tawar tertinggi."
    },
    {
      step: "04",
      title: "Gunakan Pos Timbang Ulang Resmi Bila Ragu Timbangan",
      summary: "Petugas Pasar Kecamatan menyediakan timbangan duduk tera resmi di sisi timur Terminal Ngadirojo secara gratis. Timbang karung Anda terlebih dahulu supaya bobot bersih tercatat pasti."
    }
  ],

  officialFacilities: [
    {
      name: "Posko Timbang Ulang & Pantau Harga Terminal Ngadirojo",
      type: "Fasilitas Pasar Kecamatan",
      village: "Desa Ngadirojo (Sisi Timur Terminal)",
      hours: "03.45 - 09.00 WIB (Setiap Hari)",
      service: "Cek berat karung gratis, papan harga pagi, pengaduan selisih timbangan",
      contact: "Petugas Piket Pasar (0357-481204)"
    },
    {
      name: "Balai Penyuluhan Pertanian (BPP) Kecamatan Ngadirojo",
      type: "Instansi Resmi Pertanian (18 Desa Binaan)",
      village: "Jl. Raya Lorok, Desa Ngadirojo",
      hours: "07.30 - 15.30 WIB (Senin - Jumat)",
      service: "Uji tanah PUTS/PUTK gratis, pendampingan PPL 18 desa, e-RDKK pupuk bersubsidi, klinik PHT hama tanaman",
      contact: "Koordinator PPL Kec. Ngadirojo"
    },
    {
      name: "KUD Tani Makmur & Lantai Jemur Bersama Wiyoro",
      type: "Koperasi & Serapan Gabah",
      village: "Desa Wiyoro (1,8 km Utara Terminal)",
      hours: "06.30 - 16.00 WIB (Senin - Sabtu)",
      service: "Pembelian GKP/GKG sesuai HPP, sewa lantai jemur & dryer saat musim hujan, selepan beras",
      contact: "Unit Serap Gabah Wiyoro"
    },
    {
      name: "BUMDes Bersama Lorok Sejahtera (Unit Komoditas 18 Desa)",
      type: "Kemitraan Cengkeh, Kakao & Kopra",
      village: "Kompleks Ruko Pasar Lorok Blok B-4",
      hours: "05.30 - 14.00 WIB (Setiap Hari)",
      service: "Sortasi kakao fermentasi, kemitraan kopra putih tanpa asap, distribusi kotak fermentasi kelompok tani",
      contact: "Pengelola Unit Kebun Lorok"
    }
  ],

  announcements: [
    {
      dateLabel: "Maklumat Harga Acuan",
      badge: "RESMI BPP",
      title: "Harga Pembelian Pemerintah (HPP) Gabah Kering Panen Minimal Rp 6.500/kg",
      body: "Petani padi di Hadiluwih, Wiyoro, Ngadirojo, Cangkring, Cokrokembang, Bodag, Pagerejo, dan Hadiwarno diimbau tidak melepas GKP layak giling di bawah Rp 6.500/kg."
    },
    {
      dateLabel: "Pupuk Bersubsidi 18 Desa",
      badge: "e-RDKK KEMENTAN",
      title: "Penebusan Pupuk Urea & NPK Bersubsidi Cukup Bawa KTP di Kios Resmi Desa",
      body: "Seluruh petani yang terdaftar di Poktan pada 18 desa se-Kecamatan Ngadirojo wajib menerapkan pemupukan berimbang pagi hari dan menambahkan kompos minimal 1,5 - 2 ton/ha."
    },
    {
      dateLabel: "Peringatan Agroklimat",
      badge: "WASPADA OPT HUJAN",
      title: "Gerakan Sanitasi Kebun Cengkeh & Kakao di 9 Desa Perbukitan Utara",
      body: "Kelompok tani Wonokarto, Wonoasri, Wonosobo, Wonodadi Kulon/Wetan, Bogoharjo, Nogosari, Tanjung Lor, dan Bodag diharapkan memangkas cabang lembap guna mencegah BPKC dan busuk buah."
    }
  ]
};
