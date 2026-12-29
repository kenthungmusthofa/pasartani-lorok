import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const SVG_SPRITE = `  <!-- Bespoke Vector SVG Icon Sprite (Zero Raw Unicode) -->
  <svg xmlns="http://www.w3.org/2000/svg" style="display:none;" aria-hidden="true">
    <symbol id="ico-home" viewBox="0 0 24 24">
      <path d="m3 10.5 9-7.5 9 7.5"/>
      <path d="M5 9.5V20h14V9.5"/>
      <path d="M9.5 20v-6h5v6"/>
    </symbol>
    <symbol id="ico-volume" viewBox="0 0 24 24">
      <path d="M11 5 6 9H3v6h3l5 4V5Z"/>
      <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
      <path d="M18.5 5.5a9 9 0 0 1 0 13"/>
    </symbol>
    <symbol id="ico-volume-off" viewBox="0 0 24 24">
      <path d="M11 5 6 9H3v6h3l5 4V5Z"/>
      <path d="m16 9 6 6"/>
      <path d="m22 9-6 6"/>
    </symbol>
    <symbol id="ico-leaf-brand" viewBox="0 0 24 24">
      <path d="M5 19C5 11.5 9.8 6.2 19 5c0 8.2-4.5 14-11.5 14H5Z" fill="currentColor" stroke="none" opacity="0.22"/>
      <path d="M5 19C5 11.5 9.8 6.2 19 5c0 8.2-4.5 14-11.5 14H5Z"/>
      <path d="M5 19c4.2-4.2 8.2-8.2 13-13"/>
    </symbol>
    <symbol id="ico-arrow-right" viewBox="0 0 24 24">
      <path d="M5 12h14"/>
      <path d="m13 6 6 6-6 6"/>
    </symbol>
    <symbol id="ico-arrow-up" viewBox="0 0 24 24">
      <path d="M12 19V5"/>
      <path d="m6 11 6-6 6 6"/>
    </symbol>
    <symbol id="ico-chevron-down" viewBox="0 0 24 24">
      <path d="m6 9 6 6 6-6"/>
    </symbol>
    <symbol id="ico-arrow-up-right" viewBox="0 0 24 24">
      <path d="M7 17 17 7"/>
      <path d="M8 7h9v9"/>
    </symbol>
    <symbol id="ico-refresh" viewBox="0 0 24 24">
      <path d="M21 12a9 9 0 0 0-15.4-6.36L3 8"/>
      <path d="M3 3v5h5"/>
      <path d="M3 12a9 9 0 0 0 15.4 6.36L21 16"/>
      <path d="M16 16h5v5"/>
    </symbol>
    <symbol id="ico-search" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="7"/>
      <path d="m20 20-3.8-3.8"/>
    </symbol>
    <symbol id="ico-printer" viewBox="0 0 24 24">
      <path d="M6 9V3h12v6"/>
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
      <rect x="6" y="14" width="12" height="7" rx="1"/>
    </symbol>
    <symbol id="ico-sliders" viewBox="0 0 24 24">
      <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/>
      <path d="M2 14h4M10 8h4M18 16h4"/>
    </symbol>
    <symbol id="ico-copy" viewBox="0 0 24 24">
      <rect x="9" y="9" width="12" height="12" rx="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </symbol>
    <symbol id="ico-trend-up" viewBox="0 0 24 24">
      <path d="m22 7-8.5 8.5-5-5L2 17"/>
      <path d="M16 7h6v6"/>
    </symbol>
    <symbol id="ico-trend-down" viewBox="0 0 24 24">
      <path d="m22 17-8.5-8.5-5 5L2 7"/>
      <path d="M16 17h6v-6"/>
    </symbol>
    <symbol id="ico-trend-flat" viewBox="0 0 24 24">
      <path d="M4 12h16"/>
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>
    </symbol>
    <symbol id="ico-check" viewBox="0 0 24 24">
      <path d="M20 6 9 17l-5-5"/>
    </symbol>
    <symbol id="ico-spark" viewBox="0 0 24 24">
      <path d="m12 3 2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1L12 3Z"/>
    </symbol>
    <symbol id="ico-pin" viewBox="0 0 24 24">
      <path d="M20 10c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 1 1 16 0Z"/>
      <circle cx="12" cy="10" r="2.8"/>
    </symbol>
    <symbol id="ico-clock" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3.2 2"/>
    </symbol>
    <symbol id="ico-scale" viewBox="0 0 24 24">
      <path d="M12 3v18M5 21h14M4 7h16"/>
      <path d="m5 7-3 6a3 3 0 0 0 6 0L5 7ZM19 7l-3 6a3 3 0 0 0 6 0l-3-6Z"/>
    </symbol>
    <symbol id="ico-plus" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14"/>
    </symbol>
    <symbol id="ico-close" viewBox="0 0 24 24">
      <path d="M18 6 6 18M6 6l12 12"/>
    </symbol>
    <symbol id="ico-sun" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4.2"/>
      <path d="M12 2v2.4M12 19.6V22M4.93 4.93l1.7 1.7M17.37 17.37l1.7 1.7M2 12h2.4M19.6 12H22M4.93 19.07l1.7-1.7M17.37 6.63l1.7-1.7"/>
    </symbol>
    <symbol id="ico-cloud-sun" viewBox="0 0 24 24">
      <path d="M12 2v2M5.2 5.2l1.4 1.4M2 12h2M18.8 5.2l-1.4 1.4"/>
      <path d="M8.2 12.2a4 4 0 1 1 5.6-3.7"/>
      <path d="M17.5 20H9a4 4 0 1 1 .8-7.92A5 5 0 0 1 19.5 14a3 3 0 0 1-2 6Z"/>
    </symbol>
    <symbol id="ico-rain" viewBox="0 0 24 24">
      <path d="M17.5 16H7a4.5 4.5 0 1 1 .9-8.9A5.5 5.5 0 0 1 18.8 9.2 3.5 3.5 0 0 1 17.5 16Z"/>
      <path d="M8 19v2M12 18.5v3M16 19v2"/>
    </symbol>
    <symbol id="ico-mist" viewBox="0 0 24 24">
      <path d="M4 8h16M6 12h14M3 16h13M7 20h11"/>
    </symbol>
    <symbol id="ico-storm" viewBox="0 0 24 24">
      <path d="M17.5 15H7a4.5 4.5 0 1 1 .9-8.9A5.5 5.5 0 0 1 18.8 8.2 3.5 3.5 0 0 1 17.5 15Z"/>
      <path d="m13 14-3 4h4l-2 4"/>
    </symbol>
    <symbol id="ico-droplet" viewBox="0 0 24 24">
      <path d="M12 2.8c3.6 4.5 6.5 7.8 6.5 11.4a6.5 6.5 0 0 1-13 0c0-3.6 2.9-6.9 6.5-11.4Z"/>
    </symbol>
    <symbol id="ico-wind" viewBox="0 0 24 24">
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/>
      <path d="M9.6 4.6A2 2 0 1 1 11 8H2"/>
      <path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>
    </symbol>
    <symbol id="ico-sprout" viewBox="0 0 24 24">
      <path d="M12 21V10"/>
      <path d="M12 13C7.5 13 5 10.2 5 6c4.2 0 7 2.5 7 7Z"/>
      <path d="M12 10c3.8 0 6.5-2.3 6.5-6-3.7 0-6.5 2.3-6.5 6Z"/>
      <path d="M7 21h10"/>
    </symbol>
    <symbol id="ico-shield" viewBox="0 0 24 24">
      <path d="M12 3 4 6.5v5.3c0 5 3.4 8.7 8 10.2 4.6-1.5 8-5.2 8-10.2V6.5L12 3Z"/>
      <path d="m9 12 2 2 4-4"/>
    </symbol>
    <symbol id="ico-grid" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1.5"/>
      <rect x="14" y="3" width="7" height="7" rx="1.5"/>
      <rect x="3" y="14" width="7" height="7" rx="1.5"/>
      <rect x="14" y="14" width="7" height="7" rx="1.5"/>
    </symbol>
    <symbol id="ico-table" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="16" rx="2"/>
      <path d="M3 10h18M3 15h18M9 10v10"/>
    </symbol>
    <symbol id="ico-tag" viewBox="0 0 24 24">
      <path d="M12.6 3H5a2 2 0 0 0-2 2v7.6a2 2 0 0 0 .59 1.41l7.4 7.4a2 2 0 0 0 2.82 0l6.6-6.6a2 2 0 0 0 0-2.82l-7.4-7.4A2 2 0 0 0 12.6 3Z"/>
      <circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none"/>
    </symbol>
    <symbol id="ico-map" viewBox="0 0 24 24">
      <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Z"/>
      <path d="M9 4v14M15 6v14"/>
    </symbol>
    <symbol id="ico-store" viewBox="0 0 24 24">
      <path d="m3 7 1.8-4h14.4L21 7"/>
      <path d="M3 7a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>
      <path d="M5 10v10h14V10M10 20v-5h4v5"/>
    </symbol>
    <symbol id="ico-calc" viewBox="0 0 24 24">
      <rect x="4" y="2" width="16" height="20" rx="2.5"/>
      <path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h8"/>
    </symbol>
    <symbol id="ico-layers" viewBox="0 0 24 24">
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/>
      <path d="m3 12 9 4.5 9-4.5"/>
      <path d="m3 16.5 9 4.5 9-4.5"/>
    </symbol>
    <symbol id="ico-phone" viewBox="0 0 24 24">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>
    </symbol>
    <symbol id="ico-mail" viewBox="0 0 24 24">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-10 6L2 7"/>
    </symbol>
  </svg>`;

const NAV_ITEMS = [
  { key: "beranda", href: "./index.html", label: "Beranda", short: "Beranda", icon: "home", desc: "Ringkasan Eksekutif & Pintasan" },
  { key: "harga", href: "./harga.html", label: "Dashboard Harga", short: "Dashboard", icon: "tag", desc: "16 Komoditas & Rekomendasi Pasar" },
  { key: "desa", href: "./desa.html", label: "18 Desa & Pupuk", short: "18 Desa", icon: "map", desc: "Strategi Panen & Pupuk 18 Desa" },
  { key: "pasar", href: "./pasar.html", label: "Pasaran & Cuaca", short: "Pasaran", icon: "store", desc: "Kalender Jawa, 9 Pasar & Cuaca" },
  { key: "kalkulator", href: "./kalkulator.html", label: "Kalkulator & BPP", short: "Kalkulator", icon: "calc", desc: "Hitung Panen, Mutu & Pos Timbang" }
];

function buildShell({ pageKey, title, description, mainContent }) {
  const mainNavHtml = NAV_ITEMS.map(
    (item) =>
      `          <a href="${item.href}" class="main-nav__link ${item.key === pageKey ? "is-active" : ""}" ${item.key === pageKey ? 'aria-current="page"' : ""}>${item.label}</a>`
  ).join("\n");

  const drawerNavHtml = NAV_ITEMS.map(
    (item) => `          <a href="${item.href}" class="nav-drawer__link ${item.key === pageKey ? "is-active" : ""}" ${item.key === pageKey ? 'aria-current="page"' : ""}>
            <svg class="ico" aria-hidden="true"><use href="#ico-${item.icon}"/></svg>
            <span>${item.label} <small style="display:block;font-size:0.74rem;font-weight:500;color:var(--ink-secondary);">${item.desc}</small></span>
            <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
          </a>`
  ).join("\n");

  const bottomNavHtml = NAV_ITEMS.map(
    (item) => `    <a href="${item.href}" class="mobile-bottom-nav__item ${item.key === pageKey ? "is-active" : ""}" ${item.key === pageKey ? 'aria-current="page"' : ""}>
      <svg class="ico" aria-hidden="true"><use href="#ico-${item.icon}"/></svg>
      <span>${item.short}</span>
    </a>`
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#EA501A">
  <meta name="description" content="${description}">
  <title>${title}</title>

  <link rel="icon" type="image/svg+xml" href="./assets/img/icon.svg">
  <link rel="manifest" href="./manifest.webmanifest">

  <!-- Google Fonts: Lora (Editorial Serif) x Inter (Clean UI & Tabular Data) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lora:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap" rel="stylesheet">

  <!-- Main Editorial Stylesheet -->
  <link rel="stylesheet" href="./assets/css/styles.css?v=15">
</head>
<body data-page="${pageKey}">
  <div class="page-load-bar is-progress" id="pageLoadBar" aria-hidden="true"></div>
  <a href="#konten-utama" class="skip-link">Loncat ke konten utama</a>

${SVG_SPRITE}

  <div class="site-canvas">
    <!-- 1. NAVIGATION BAR -->
    <div class="official-bar">
      <div class="container official-bar__inner">
        <div class="official-badge">
          <span class="official-dot" aria-hidden="true"></span>
          <span class="official-badge__long">PORTAL RESMI 18 DESA KEC. NGADIROJO • LOROK, PACITAN</span>
          <span class="official-badge__short">RESMI KEC. NGADIROJO</span>
        </div>
        <div class="official-bar__meta">
          <span class="pasaran-pill" id="livePasaranBadge">Memuat kalender pasaran...</span>
          <span class="pasaran-pill pasaran-pill--status" id="terminalLiveStatus">Pos Pasar Subuh: Siaga</span>
          <button type="button" class="utility-chip" id="btnPrintReport">
            <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-printer"/></svg>
            <span>Cetak Laporan</span>
          </button>
          <button type="button" class="utility-chip" id="btnOpenOfficerTop">
            <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-sliders"/></svg>
            <span>Update Petugas</span>
          </button>
        </div>
      </div>
    </div>

    <header class="site-header" id="navbar">
      <div class="scroll-progress" id="scrollProgressBar" aria-hidden="true"></div>
      <div class="container site-header__inner">
        <a href="./index.html" class="brand">
          <span class="brand__mark" aria-hidden="true">
            <svg class="ico" viewBox="0 0 24 24"><use href="#ico-leaf-brand"/></svg>
          </span>
          <span class="brand__text">
            <span class="brand__title">PasarTani Lorok</span>
            <span class="brand__sub">18 Desa Kec. Ngadirojo • Pacitan</span>
          </span>
        </a>

        <nav class="main-nav" aria-label="Navigasi Halaman Portal">
${mainNavHtml}
        </nav>

        <div class="header-actions">
          <button type="button" class="btn-sound" id="btnSoundToggle" aria-pressed="true" aria-label="Matikan efek suara" title="Efek suara">
            <svg class="ico ico-sound-on" aria-hidden="true"><use href="#ico-volume"/></svg>
            <svg class="ico ico-sound-off" aria-hidden="true"><use href="#ico-volume-off"/></svg>
          </button>
          <button type="button" class="btn-soft" id="btnShareSummaryTop" title="Salin Ringkasan Harga Hari Ini" aria-label="Salin Ringkasan Harga Hari Ini">
            <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-copy"/></svg>
            <span>Salin</span>
          </button>
          <button type="button" class="btn-split btn-split--refresh" id="btnRefreshHeader" aria-label="Segarkan data harga terbaru">
            <span class="btn-split__text">Segarkan Data</span>
            <span class="btn-split__icon" aria-hidden="true">
              <svg class="ico"><use href="#ico-refresh"/></svg>
            </span>
          </button>
          <button
            type="button"
            class="nav-toggle"
            id="btnNavToggle"
            aria-label="Buka menu halaman"
            aria-expanded="false"
            aria-controls="mobileNavDrawer"
          >
            <span class="nav-toggle__bars" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>
    </header>

    <!-- Slide-In Mobile & Tablet Navigation Drawer -->
    <aside class="nav-drawer" id="mobileNavDrawer" aria-hidden="true" data-lenis-prevent>
      <div class="nav-drawer__backdrop" id="navDrawerBackdrop"></div>
      <div class="nav-drawer__panel" role="dialog" aria-modal="true" aria-label="Menu Halaman Portal PasarTani">
        <div class="nav-drawer__head">
          <div class="brand">
            <span class="brand__mark" aria-hidden="true">
              <svg class="ico" viewBox="0 0 24 24"><use href="#ico-leaf-brand"/></svg>
            </span>
            <span class="brand__text">
              <span class="brand__title">PasarTani Lorok</span>
              <span class="brand__sub">5 Halaman Resmi Kec. Ngadirojo</span>
            </span>
          </div>
          <button type="button" class="nav-drawer__close" id="btnCloseDrawer" aria-label="Tutup menu navigasi">
            <svg class="ico" aria-hidden="true"><use href="#ico-close"/></svg>
          </button>
        </div>

        <nav class="nav-drawer__nav" aria-label="Daftar Halaman Portal">
          <p class="nav-drawer__label">Pindah Halaman Portal</p>
${drawerNavHtml}
        </nav>

        <div class="nav-drawer__actions">
          <p class="nav-drawer__label">Pengaturan &amp; Aksi Cepat</p>
          <button type="button" class="btn-soft" id="btnDrawerSound" aria-pressed="true">
            <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-volume" id="drawerSoundIconUse"/></svg>
            <span id="drawerSoundLabel">Efek Suara: Aktif</span>
          </button>
          <button type="button" class="btn-soft" id="btnDrawerShare">
            <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-copy"/></svg>
            <span>Salin Buletin Harga Hari Ini</span>
          </button>
          <button type="button" class="btn-soft" id="btnDrawerPrint">
            <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-printer"/></svg>
            <span>Cetak Laporan Resmi Kecamatan</span>
          </button>
          <button type="button" class="btn-split" id="btnDrawerOfficer">
            <span class="btn-split__text">Panel Update Petugas</span>
            <span class="btn-split__icon" aria-hidden="true">
              <span class="icon-conveyor">
                <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
              </span>
            </span>
          </button>
        </div>

        <p class="nav-drawer__foot">Posko Pasar Terminal Ngadirojo Lorok • Layanan Subuh 03.45 - 09.00 WIB</p>
      </div>
    </aside>

    <!-- LIVE COMMODITY TICKER RIBBON -->
    <div class="live-ticker" aria-label="Pita harga komoditas berjalan">
      <div class="live-ticker__badge">
        <span class="live-ticker__pulse" aria-hidden="true"></span>
        <span>Pantauan Subuh</span>
      </div>
      <div class="live-ticker__viewport">
        <div class="live-ticker__track" id="liveTickerTrack"></div>
      </div>
    </div>

    <main id="konten-utama">
${mainContent}
    </main>

    <!-- 4. FOOTER SECTION -->
    <footer class="site-footer" id="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="./index.html" class="brand">
              <span class="brand__mark" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><use href="#ico-leaf-brand"/></svg>
              </span>
              <span class="brand__text">
                <span class="brand__title">PasarTani Lorok</span>
                <span class="brand__sub">Portal Resmi Kecamatan Ngadirojo</span>
              </span>
            </a>
            <p class="footer-statement">
              Pusat informasi harga komoditas, prakiraan cuaca agroklimat, dan panduan pupuk berimbang 18 desa se-Kecamatan Ngadirojo Lorok.
            </p>
            <button type="button" class="btn-split" id="btnShareSummaryFooter">
              <span class="btn-split__text">Salin Buletin Pagi</span>
              <span class="btn-split__icon" aria-hidden="true">
                <span class="icon-conveyor">
                  <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                  <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
                </span>
              </span>
            </button>
          </div>

          <div>
            <h3 class="footer-col__title">Halaman Utama</h3>
            <ul class="footer-links">
              <li>
                <a href="./index.html" class="footer-white-pill">
                  <span>Beranda Portal</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </a>
              </li>
              <li>
                <a href="./harga.html" class="footer-white-pill">
                  <span>Dashboard 16 Harga</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </a>
              </li>
              <li>
                <a href="./harga.html#rekomendasi" class="footer-white-pill">
                  <span>Rekomendasi Jual</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </a>
              </li>
              <li>
                <a href="./desa.html" class="footer-white-pill">
                  <span>18 Desa &amp; Pupuk</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col__title">Pasar, Cuaca &amp; BPP</h3>
            <ul class="footer-links">
              <li>
                <a href="./pasar.html" class="footer-white-pill">
                  <span>9 Pasar Pasaran</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </a>
              </li>
              <li>
                <a href="./pasar.html#cuaca-agroklimat" class="footer-white-pill">
                  <span>Cuaca &amp; Jam Jemur</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </a>
              </li>
              <li>
                <a href="./kalkulator.html" class="footer-white-pill">
                  <span>Kalkulator &amp; Mutu</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </a>
              </li>
              <li>
                <button type="button" class="footer-white-pill" id="btnOpenOfficerFooter">
                  <span>Update Petugas</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-sliders"/></svg>
                </button>
              </li>
            </ul>
          </div>

          <div class="footer-col--contact">
            <h3 class="footer-col__title">Posko &amp; Kontak Resmi</h3>
            <ul class="footer-contact">
              <li>
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-pin"/></svg>
                <span>Jl. Raya Pacitan - Trenggalek Km 42, Area Timur Terminal Ngadirojo Lorok, Kab. Pacitan</span>
              </li>
              <li>
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-phone"/></svg>
                <span>Pos Pasar &amp; BPP: (0357) 481-204</span>
              </li>
              <li>
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-mail"/></svg>
                <span>infotani@ngadirojo-lorok.id</span>
              </li>
              <li>
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-clock"/></svg>
                <span>Piket Timbang Ulang Subuh: 03.45 - 09.00 WIB (Setiap Hari)</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-wordmark-wrap" aria-label="PasarTani">
          <svg class="footer-wordmark-svg" viewBox="0 0 760 106" role="img" aria-label="PasarTani">
            <text x="380" y="92" text-anchor="middle" textLength="752" lengthAdjust="spacing" class="footer-wordmark-svg__shadow">PASARTANI</text>
            <text x="380" y="89" text-anchor="middle" textLength="752" lengthAdjust="spacing" class="footer-wordmark-svg__fill">PASARTANI</text>
          </svg>
        </div>

        <div class="footer-bottom">
          <span>© 2026 PASARTANI NGADIROJO LOROK • PORTAL INFORMASI 18 DESA KECAMATAN NGADIROJO, KAB. PACITAN</span>
          <button type="button" class="back-to-top" id="btnBackToTop">
            <span>Kembali ke Atas</span>
            <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-up"/></svg>
          </button>
        </div>
      </div>
    </footer>
  </div>

  <!-- Android Mobile Fixed 5-Tab Page Navigation -->
  <nav class="mobile-bottom-nav" aria-label="Navigasi 5 Halaman Utama">
${bottomNavHtml}
  </nav>

  <!-- Universal Detail & Officer Modal -->
  <div class="modal-backdrop is-hidden" id="appModalBackdrop" role="dialog" aria-modal="true" aria-labelledby="appModalTitle" data-lenis-prevent>
    <div class="modal-box">
      <div class="modal-head">
        <div>
          <span class="section-eyebrow" id="appModalEyebrow">RINCIAN RESMI</span>
          <h3 id="appModalTitle" style="margin:0;font-family:var(--font-display);font-size:1.38rem;font-weight:700;">Judul Rincian</h3>
        </div>
        <button type="button" class="modal-close" id="btnCloseModal" aria-label="Tutup jendela rincian">
          <svg class="ico" aria-hidden="true"><use href="#ico-close"/></svg>
        </button>
      </div>
      <div id="appModalBody"></div>
    </div>
  </div>

  <!-- Toast Feedback -->
  <div class="toast is-hidden" id="appToast" role="status" aria-live="polite"></div>

  <!-- Vendor Animation Libraries: Lenis Smooth Scroll, GSAP + ScrollTrigger -->
  <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js"></script>

  <!-- Local Data & Multi-Page Application Controller -->
  <script src="./assets/js/data.js?v=15"></script>
  <script src="./assets/js/app.js?v=15"></script>
</body>
</html>
`;
}

const SKEL_CARD = `<div class="skel-card" aria-hidden="true">
  <div class="skel-row"><span class="skel-bone skel-bone--pill" style="width:74px;height:24px;"></span><span class="skel-bone skel-bone--pill" style="width:106px;height:24px;"></span></div>
  <div><span class="skel-bone" style="width:78%;height:22px;margin-bottom:8px;"></span><span class="skel-bone" style="width:56%;height:14px;"></span></div>
  <span class="skel-bone skel-bone--leaf" style="width:100%;height:68px;"></span>
  <div class="skel-actions"><span class="skel-bone" style="width:100%;height:44px;border-radius:11px;"></span><span class="skel-bone" style="width:100%;height:44px;border-radius:11px;"></span></div>
</div>`;

const SKEL_KPI = `<div class="skel-card skel-card--kpi" aria-hidden="true">
  <div class="skel-row"><span class="skel-bone" style="width:58%;height:12px;"></span><span class="skel-bone" style="width:30px;height:30px;border-radius:0 10px 0 10px;"></span></div>
  <span class="skel-bone" style="width:74%;height:28px;"></span>
  <span class="skel-bone" style="width:84%;height:13px;"></span>
</div>`;

const SKEL_PULSE = `<div class="skel-card skel-card--pulse" aria-hidden="true">
  <span class="skel-bone" style="width:48%;height:22px;"></span>
  <span class="skel-bone" style="width:82%;height:34px;"></span>
  <span class="skel-bone" style="width:92%;height:16px;"></span>
  <span class="skel-bone" style="width:100%;height:46px;border-radius:11px;"></span>
</div>`;

// ---------------- PAGE 1: index.html (Beranda & Ringkasan Eksekutif) ----------------
const PAGE_INDEX = buildShell({
  pageKey: "beranda",
  title: "PasarTani Ngadirojo Lorok | Beranda Resmi Informasi Tani & Pasar",
  description: "Beranda Resmi Portal Informasi Harga Tani, 18 Desa Kecamatan Ngadirojo, Prakiraan Cuaca Pertanian, serta Jadwal Pasar Pahing Lorok & Pasar Pon Montongan.",
  mainContent: `      <section class="hero" id="beranda" aria-labelledby="heroHeading">
        <div class="hero__glow hero__glow--one" aria-hidden="true"></div>
        <div class="hero__glow hero__glow--two" aria-hidden="true"></div>
        <div class="container">
          <div class="hero__top" data-aos="fade-up">
            <div>
              <span class="hero__kicker">
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-sprout"/></svg>
                <span>PUSAT DATA RESMI 18 DESA • BPP &amp; PASAR KECAMATAN NGADIROJO</span>
              </span>
              <h1 class="hero__title" id="heroHeading">
                Harga Tani &amp; <em>Pasar Lorok</em>
              </h1>
            </div>
            <div class="hero__aside">
              <p class="hero__desc">
                Pantau harga gabah, palawija, cengkeh, kelapa, dan kakao tingkat Kecamatan Ngadirojo. Terbagi rapi dalam <mark class="scroll-mark">5 halaman khusus</mark> dari Dashboard Harga hingga Kalkulator Panen.
              </p>
              <div class="hero__cta-row">
                <a href="./harga.html" class="btn-split">
                  <span class="btn-split__text">Buka Dashboard Harga</span>
                  <span class="btn-split__icon" aria-hidden="true">
                    <span class="icon-conveyor">
                      <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                      <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
                    </span>
                  </span>
                </a>
                <a href="./desa.html" class="btn-soft">
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-map"/></svg>
                  <span>Panduan 18 Desa</span>
                </a>
              </div>
              <ul class="hero__trust" aria-label="Keunggulan layanan portal">
                <li>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-check"/></svg>
                  <span>Tanpa Akun Login</span>
                </li>
                <li>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-check"/></svg>
                  <span>Auto-Sync Bapanas Jatim</span>
                </li>
                <li>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-check"/></svg>
                  <span>Rujukan Kementan &amp; BMKG</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="hero__media cut-hero" data-aos="fade-up">
            <div class="hero__frame">
              <img
                src="./assets/img/hero-komoditas.jpg"
                alt="Hasil bumi padi gabah, cengkeh, kelapa, palawija, dan kakao petani 18 desa Kecamatan Ngadirojo Lorok"
                class="hero__img parallax-img"
                width="1240"
                height="558"
                fetchpriority="high"
              >
            </div>
            <div class="hero__overlay">
              <div class="hero-stats">
                <div class="hero-stat">
                  <span class="hero-stat__label">Cakupan Wilayah</span>
                  <span class="hero-stat__value" id="statTotalCommodities">18 Desa • 16 Komoditas</span>
                  <span class="hero-stat__sub">Pesisir JLS hingga 750 mdpl</span>
                </div>
                <div class="hero-stat">
                  <span class="hero-stat__label">Pasaran Hari Ini</span>
                  <span class="hero-stat__value" id="statTodayPasaran">Memuat...</span>
                  <span class="hero-stat__sub" id="statOpenMarketsCount">Pasar Tumpah Aktif</span>
                </div>
                <div class="hero-stat">
                  <span class="hero-stat__label">Naik Tertinggi</span>
                  <span class="hero-stat__value" id="statTopGainer">Cengkeh Lalpari</span>
                  <span class="hero-stat__sub" id="statTopGainerDelta">+Rp 4.500 / kg</span>
                </div>
                <div class="hero-stat">
                  <span class="hero-stat__label">Cuaca &amp; Pantauan</span>
                  <span class="hero-stat__value" id="statLastUpdated">05.30 WIB</span>
                  <span class="hero-stat__sub" id="statHeroWeatherSub">Jemur Pagi 07.30-11.30</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- EXECUTIVE PULSE: CUACA, PASARAN HARI INI & 6 KOMODITAS UNGGULAN -->
      <section class="feature-section bg-parchment-glow" id="ringkasan-hari-ini">
        <div class="container">
          <div class="section-head" data-aos="fade-up">
            <span class="section-eyebrow">RINGKASAN EKSEKUTIF • PANTAUAN CEPAT SUBUH</span>
            <h2 class="section-title">Sorotan Cuaca, Pasaran &amp; <em>Harga Utama</em></h2>
            <p class="section-subtitle">
              Ringkasan cepat kondisi hari ini di kawasan <mark class="scroll-mark">Pasar Pahing Lorok</mark> dan sekitarnya sebelum Anda membuka halaman detail.
            </p>
          </div>

          <div class="home-pulse-grid" data-aos="fade-up">
            <div class="home-pulse-card home-pulse-card--warm" id="homeWeatherQuick">${SKEL_PULSE}</div>
            <div class="home-pulse-card" id="homeMarketsQuick">${SKEL_PULSE}</div>
          </div>

          <div class="sub-block-bar" data-aos="fade-up">
            <h3 class="sub-block-heading" style="margin:0;">6 Komoditas Unggulan Pagi Ini</h3>
            <a href="./harga.html" class="sub-block-hint" style="color:var(--persimmon-deep);text-decoration:underline;">Lihat semua 16 komoditas di Dashboard Harga</a>
          </div>
          <div class="commodity-grid" id="homeTopCommoditiesGrid">${SKEL_CARD.repeat(6)}</div>

          <div class="section-cta-bar" data-aos="fade-up">
            <a href="./harga.html" class="btn-split">
              <span class="btn-split__text">Buka Dashboard 16 Komoditas</span>
              <span class="btn-split__icon" aria-hidden="true">
                <span class="icon-conveyor">
                  <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                  <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
                </span>
              </span>
            </a>
            <a href="./kalkulator.html" class="btn-soft">
              <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-calc"/></svg>
              <span>Hitung Estimasi Uang Panen</span>
            </a>
          </div>
        </div>
      </section>

      <!-- BENTO PAGE DIRECTORY (3D FLIP) -->
      <section class="features-overview bg-dots-warm" id="fitur" aria-labelledby="fiturHeading">
        <div class="container">
          <div class="section-head" data-aos="fade-up">
            <span class="section-eyebrow">ARSITEKTUR 5 HALAMAN • RINGAN DI HP &amp; DESKTOP</span>
            <h2 class="section-title" id="fiturHeading">Jelajahi Halaman <em>PasarTani Lorok</em></h2>
            <p class="section-subtitle">
              Setiap layanan kini memiliki halaman khusus tersendiri agar navigasi lebih fokus, rapi, dan cepat dimuat di jaringan pedesaan.
            </p>
          </div>

          <div class="feature-grid">
            <a href="./harga.html" class="feature-tile feature-tile--lead gsap-card flip-3d">
              <span class="feature-tile__icon" aria-hidden="true">
                <svg class="ico"><use href="#ico-tag"/></svg>
              </span>
              <div class="feature-tile__body">
                <span class="feature-tile__meta">HALAMAN 01 • DASHBOARD ANALITIK</span>
                <h3 class="feature-tile__title">Dashboard Harga 16 Komoditas &amp; Matriks 4 Pasar</h3>
                <p class="feature-tile__desc">
                  Tabel pedagang, kartu harga harian, filter kategori, sinkronisasi otomatis Panel Harga Bapanas Jawa Timur, serta rekomendasi titik jual paling menguntungkan.
                </p>
                <span class="feature-tile__link">
                  <span>Buka Dashboard Harga</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </span>
              </div>
            </a>

            <a href="./desa.html" class="feature-tile gsap-card flip-3d">
              <span class="feature-tile__icon" aria-hidden="true">
                <svg class="ico"><use href="#ico-map"/></svg>
              </span>
              <div class="feature-tile__body">
                <span class="feature-tile__meta">HALAMAN 02 • 18 DESA</span>
                <h3 class="feature-tile__title">Panduan Panen &amp; Pupuk 18 Desa</h3>
                <p class="feature-tile__desc">
                  Strategi komoditas, dosis pupuk resmi, dan pengendalian hama dari Desa Bodag hingga Wonosobo.
                </p>
                <span class="feature-tile__link">
                  <span>Buka Direktori Desa</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </span>
              </div>
            </a>

            <a href="./pasar.html" class="feature-tile gsap-card flip-3d">
              <span class="feature-tile__icon" aria-hidden="true">
                <svg class="ico"><use href="#ico-store"/></svg>
              </span>
              <div class="feature-tile__body">
                <span class="feature-tile__meta">HALAMAN 03 • PANCAWARA</span>
                <h3 class="feature-tile__title">9 Pasar Pasaran &amp; Cuaca 5 Hari</h3>
                <p class="feature-tile__desc">
                  Kalender Jawa 14 hari (Pasar Pahing Lorok &amp; Pasar Pon Montongan) beserta prakiraan cuaca jemur.
                </p>
                <span class="feature-tile__link">
                  <span>Cek Jadwal &amp; Cuaca</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </span>
              </div>
            </a>

            <a href="./kalkulator.html" class="feature-tile gsap-card flip-3d">
              <span class="feature-tile__icon" aria-hidden="true">
                <svg class="ico"><use href="#ico-calc"/></svg>
              </span>
              <div class="feature-tile__body">
                <span class="feature-tile__meta">HALAMAN 04 • SIMULASI</span>
                <h3 class="feature-tile__title">Kalkulator Uang Bersih Panen</h3>
                <p class="feature-tile__desc">
                  Hitung hasil bersih menurut tonase panen, potongan kadar air, dan ongkos angkut ke 4 pasar.
                </p>
                <span class="feature-tile__link">
                  <span>Mulai Hitung Panen</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </span>
              </div>
            </a>

            <a href="./kalkulator.html#panduan-mutu" class="feature-tile gsap-card flip-3d">
              <span class="feature-tile__icon" aria-hidden="true">
                <svg class="ico"><use href="#ico-scale"/></svg>
              </span>
              <div class="feature-tile__body">
                <span class="feature-tile__meta">STANDAR MUTU • RAFAKSI</span>
                <h3 class="feature-tile__title">Alur Timbang &amp; Kadar Air BPP</h3>
                <p class="feature-tile__desc">
                  Empat langkah praktis bebas potongan timbangan sepihak beserta batas kadar air gabah, cengkeh, dan kakao.
                </p>
                <span class="feature-tile__link">
                  <span>Pelajari Standar Mutu</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </span>
              </div>
            </a>

            <a href="./harga.html#rekomendasi" class="feature-tile gsap-card flip-3d">
              <span class="feature-tile__icon" aria-hidden="true">
                <svg class="ico"><use href="#ico-spark"/></svg>
              </span>
              <div class="feature-tile__body">
                <span class="feature-tile__meta">STRATEGI SUBUH</span>
                <h3 class="feature-tile__title">Rekomendasi Lokasi Jual Pagi</h3>
                <p class="feature-tile__desc">
                  Bandingkan selisih untung per kuintal antara Terminal Ngadirojo, Pasar Lorok, Hadiwarno, dan KUD Wiyoro.
                </p>
                <span class="feature-tile__link">
                  <span>Bandingkan 4 Pasar</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </span>
              </div>
            </a>

            <a href="./kalkulator.html#layanan-resmi" class="feature-tile gsap-card flip-3d">
              <span class="feature-tile__icon" aria-hidden="true">
                <svg class="ico"><use href="#ico-shield"/></svg>
              </span>
              <div class="feature-tile__body">
                <span class="feature-tile__meta">OTORITAS RESMI</span>
                <h3 class="feature-tile__title">Pos Timbang &amp; 6 Sumber Ilmiah</h3>
                <p class="feature-tile__desc">
                  Direktori Posko Timbang Ulang Terminal, KUD Wiyoro, maklumat BPP, serta rujukan Kementan dan Puslitkoka.
                </p>
                <span class="feature-tile__link">
                  <span>Buka Rujukan Resmi</span>
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-arrow-right"/></svg>
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- EDITORIAL CLOSING SHOWCASE -->
      <section class="closing-showcase bg-apricot-aura" id="galeri-penutup">
        <div class="container">
          <div data-aos="fade-up">
            <span class="section-eyebrow">GERAKAN TANI MAKMUR LOROK • PACITAN</span>
            <h2 class="closing-showcase__title">Siap Berangkat ke <em>Pasar Subuh?</em></h2>
            <p class="closing-showcase__sub">
              Simpan portal ini ke layar utama HP Android Anda atau salin ringkasan harga pagi untuk dibagikan ke kelompok tani dusun.
            </p>
            <div class="closing-showcase__cta">
              <button type="button" class="btn-split" id="btnShareSummaryBottom">
                <span class="btn-split__text">Salin Info Harga Hari Ini</span>
                <span class="btn-split__icon" aria-hidden="true">
                  <span class="icon-conveyor">
                    <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                    <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
                  </span>
                </span>
              </button>
              <button type="button" class="btn-soft" id="btnOpenOfficerBottom">
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-sliders"/></svg>
                <span>Panel Update Petugas Pasar</span>
              </button>
            </div>
          </div>

          <div class="trio-gallery">
            <figure class="trio-card cut-trio-1 gsap-card flip-3d" style="margin:0;">
              <img src="./assets/img/pasar-subuh.jpg" alt="Aktivitas transaksi gabah dan rempah di Pasar Tumpah Subuh Terminal Ngadirojo Lorok" class="parallax-img" loading="lazy" width="420" height="460">
              <figcaption class="trio-card__caption">Bongkar Muat Subuh Terminal Ngadirojo (04.15 WIB)</figcaption>
            </figure>
            <figure class="trio-card cut-trio-2 gsap-card flip-3d" style="margin:0;">
              <img src="./assets/img/hasil-bumi.jpg" alt="Petani perempuan Lorok memanen kelapa, sayuran, dan rimpang jahe segar" class="parallax-img" loading="lazy" width="420" height="460">
              <figcaption class="trio-card__caption">Hasil Kebun Pesisir &amp; Lembah (Hadiwarno, Sidomulyo, Hadiluwih)</figcaption>
            </figure>
            <figure class="trio-card cut-trio-3 gsap-card flip-3d" style="margin:0;">
              <img src="./assets/img/petani-panen.jpg" alt="Sortasi panen kakao, cengkeh, dan jagung tingkat petani Kecamatan Ngadirojo" class="parallax-img" loading="lazy" width="420" height="460">
              <figcaption class="trio-card__caption">Sentra Cengkeh &amp; Kakao Lereng Utara (Wonokarto, Wonoasri, Bogoharjo)</figcaption>
            </figure>
          </div>
        </div>
      </section>`
});

// ---------------- PAGE 2: harga.html (Dashboard Harga & Rekomendasi Pasar) ----------------
const PAGE_HARGA = buildShell({
  pageKey: "harga",
  title: "Dashboard Harga & Analisis Pasar | PasarTani Ngadirojo Lorok",
  description: "Dashboard pemantauan harga 16 komoditas pertanian Kecamatan Ngadirojo Lorok, tabel ringkas pedagang, sinkronisasi otomatis Bapanas Jawa Timur, dan rekomendasi lokasi jual.",
  mainContent: `      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="./index.html">Beranda</a>
            <span aria-hidden="true">/</span>
            <span>Dashboard Harga &amp; Rekomendasi</span>
          </nav>
          <div class="page-hero__top">
            <div>
              <h1 class="page-hero__title">Dashboard Harga &amp; <em>Analisis Pasar</em></h1>
              <p class="page-hero__sub">
                Pantauan langsung 16 komoditas utama di Terminal Ngadirojo, <mark class="scroll-mark">Pasar Pahing Lorok</mark>, Sentra Hadiwarno, dan KUD Wiyoro <mark class="scroll-mark">tanpa perlu login akun</mark>.
              </p>
            </div>
            <div class="page-hero__actions">
              <button type="button" class="btn-soft" id="btnDashPrint">
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-printer"/></svg>
                <span>Cetak Tabel</span>
              </button>
              <button type="button" class="btn-split" id="btnDashOfficer">
                <span class="btn-split__text">Update Harga Petugas</span>
                <span class="btn-split__icon" aria-hidden="true">
                  <svg class="ico"><use href="#ico-sliders"/></svg>
                </span>
              </button>
            </div>
          </div>

          <div class="dash-kpi-grid" id="dashKpiGrid">${SKEL_KPI.repeat(4)}</div>
        </div>
      </section>

      <!-- DAFTAR HARGA 16 KOMODITAS -->
      <section class="feature-section bg-parchment-glow" id="harga">
        <div class="container">
          <div class="control-panel" data-aos="fade-up">
            <div class="control-row">
              <div class="search-box">
                <span class="search-box__icon" aria-hidden="true">
                  <svg class="ico"><use href="#ico-search"/></svg>
                </span>
                <input
                  type="search"
                  id="commoditySearch"
                  class="search-box__input"
                  placeholder="Cari gabah, cengkeh, kakao, kelapa, kopra, jagung..."
                  aria-label="Cari nama komoditas"
                >
              </div>

              <select id="commoditySort" class="select-control" aria-label="Urutkan komoditas">
                <option value="gainer">Urutkan: Kenaikan Tertinggi</option>
                <option value="price-desc">Urutkan: Harga Tertinggi</option>
                <option value="price-asc">Urutkan: Harga Terendah</option>
                <option value="name-asc">Urutkan: Nama A - Z</option>
              </select>

              <button type="button" class="btn-split btn-split--refresh" id="btnRefreshMain">
                <span class="btn-split__text" id="refreshBtnLabel">Segarkan Data</span>
                <span class="btn-split__icon" aria-hidden="true">
                  <svg class="ico"><use href="#ico-refresh"/></svg>
                </span>
              </button>
            </div>

            <div class="filter-pills" id="categoryFilterPills" role="tablist" aria-label="Filter kategori komoditas"></div>

            <div class="sync-bar">
              <div class="sync-status">
                <span class="auto-sync-pill" id="autoSyncBadge">
                  <span class="auto-sync-pill__dot" aria-hidden="true"></span>
                  <span id="autoSyncBadgeText">AUTO-SYNC AKTIF</span>
                </span>
                <span>Update: <strong id="syncTimestampText">Hari ini, 05.30 WIB</strong> (<span id="syncSourceText">Panel Harga Bapanas Jatim &amp; BPP</span>)</span>
              </div>
              <div class="view-switch" role="group" aria-label="Pilih tampilan daftar harga">
                <button type="button" class="view-switch__btn is-active" id="btnViewCards">
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-grid"/></svg>
                  <span>Kartu</span>
                </button>
                <button type="button" class="view-switch__btn" id="btnViewTable">
                  <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-table"/></svg>
                  <span>Tabel Pedagang</span>
                </button>
              </div>
            </div>

            <div class="auto-bulletin-strip" id="autoBulletinStrip" aria-live="polite">
              <span class="auto-bulletin-strip__label">Ringkasan Otomatis Hari Ini</span>
              <p class="auto-bulletin-strip__text" id="autoBulletinText">
                Menyinkronkan data harga terkini Panel Harga Bapanas Jawa Timur, prakiraan cuaca Ngadirojo, dan jadwal pasaran Jawa...
              </p>
            </div>
          </div>

          <div class="commodity-grid" id="commodityGrid" aria-live="polite">${SKEL_CARD.repeat(6)}</div>

          <div class="table-wrap is-hidden" id="commodityTableWrap">
            <table class="price-table">
              <thead>
                <tr>
                  <th>Komoditas</th>
                  <th>Kategori</th>
                  <th>Harga Tertinggi</th>
                  <th>Perubahan</th>
                  <th>HPP / Acuan</th>
                  <th>Lokasi Pasar Terbaik</th>
                  <th>Jam Jual</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody id="commodityTableBody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- MATRIKS REKOMENDASI LOKASI JUAL PAGI -->
      <section class="feature-section bg-apricot-aura" id="rekomendasi">
        <div class="container">
          <div class="section-head" data-aos="fade-up">
            <span class="section-eyebrow">STRATEGI JUAL PAGI • PERBANDINGAN HARGA BERSIH</span>
            <h2 class="section-title">Rekomendasi Waktu &amp; <em>Lokasi Jual</em></h2>
            <p class="section-subtitle">
              Pilih komoditas yang siap Anda angkut pagi ini untuk melihat perbandingan <mark class="scroll-mark">harga bersih</mark> setelah potongan ongkos kirim antar titik pasar.
            </p>
          </div>

          <div class="control-panel" data-aos="fade-up">
            <div class="control-row">
              <label for="recoCommoditySelect" class="form-label" style="margin:0;">Pilih Komoditas Panen Anda</label>
              <select id="recoCommoditySelect" class="select-control" style="flex:1 1 280px;"></select>
            </div>
            <div class="filter-pills" id="recoQuickPills"></div>
          </div>

          <div class="reco-banner cut-card" id="recoSummaryBanner" data-aos="fade-up">${SKEL_PULSE}</div>
          <div class="reco-grid" id="recoComparisonGrid">${SKEL_CARD.repeat(4)}</div>
        </div>
      </section>`
});

// ---------------- PAGE 3: desa.html (Direktori 18 Desa, Strategi Panen & Pupuk) ----------------
const PAGE_DESA = buildShell({
  pageKey: "desa",
  title: "Panduan 18 Desa, Strategi Panen & Pupuk | PasarTani Ngadirojo Lorok",
  description: "Direktori resmi 18 desa di Kecamatan Ngadirojo (Bodag sampai Wonosobo) lengkap dengan komoditas unggulan, takaran pupuk Kementan/Puslitkoka, mikroklimat, dan PHT.",
  mainContent: `      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="./index.html">Beranda</a>
            <span aria-hidden="true">/</span>
            <span>Direktori 18 Desa &amp; Pupuk</span>
          </nav>
          <div class="page-hero__top">
            <div>
              <h1 class="page-hero__title">Panduan Panen &amp; <em>Pupuk 18 Desa</em></h1>
              <p class="page-hero__sub">
                Pilih desa Anda dari <mark class="scroll-mark">Desa Bodag hingga Wonosobo</mark> untuk memuat strategi jual panen, dosis pupuk spesifik lokasi, mikroklimat, dan pengendalian hama terpadu.
              </p>
            </div>
            <div class="page-hero__actions">
              <a href="./kalkulator.html" class="btn-soft">
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-calc"/></svg>
                <span>Kalkulator Panen</span>
              </a>
              <a href="./pasar.html" class="btn-split">
                <span class="btn-split__text">Cek Jadwal Pasaran</span>
                <span class="btn-split__icon" aria-hidden="true">
                  <span class="icon-conveyor">
                    <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                    <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div class="zone-kpi-grid">
            <article class="dash-kpi-card gsap-card flip-3d">
              <div class="dash-kpi-card__head">
                <span class="dash-kpi-card__label">Zona Pesisir Selatan &amp; JLS</span>
                <span class="dash-kpi-card__ico"><svg class="ico ico--sm"><use href="#ico-sun"/></svg></span>
              </div>
              <div class="dash-kpi-card__val"><span data-count="3">3</span> Desa Pesisir</div>
              <div class="dash-kpi-card__sub">Hadiwarno, Sidomulyo, Tanjungpuro (10-150 mdpl)</div>
            </article>
            <article class="dash-kpi-card gsap-card flip-3d">
              <div class="dash-kpi-card__head">
                <span class="dash-kpi-card__label">Zona Lembah Sungai Lorok</span>
                <span class="dash-kpi-card__ico"><svg class="ico ico--sm"><use href="#ico-sprout"/></svg></span>
              </div>
              <div class="dash-kpi-card__val"><span data-count="6">6</span> Desa Lumbung Padi</div>
              <div class="dash-kpi-card__sub">Wiyoro, Hadiluwih, Ngadirojo, Cangkring, Cokrokembang, Pagerejo</div>
            </article>
            <article class="dash-kpi-card gsap-card flip-3d">
              <div class="dash-kpi-card__head">
                <span class="dash-kpi-card__label">Zona Perbukitan &amp; Lereng Utara</span>
                <span class="dash-kpi-card__ico"><svg class="ico ico--sm"><use href="#ico-map"/></svg></span>
              </div>
              <div class="dash-kpi-card__val"><span data-count="9">9</span> Desa Perkebunan</div>
              <div class="dash-kpi-card__sub">Wonokarto, Wonoasri, Wonosobo, Bogoharjo, Nogosari, Bodag, dkk.</div>
            </article>
          </div>
        </div>
      </section>

      <section class="feature-section bg-terrace-contours" id="desa-ngadirojo">
        <div class="container">
          <div class="control-panel" data-aos="fade-up">
            <div class="control-row">
              <div style="flex:1 1 260px;min-width:0;">
                <label for="myVillageSelect" class="form-label" style="margin-bottom:6px;">Pilih Desa Saya (Tersimpan Otomatis di HP)</label>
                <select id="myVillageSelect" class="select-control" style="width:100%;"></select>
              </div>
              <div class="search-box" style="flex:1 1 280px;align-self:flex-end;">
                <span class="search-box__icon" aria-hidden="true">
                  <svg class="ico"><use href="#ico-search"/></svg>
                </span>
                <input
                  type="search"
                  id="villageSearchInput"
                  class="search-box__input"
                  placeholder="Cari desa (Bodag, Hadiwarno, Wonokarto) atau pupuk..."
                  aria-label="Cari dari 18 desa Kecamatan Ngadirojo"
                >
              </div>
            </div>
            <div class="filter-pills" id="villageZonePills" role="tablist" aria-label="Filter zona topografi 18 desa"></div>
          </div>

          <div class="village-spotlight cut-card" id="villageSpotlightBox" data-aos="fade-up"><div class="skel-card skel-card--spotlight" aria-hidden="true"><span class="skel-bone" style="width:46%;height:22px;"></span><span class="skel-bone" style="width:62%;height:36px;"></span><span class="skel-bone" style="width:94%;height:18px;"></span><div class="skel-actions"><span class="skel-bone skel-bone--leaf" style="width:100%;height:110px;"></span><span class="skel-bone skel-bone--leaf" style="width:100%;height:110px;"></span></div></div></div>

          <div class="sub-block-bar">
            <h3 class="sub-block-heading" style="margin:0;" id="villageCountHeading">Daftar Lengkap 18 Desa Kecamatan Ngadirojo</h3>
            <span class="sub-block-hint">Ketuk kartu desa untuk memuat panduan penuh di atas</span>
          </div>
          <div class="village-directory-grid" id="villageDirectoryGrid">${SKEL_CARD.repeat(6)}</div>
        </div>
      </section>`
});

// ---------------- PAGE 4: pasar.html (Kalender Pasaran Jawa, 9 Pasar & Cuaca) ----------------
const PAGE_PASAR = buildShell({
  pageKey: "pasar",
  title: "Kalender Pasaran Jawa, 9 Pasar & Cuaca | PasarTani Ngadirojo Lorok",
  description: "Jadwal otomatis 14 hari pasaran Jawa (Legi, Pahing, Pon, Wage, Kliwon), 9 titik pasar termasuk Pasar Pahing Lorok dan Pasar Pon Montongan, serta prakiraan cuaca 5 hari.",
  mainContent: `      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="./index.html">Beranda</a>
            <span aria-hidden="true">/</span>
            <span>Jadwal Pasaran &amp; Cuaca Ladang</span>
          </nav>
          <div class="page-hero__top">
            <div>
              <h1 class="page-hero__title">Jadwal 9 Pasar &amp; <em>Cuaca Pertanian</em></h1>
              <p class="page-hero__sub">
                Rencanakan hari jual panen mengikuti siklus Pancawara (<mark class="scroll-mark">Pasar Pahing Lorok</mark> dan <mark class="scroll-mark">Pasar Pon Montongan</mark>) serta pantau jendela jemur aman 5 hari ke depan.
              </p>
            </div>
            <div class="page-hero__actions">
              <a href="#cuaca-agroklimat" class="btn-soft" data-scroll-to="#cuaca-agroklimat">
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-cloud-sun"/></svg>
                <span>Loncat ke Prakiraan Cuaca</span>
              </a>
              <a href="./harga.html" class="btn-split">
                <span class="btn-split__text">Cek Harga Komoditas</span>
                <span class="btn-split__icon" aria-hidden="true">
                  <span class="icon-conveyor">
                    <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                    <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- KALENDER PASARAN 14 HARI & 9 TITIK PASAR -->
      <section class="feature-section bg-terrace-contours" id="pasar-tumpah">
        <div class="container">
          <div class="pasaran-strip-wrap" data-aos="fade-up">
            <div class="pasaran-strip-label">
              <span>Kalender Hari Pasaran Jawa (14 Hari ke Depan)</span>
              <span class="pasaran-strip-status" id="selectedDateSummary">Menampilkan semua jadwal pasar</span>
            </div>
            <div class="pasaran-strip" id="calendar14Strip">${SKEL_KPI.repeat(7)}</div>
          </div>

          <div class="control-panel" data-aos="fade-up">
            <div class="control-row">
              <div class="search-box">
                <span class="search-box__icon" aria-hidden="true">
                  <svg class="ico"><use href="#ico-search"/></svg>
                </span>
                <input
                  type="search"
                  id="marketSearchInput"
                  class="search-box__input"
                  placeholder="Cari Pasar Pon Montongan, Pasar Pahing Lorok, Hadiwarno, Wiyoro..."
                  aria-label="Cari pasar tumpah"
                >
              </div>
            </div>
            <div class="filter-pills" id="pasaranFilterPills"></div>
          </div>

          <div class="market-grid" id="marketCardsGrid">${SKEL_CARD.repeat(4)}</div>
        </div>
      </section>

      <!-- PRAKIRAAN CUACA PERTANIAN 5 HARI -->
      <section class="feature-section bg-botanical-sage" id="cuaca-agroklimat">
        <div class="container">
          <div class="section-head" data-aos="fade-up">
            <span class="section-eyebrow">AGROKLIMAT KECAMATAN NGADIROJO • PESISIR HINGGA LERENG UTARA</span>
            <h2 class="section-title">Prediksi Cuaca, Jam Jemur &amp; <em>Waktu Pupuk</em></h2>
            <p class="section-subtitle">
              Data cuaca langsung wilayah Ngadirojo Lorok agar petani tepat menentukan <mark class="scroll-mark">jam gelar jemuran</mark> dan waktu tabur pupuk tanpa tercuci hujan.
            </p>
          </div>

          <div class="weather-hero-grid" data-aos="fade-up">
            <div class="weather-now-card cut-peach-steps" id="weatherNowCard">${SKEL_PULSE}</div>
            <div class="weather-advice-stack" id="weatherAdviceStack">${SKEL_KPI.repeat(3)}</div>
          </div>

          <h3 class="sub-block-heading" data-aos="fade-up">
            Prakiraan Cuaca &amp; Rekomendasi Kerja Ladang 5 Hari ke Depan
          </h3>
          <div class="forecast-5-grid" id="forecast5Grid">${SKEL_KPI.repeat(5)}</div>
        </div>
      </section>`
});

// ---------------- PAGE 5: kalkulator.html (Kalkulator Panen, Mutu & Layanan BPP) ----------------
const PAGE_KALKULATOR = buildShell({
  pageKey: "kalkulator",
  title: "Kalkulator Panen, Standar Mutu & Layanan BPP | PasarTani Ngadirojo Lorok",
  description: "Simulasi estimasi uang bersih hasil panen petani Kecamatan Ngadirojo, standar kadar air bebas rafaksi, direktori Pos Timbang Ulang gratis, dan 6 rujukan resmi.",
  mainContent: `      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="./index.html">Beranda</a>
            <span aria-hidden="true">/</span>
            <span>Kalkulator, Standar Mutu &amp; BPP</span>
          </nav>
          <div class="page-hero__top">
            <div>
              <h1 class="page-hero__title">Kalkulator Panen &amp; <em>Rujukan Resmi BPP</em></h1>
              <p class="page-hero__sub">
                Simulasikan uang bersih panen Anda di 4 titik serap Ngadirojo, pelajari batas kadar air bebas potongan, dan cek lokasi <mark class="scroll-mark">Pos Timbang Ulang Gratis</mark>.
              </p>
            </div>
            <div class="page-hero__actions">
              <a href="#layanan-resmi" class="btn-soft" data-scroll-to="#layanan-resmi">
                <svg class="ico ico--sm" aria-hidden="true"><use href="#ico-shield"/></svg>
                <span>6 Sumber Ilmiah Resmi</span>
              </a>
              <a href="./harga.html" class="btn-split">
                <span class="btn-split__text">Buka Dashboard Harga</span>
                <span class="btn-split__icon" aria-hidden="true">
                  <span class="icon-conveyor">
                    <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                    <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- KALKULATOR ESTIMASI HASIL PANEN -->
      <section class="feature-section bg-botanical-sage" id="kalkulator">
        <div class="container">
          <div class="calc-grid" data-aos="fade-up">
            <div class="calc-form-card cut-peach-steps">
              <div class="form-group">
                <label class="form-label" for="calcCommodity">1. Pilih Komoditas</label>
                <select id="calcCommodity" class="form-input"></select>
              </div>

              <div class="form-group">
                <label class="form-label" for="calcQty">2. Jumlah Panen (<span id="calcUnitLabel">kg</span>)</label>
                <input type="number" id="calcQty" class="form-input" value="100" min="1" step="1">
                <div class="preset-row">
                  <button type="button" class="preset-btn" data-qty="25">25</button>
                  <button type="button" class="preset-btn" data-qty="50">50</button>
                  <button type="button" class="preset-btn" data-qty="100">100 (1 Kw)</button>
                  <button type="button" class="preset-btn" data-qty="500">500 (5 Kw)</button>
                  <button type="button" class="preset-btn" data-qty="1000">1.000 (1 Ton)</button>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="calcGrade">3. Kondisi Mutu / Kadar Air</label>
                <select id="calcGrade" class="form-input">
                  <option value="1">Standar Pasar Kecamatan (0% potongan)</option>
                  <option value="1.04">Kering Jemur Super / Sortir Bersih (+4% bonus mutu)</option>
                  <option value="0.93">Agak Lembap / Belum Tampi (-7% rafaksi kadar air)</option>
                </select>
              </div>

              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="calcExtraTransport">4. Tambahan Ongkos Bensin / Pikap (Rp total)</label>
                <input type="number" id="calcExtraTransport" class="form-input" value="15000" min="0" step="5000">
              </div>
            </div>

            <div class="calc-result-card cut-card">
              <span class="section-eyebrow">ESTIMASI UANG BERSIH DITERIMA PETANI</span>
              <div class="calc-hero-num">
                <div style="font-size:0.85rem;font-weight:600;color:var(--ink-secondary);" id="calcWinnerLabel">Lokasi Terbaik: Terminal Ngadirojo Lorok</div>
                <div class="calc-hero-num__val" id="calcNetBest">Rp 0</div>
                <div style="font-size:0.85rem;font-weight:600;color:var(--up-text);margin-top:4px;" id="calcDiffNote">Selisih lebih untung dibanding titik terendah</div>
              </div>

              <h3 class="sub-block-heading" style="margin:0 0 10px;">Perbandingan Bersih di 4 Titik Serap Ngadirojo</h3>
              <div class="calc-market-rows" id="calcMarketBreakdown">${SKEL_KPI.repeat(4)}</div>

              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn-split" id="btnCopyCalcResult">
                  <span class="btn-split__text">Salin Hitungan Panen</span>
                  <span class="btn-split__icon" aria-hidden="true">
                    <span class="icon-conveyor">
                      <svg class="ico ico--main"><use href="#ico-arrow-right"/></svg>
                      <svg class="ico ico--clone"><use href="#ico-arrow-right"/></svg>
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ALUR JUAL PANEN & STANDAR MUTU (01)-(04) -->
      <section class="feature-section bg-dots-warm" id="panduan-mutu">
        <div class="container">
          <div class="section-head" data-aos="fade-up">
            <span class="section-eyebrow">STANDAR TAKARAN &amp; RAFAKSI KECAMATAN</span>
            <h2 class="section-title">Dari Ladang ke <em>Timbangan Resmi</em></h2>
            <p class="section-subtitle">
              Empat langkah praktis agar petani padi, palawija, cengkeh, kelapa, dan kakao di Lorok memperoleh <mark class="scroll-mark">harga bersih tertinggi</mark> tanpa potongan timbangan sepihak.
            </p>
          </div>

          <div class="steps-split" data-aos="fade-up">
            <div class="peach-steps-box cut-peach-steps" id="qualityStepsList"></div>

            <div class="steps-visual-col">
              <div class="steps-photo-frame cut-photo-pair">
                <img
                  src="./assets/img/petani-panen.jpg"
                  alt="Petani Kecamatan Ngadirojo membawa hasil panen kakao, cengkeh, dan jagung segar"
                  class="parallax-img"
                  loading="lazy"
                  width="600"
                  height="460"
                >
              </div>
              <div class="moisture-mini-card">
                <h3 class="moisture-mini-card__title">Acuan Kadar Air Resmi BPP Ngadirojo (Bebas Potongan Lebih)</h3>
                <div class="moisture-chips">
                  <div class="moisture-chip"><strong>Gabah GKP:</strong> Maks. 25% (Hampa 3%)</div>
                  <div class="moisture-chip"><strong>Gabah GKG:</strong> Maks. 14% (Siap Giling)</div>
                  <div class="moisture-chip"><strong>Cengkeh Lalpari:</strong> Air 10-12% (Gagang 2%)</div>
                  <div class="moisture-chip"><strong>Kakao Fermentasi:</strong> Air Maks. 7,5%</div>
                  <div class="moisture-chip"><strong>Kopra Putih:</strong> Air Maks. 6% (Jemur)</div>
                  <div class="moisture-chip"><strong>Jagung Pipil:</strong> Air Maks. 15%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- POSKO TIMBANG RESMI, MAKLUMAT BPP & 6 SUMBER REFERENSI TERPERCAYA -->
      <section class="feature-section bg-parchment-glow" id="layanan-resmi">
        <div class="container">
          <div class="section-head" data-aos="fade-up">
            <span class="section-eyebrow">LAYANAN PERTANIAN &amp; RUJUKAN ILMIAH RESMI</span>
            <h2 class="section-title">Posko Timbang, BPP &amp; <em>Sumber Terpercaya</em></h2>
            <p class="section-subtitle">
              Daftar fasilitas timbang ulang gratis, gudang serap KUD, maklumat BPP Kecamatan Ngadirojo, serta lembaga rujukan resmi rekomendasi pupuk dan agroklimat.
            </p>
          </div>

          <div class="official-grid">
            <div>
              <h3 class="sub-block-heading" data-aos="fade-up">Titik Layanan &amp; Pos Timbang Resmi</h3>
              <div class="facility-list" id="facilityList">${SKEL_KPI.repeat(3)}</div>
            </div>
            <div>
              <h3 class="sub-block-heading" data-aos="fade-up">Maklumat &amp; Info Resmi 18 Desa</h3>
              <div class="announcement-list" id="announcementList">${SKEL_KPI.repeat(3)}</div>
            </div>
          </div>

          <div class="references-box" id="sumber-resmi">
            <span class="section-eyebrow">DASAR ILMIAH &amp; PEDOMAN TEKNIS RESMI</span>
            <h3 class="references-box__title">Sumber Referensi Terpercaya Rekomendasi Panen, Cuaca &amp; Pupuk</h3>
            <p style="margin:0;font-size:0.92rem;color:var(--ink-secondary);">
              Seluruh takaran pupuk, batas kadar air, pengendalian hama terpadu (PHT), dan pembagian zona 18 desa pada portal ini disusun merujuk pada pedoman lembaga resmi berikut.
            </p>
            <div class="references-grid" id="trustedReferencesGrid">${SKEL_CARD.repeat(3)}</div>
          </div>
        </div>
      </section>`
});

const outputs = [
  ["index.html", PAGE_INDEX],
  ["harga.html", PAGE_HARGA],
  ["desa.html", PAGE_DESA],
  ["pasar.html", PAGE_PASAR],
  ["kalkulator.html", PAGE_KALKULATOR]
];

for (const [filename, html] of outputs) {
  fs.writeFileSync(path.join(ROOT, filename), html, "utf8");
  console.log(`Generated ${filename} (${html.length} bytes)`);
}
