/* ==========================================================================
   PASARTANI NGADIROJO LOROK - MAIN CONTROLLER & ANIMATION ENGINE (V4)
   - Canonical 4-Pillar Navigation (Sticky Header + Slide-in Drawer + Bottom Nav)
   - Lenis smooth scroll across entire page
   - GSAP + ScrollTrigger staggered card reveals
   - AOS (AOD) fade-up 600ms on every feature section
   - Bespoke SVG Icon Renderers & Pointer-tracked Sunlight Glow on Cards
   - Live Weather, 18-Village Advisory, Javanese Calendar, Calculator & Officer Mode
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "pasartani_lorok_overrides_v1";
  const LIVE_CACHE_KEY = "pasartani_lorok_live_feed_v1";
  const SYNC_TIME_KEY = "pasartani_lorok_last_sync_v1";
  const MY_VILLAGE_KEY = "pasartani_lorok_my_village_v1";
  const AUTO_POLL_INTERVAL_MS = 15 * 60 * 1000;
  const SOUND_PREF_KEY = "pasartani_lorok_sound_v1";

  /* ---------- Web Audio Sound FX Engine (Synthesized, Zero Audio Files) ---------- */

  const SoundFX = {
    ctx: null,
    master: null,
    unlocked: false,
    enabled: localStorage.getItem(SOUND_PREF_KEY) !== "0",
    lastHover: 0,

    ensure() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") this.ctx.resume();
        return this.ctx;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      const comp = this.ctx.createDynamicsCompressor();
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
      return this.ctx;
    },

    tone({ freq, to = 0, type = "sine", dur = 0.08, gain = 0.06, delay = 0 }) {
      const ctx = this.ctx;
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    },

    noise({ dur = 0.24, gain = 0.045, from = 500, to = 2600, delay = 0 }) {
      const ctx = this.ctx;
      const t0 = ctx.currentTime + delay;
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1.3;
      bp.frequency.setValueAtTime(from, t0);
      bp.frequency.exponentialRampToValueAtTime(to, t0 + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + dur * 0.3);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.master);
      src.start(t0);
      src.stop(t0 + dur + 0.03);
    },

    play(type) {
      if (!this.unlocked) return;
      if (!this.enabled && type !== "unmute") return;
      const ctx = this.ensure();
      if (!ctx) return;
      if (type === "hover") {
        const now = performance.now();
        if (ctx.state !== "running" || now - this.lastHover < 70) return;
        this.lastHover = now;
      }
      if (ctx.state === "suspended") ctx.resume();
      switch (type) {
        case "click":
          this.tone({ freq: 560, to: 360, type: "triangle", dur: 0.07, gain: 0.07 });
          this.tone({ freq: 1120, type: "sine", dur: 0.035, gain: 0.02 });
          break;
        case "pop":
          this.tone({ freq: 640, to: 1180, type: "sine", dur: 0.075, gain: 0.065 });
          break;
        case "calcTick":
          this.tone({ freq: 880, to: 1320, type: "triangle", dur: 0.065, gain: 0.055 });
          this.tone({ freq: 1760, type: "sine", dur: 0.05, gain: 0.025, delay: 0.03 });
          break;
        case "toggleOpen":
          this.tone({ freq: 520, type: "triangle", dur: 0.06, gain: 0.05 });
          this.tone({ freq: 780, type: "triangle", dur: 0.08, gain: 0.05, delay: 0.055 });
          break;
        case "toggleClose":
          this.tone({ freq: 780, type: "triangle", dur: 0.06, gain: 0.05 });
          this.tone({ freq: 520, type: "triangle", dur: 0.08, gain: 0.045, delay: 0.055 });
          break;
        case "whoosh":
          this.noise({ dur: 0.26, gain: 0.05, from: 450, to: 2800 });
          break;
        case "refresh":
          this.tone({ freq: 300, to: 920, type: "sine", dur: 0.32, gain: 0.05 });
          this.noise({ dur: 0.3, gain: 0.02, from: 800, to: 3200 });
          break;
        case "success":
          this.tone({ freq: 1046.5, type: "triangle", dur: 0.14, gain: 0.05 });
          this.tone({ freq: 1318.5, type: "triangle", dur: 0.14, gain: 0.05, delay: 0.07 });
          this.tone({ freq: 1568, type: "triangle", dur: 0.2, gain: 0.05, delay: 0.14 });
          break;
        case "hover":
          this.tone({ freq: 1500, type: "sine", dur: 0.03, gain: 0.012 });
          break;
        case "unmute":
          this.tone({ freq: 660, type: "sine", dur: 0.08, gain: 0.06 });
          this.tone({ freq: 990, type: "sine", dur: 0.12, gain: 0.06, delay: 0.07 });
          break;
        default:
          break;
      }
    }
  };

  function updateSoundButtons() {
    const on = SoundFX.enabled;
    const headerBtn = document.getElementById("btnSoundToggle");
    if (headerBtn) {
      headerBtn.classList.toggle("is-muted", !on);
      headerBtn.setAttribute("aria-pressed", String(on));
      headerBtn.setAttribute("aria-label", on ? "Matikan efek suara" : "Nyalakan efek suara");
    }
    const drawerBtn = document.getElementById("btnDrawerSound");
    if (drawerBtn) drawerBtn.setAttribute("aria-pressed", String(on));
    const drawerLabel = document.getElementById("drawerSoundLabel");
    if (drawerLabel) drawerLabel.textContent = on ? "Efek Suara: Aktif" : "Efek Suara: Mati";
    const drawerIcon = document.getElementById("drawerSoundIconUse");
    if (drawerIcon) drawerIcon.setAttribute("href", on ? "#ico-volume" : "#ico-volume-off");
  }

  function toggleSound() {
    SoundFX.enabled = !SoundFX.enabled;
    localStorage.setItem(SOUND_PREF_KEY, SoundFX.enabled ? "1" : "0");
    updateSoundButtons();
    if (SoundFX.enabled) SoundFX.play("unmute");
    const headerBtn = document.getElementById("btnSoundToggle");
    if (headerBtn) {
      headerBtn.classList.remove("is-pulsing");
      void headerBtn.offsetWidth;
      headerBtn.classList.add("is-pulsing");
    }
  }

  function initSoundFX() {
    const unlock = () => {
      SoundFX.unlocked = true;
      SoundFX.ensure();
    };
    document.addEventListener("pointerdown", unlock, { passive: true });
    document.addEventListener("touchstart", unlock, { passive: true });
    document.addEventListener("keydown", unlock);

    ["btnSoundToggle", "btnDrawerSound"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", toggleSound);
    });
    updateSoundButtons();

    document.addEventListener(
      "click",
      (e) => {
        const t = e.target.closest("button, a, .day-card, .cselect__option");
        if (!t || t.id === "btnSoundToggle" || t.id === "btnDrawerSound") return;
        if (t.matches(".btn-split--refresh")) return SoundFX.play("refresh");
        if (t.matches("[data-step-idx]")) {
          return SoundFX.play(t.getAttribute("aria-expanded") === "true" ? "toggleClose" : "toggleOpen");
        }
        if (t.matches(".preset-btn")) return SoundFX.play("calcTick");
        if (t.matches(".pill-btn, .cselect__option, .cselect__trigger, .day-card, .view-switch__btn, .ticker-chip")) {
          return SoundFX.play("pop");
        }
        if (t.matches("#btnNavToggle, .nav-drawer__close, .mobile-bottom-nav__item, .main-nav__link, .nav-drawer__link, .back-to-top, [data-scroll-to]")) {
          return SoundFX.play("whoosh");
        }
        SoundFX.play("click");
      },
      true
    );

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let lastEl = null;
      document.addEventListener(
        "pointerover",
        (e) => {
          const t = e.target.closest(".btn-split, .btn-soft, .card-btn, .pill-btn, .footer-white-pill, .main-nav__link");
          if (!t || t === lastEl) return;
          lastEl = t;
          SoundFX.play("hover");
        },
        { passive: true }
      );
      document.addEventListener(
        "pointerout",
        (e) => {
          if (lastEl && !lastEl.contains(e.relatedTarget)) lastEl = null;
        },
        { passive: true }
      );
    }
  }

  /* ---------- Scroll Counter & Text Highlight Engine ---------- */

  let counterObserver = null;
  let highlightObserver = null;
  let fadeUpObserver = null;
  let scanScheduled = false;

  function runCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const isRupiah = prefix.includes("Rp") && target >= 500;
    const fmt = (n) => {
      const val = isRupiah ? Math.round(n / 50) * 50 : Math.round(n);
      return `${prefix}${val.toLocaleString("id-ID")}${suffix}`;
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!Number.isFinite(target) || reduced) {
      if (Number.isFinite(target)) el.textContent = `${prefix}${Math.round(target).toLocaleString("id-ID")}${suffix}`;
      return;
    }
    const dur = Number(el.dataset.duration) || (isRupiah ? 760 : 900);
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = t === 1 ? 1 : 1 - Math.pow(1 - t, 3);
      if (t < 1) {
        el.textContent = fmt(target * eased);
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${Math.round(target).toLocaleString("id-ID")}${suffix}`;
      }
    };
    requestAnimationFrame(step);
  }

  function scanScrollEffects() {
    scanScheduled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counters = document.querySelectorAll('[data-count]:not([data-counted="1"])');
    const highlights = document.querySelectorAll(
      ".hero__title em:not(.is-highlighted), .page-hero__title em:not(.is-highlighted), .section-title em:not(.is-highlighted), .closing-showcase__title em:not(.is-highlighted), mark.scroll-mark:not(.is-highlighted)"
    );
    const fadeUps = document.querySelectorAll('[data-aos="fade-up"]:not(.is-visible)');

    if (reduced || !("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
      highlights.forEach((el) => el.classList.add("is-highlighted"));
      fadeUps.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!counterObserver) {
      counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            counterObserver.unobserve(entry.target);
            runCounter(entry.target);
          });
        },
        { threshold: 0.1 }
      );
    }
    if (!highlightObserver) {
      highlightObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            highlightObserver.unobserve(entry.target);
            entry.target.classList.add("is-highlighted");
          });
        },
        { threshold: 0.25 }
      );
    }
    if (!fadeUpObserver) {
      fadeUpObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            fadeUpObserver.unobserve(entry.target);
            entry.target.classList.add("is-visible");
          });
        },
        { rootMargin: "0px 0px -4% 0px", threshold: 0.04 }
      );
    }

    const winH = window.innerHeight || document.documentElement.clientHeight || 800;
    fadeUps.forEach((el) => {
      if (el.getBoundingClientRect().top <= winH * 0.96) {
        el.classList.add("fade-ready", "is-visible");
      } else {
        el.classList.add("fade-ready");
        fadeUpObserver.observe(el);
      }
    });
    counters.forEach((el) => counterObserver.observe(el));
    highlights.forEach((el) => highlightObserver.observe(el));
  }

  function scheduleScrollEffectsScan() {
    if (scanScheduled) return;
    scanScheduled = true;
    requestAnimationFrame(scanScrollEffects);
  }

  function initScrollEffects() {
    scanScrollEffects();
  }

  const HARI_INDO = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const BULAN_PENDEK = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  // Anchor sejarah akurat: 17 Agustus 1945 = Jumat Legi
  const PASARAN_JAWA = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];
  const ANCHOR_UTC = Date.UTC(1945, 7, 17);

  const state = {
    commodities: [],
    markets: [],
    villages: [],
    selectedCategory: "Semua",
    searchQuery: "",
    sortBy: "gainer",
    viewMode: "cards",
    recoCommodityId: "cengkeh-kering",
    selectedPasaranFilter: "Semua",
    selectedCalendarDateISO: null,
    marketSearchQuery: "",
    selectedVillageId: "desa-ngadirojo",
    selectedVillageZone: "Semua",
    villageSearchQuery: "",
    weatherLive: null,
    activeStepIndex: 0,
    drawerOpen: false,
    lastSyncLabel: "",
    lastSyncEpoch: 0,
    liveSourcesLabel: "Panel Harga Bapanas Jatim & BPP",
    liveBulletin: "",
    aiEnabled: false,
    lenis: null
  };

  /* ---------- SVG Vector Icon Helpers ---------- */

  function svgIcon(name, extraClass = "") {
    const cls = extraClass ? `ico ${extraClass}` : "ico";
    return `<svg class="${cls}" aria-hidden="true"><use href="#ico-${name}"/></svg>`;
  }

  function conveyorIcon(name = "arrow-right", isDiag = false) {
    const trackCls = isDiag ? "icon-conveyor icon-conveyor--diag" : "icon-conveyor";
    return `
      <span class="${trackCls}" aria-hidden="true">
        <svg class="ico ico--main"><use href="#ico-${name}"/></svg>
        <svg class="ico ico--clone"><use href="#ico-${name}"/></svg>
      </span>
    `;
  }

  function weatherIconName(code) {
    if (code === 0 || code === 1) return "sun";
    if (code === 2 || code === 3) return "cloud-sun";
    if (code === 45 || code === 48) return "mist";
    if (code >= 95) return "storm";
    if (code >= 51) return "rain";
    return "cloud-sun";
  }

  /* ---------- Custom Editorial Select Engine (Replaces Raw OS <select>) ---------- */

  function parseOptionParts(rawText) {
    const text = String(rawText || "").trim();
    const match = text.match(/^(.*)\s+\(([^()]+)\)$/);
    if (!match) return { title: text, meta: "" };
    let meta = match[2].trim();
    if (meta.includes("•")) {
      const parts = meta.split("•").map((s) => s.trim());
      const elev = parts[1].replace(/\s*-\s*/g, "-");
      meta = `${parts[0].split(" ")[0]} • ${elev}`;
    }
    return { title: match[1].trim(), meta };
  }

  function shortCommodityPillName(name) {
    return String(name || "")
      .replace("Gabah Kering Panen (GKP)", "Gabah (GKP)")
      .replace("Gabah Kering Giling (GKG)", "Gabah (GKG)")
      .replace("Beras Medium Selepan Lokal", "Beras Medium")
      .replace("Cengkeh Kering Lalpari Super", "Cengkeh Lalpari")
      .replace("Cengkeh Basah Petik Kebun", "Cengkeh Basah")
      .replace("Kakao Biji Kering Fermentasi", "Kakao Fermentasi")
      .replace("Kakao Biji Basah / Asalan Kering", "Kakao Basah")
      .replace("Kelapa Butir Tua Kupas Sabut", "Kelapa Butir")
      .replace("Kopra Putih Kering Jemur", "Kopra Putih")
      .replace("Jagung Pipil Kering Pakan", "Jagung Pipil")
      .replace("Kedelai Lokal Biji Bersih", "Kedelai Lokal")
      .replace("Singkong Segar & Gaplek Kering", "Singkong & Gaplek")
      .replace("Kacang Tanah Ose (Kupas Kering)", "Kacang Tanah")
      .replace("Jahe Emprit Segar Cuci Tanah", "Jahe Emprit")
      .replace("Porang Umbi Bersih Kebun", "Porang Umbi")
      .replace("Pisang Raja & Kepok Kuning Tua", "Pisang Raja");
  }

  function closeAllCustomSelects(exceptWrap = null) {
    document.querySelectorAll(".cselect.is-open").forEach((wrap) => {
      if (wrap === exceptWrap) return;
      wrap.classList.remove("is-open");
      const trig = wrap.querySelector(".cselect__trigger");
      if (trig) trig.setAttribute("aria-expanded", "false");
      const hostPanel = wrap.closest(".control-panel, .calc-form-card");
      if (hostPanel) hostPanel.classList.remove("has-open-select");
    });
  }

  function syncCustomSelect(selectEl) {
    if (!selectEl) return;
    let wrap = selectEl._cselectWrap;
    if (!wrap || !wrap.isConnected) {
      enhanceSelect(selectEl);
      return;
    }

    const triggerVal = wrap.querySelector(".cselect__value-wrap");
    const listEl = wrap.querySelector(".cselect__list");
    const searchInput = wrap.querySelector(".cselect__search");
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const options = Array.from(selectEl.options);
    const selectedOpt = options.find((o) => o.value === selectEl.value) || options[0];

    if (selectedOpt && triggerVal) {
      const { title, meta } = parseOptionParts(selectedOpt.textContent);
      triggerVal.innerHTML = `
        <span class="cselect__title">${escapeHtml(title)}</span>
        ${meta ? `<span class="cselect__badge">${escapeHtml(meta)}</span>` : ""}
      `;
    }

    const filtered = options.filter((o) => !query || o.textContent.toLowerCase().includes(query));
    if (!filtered.length) {
      listEl.innerHTML = `<div class="cselect__empty">Pilihan tidak ditemukan</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((opt) => {
        const isSel = opt.value === selectEl.value;
        const { title, meta } = parseOptionParts(opt.textContent);
        return `
          <button
            type="button"
            class="cselect__option ${isSel ? "is-selected" : ""}"
            role="option"
            aria-selected="${isSel}"
            data-val="${escapeHtml(opt.value)}"
          >
            <span class="cselect__opt-left">
              <span class="cselect__check">${svgIcon("check", "ico--sm")}</span>
              <span class="cselect__opt-title">${escapeHtml(title)}</span>
            </span>
            ${meta ? `<span class="cselect__opt-meta">${escapeHtml(meta)}</span>` : ""}
          </button>
        `;
      })
      .join("");
  }

  function enhanceSelect(selectEl) {
    if (!selectEl) return;
    if (selectEl._cselectWrap && selectEl._cselectWrap.isConnected) {
      syncCustomSelect(selectEl);
      return;
    }

    selectEl.classList.add("cselect__native");
    selectEl.setAttribute("tabindex", "-1");

    const wrap = document.createElement("div");
    wrap.className = "cselect";
    if (selectEl.getAttribute("style")) {
      const inlineFlex = selectEl.style.flex;
      const inlineWidth = selectEl.style.width;
      if (inlineFlex) wrap.style.flex = inlineFlex;
      if (inlineWidth) wrap.style.width = inlineWidth;
    }

    const hasSearch = selectEl.options.length >= 8;
    const ariaLabel = selectEl.getAttribute("aria-label") || "Pilih opsi";

    wrap.innerHTML = `
      <button type="button" class="cselect__trigger" aria-haspopup="listbox" aria-expanded="false" aria-label="${escapeHtml(ariaLabel)}">
        <span class="cselect__value-wrap"></span>
        <span class="cselect__chevron">${svgIcon("chevron-down", "ico--sm")}</span>
      </button>
      <div class="cselect__menu" role="listbox" data-lenis-prevent>
        ${
          hasSearch
            ? `<div class="cselect__search-wrap">
                 <span class="cselect__search-ico">${svgIcon("search", "ico--sm")}</span>
                 <input type="search" class="cselect__search" placeholder="Ketik untuk mencari cepat..." aria-label="Filter daftar pilihan">
               </div>`
            : ""
        }
        <div class="cselect__list" data-lenis-prevent></div>
      </div>
    `;

    selectEl.insertAdjacentElement("afterend", wrap);
    selectEl._cselectWrap = wrap;

    const trigger = wrap.querySelector(".cselect__trigger");
    const listEl = wrap.querySelector(".cselect__list");
    const searchInput = wrap.querySelector(".cselect__search");

    if (selectEl.id) {
      const linkedLabel = document.querySelector(`label[for="${selectEl.id}"]`);
      if (linkedLabel && !linkedLabel._cselectBound) {
        linkedLabel._cselectBound = true;
        linkedLabel.addEventListener("click", (ev) => {
          ev.preventDefault();
          trigger.focus();
          trigger.click();
        });
      }
    }

    trigger.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const willOpen = !wrap.classList.contains("is-open");
      closeAllCustomSelects(wrap);
      wrap.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      const hostPanel = wrap.closest(".control-panel, .calc-form-card");
      if (hostPanel) hostPanel.classList.toggle("has-open-select", willOpen);

      if (willOpen) {
        if (searchInput) {
          searchInput.value = "";
          syncCustomSelect(selectEl);
          if (!window.matchMedia("(pointer: coarse)").matches) {
            setTimeout(() => searchInput.focus(), 20);
          }
        }
        const activeRow = listEl.querySelector(".cselect__option.is-selected");
        if (activeRow) {
          listEl.scrollTop = Math.max(0, activeRow.offsetTop - 48);
        } else {
          listEl.scrollTop = 0;
        }
      }
    });

    if (searchInput) {
      searchInput.addEventListener("click", (ev) => ev.stopPropagation());
      searchInput.addEventListener("input", () => syncCustomSelect(selectEl));
    }

    listEl.addEventListener("click", (ev) => {
      const optBtn = ev.target.closest(".cselect__option");
      if (!optBtn) return;
      ev.stopPropagation();
      const newVal = optBtn.getAttribute("data-val");
      if (selectEl.value !== newVal) {
        selectEl.value = newVal;
        selectEl.dispatchEvent(new Event("change", { bubbles: true }));
      }
      syncCustomSelect(selectEl);
      closeAllCustomSelects();
      trigger.focus();
    });

    syncCustomSelect(selectEl);
  }

  function enhanceAllSelects() {
    document.querySelectorAll("select.select-control, select.form-input").forEach((sel) => {
      enhanceSelect(sel);
    });
  }

  /* ---------- Utilities & Javanese Calendar Engine ---------- */

  function formatRupiah(num) {
    return "Rp " + Math.round(Number(num) || 0).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    return escapeHtml(str)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  function stripMarkdown(str) {
    return String(str ?? "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1");
  }

  function animateCurrency(el, targetValue) {
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prev = Number(el._numericVal);
    el._numericVal = targetValue;
    if (prefersReduced || !Number.isFinite(prev) || prev === targetValue) {
      el.textContent = formatRupiah(targetValue);
      return;
    }
    if (el._rafId) cancelAnimationFrame(el._rafId);
    const start = performance.now();
    const duration = 380;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(prev + (targetValue - prev) * eased);
      el.textContent = formatRupiah(current);
      if (t < 1) {
        el._rafId = requestAnimationFrame(step);
      } else {
        el.textContent = formatRupiah(targetValue);
      }
    };
    el._rafId = requestAnimationFrame(step);
  }

  function triggerSwapAnimation(el) {
    if (!el) return;
    el.classList.remove("is-swapping");
    void el.offsetWidth;
    el.classList.add("is-swapping");
  }

  function getJavaneseDateInfo(dateObj) {
    const y = dateObj.getFullYear();
    const m = dateObj.getMonth();
    const d = dateObj.getDate();
    const targetUTC = Date.UTC(y, m, d);
    const diffDays = Math.floor((targetUTC - ANCHOR_UTC) / 86400000);
    const pasaranIndex = ((diffDays % 5) + 5) % 5;
    const pasaran = PASARAN_JAWA[pasaranIndex];
    const hari = HARI_INDO[dateObj.getDay()];
    const iso = [
      y,
      String(m + 1).padStart(2, "0"),
      String(d).padStart(2, "0")
    ].join("-");

    return {
      iso,
      hari,
      pasaran,
      tanggalLabel: `${d} ${BULAN_PENDEK[m]} ${y}`,
      shortDate: `${d} ${BULAN_PENDEK[m]}`,
      weton: `${hari} ${pasaran}`
    };
  }

  function formatTimeWIB(dateObj) {
    const hh = String(dateObj.getHours()).padStart(2, "0");
    const mm = String(dateObj.getMinutes()).padStart(2, "0");
    return `${hh}.${mm} WIB`;
  }

  function getTerminalMarketLiveState(now) {
    const minutes = now.getHours() * 60 + now.getMinutes();
    if (minutes >= 210 && minutes <= 465) {
      return "Subuh Terminal: BUKA (03.30-07.45)";
    }
    if (minutes > 465 && minutes <= 690) {
      return "Pasar Induk Lorok: BUKA";
    }
    if (minutes >= 150 && minutes < 210) {
      return "Siaga Bongkar Subuh (03.30)";
    }
    return "Subuh Buka 03.30 WIB";
  }

  function showToast(msg) {
    const el = document.getElementById("appToast");
    if (!el) return;
    clearTimeout(showToast._timer);
    clearTimeout(showToast._hideTimer);
    el.textContent = msg;
    el.classList.remove("is-closing", "is-hidden");
    SoundFX.play("success");
    showToast._timer = setTimeout(() => {
      el.classList.add("is-closing");
      showToast._hideTimer = setTimeout(() => {
        el.classList.add("is-hidden");
        el.classList.remove("is-closing");
      }, 240);
    }, 3200);
  }

  /* ---------- Mobile & Tablet Navigation Drawer Controller ---------- */

  function openNavDrawer() {
    const drawer = document.getElementById("mobileNavDrawer");
    const toggle = document.getElementById("btnNavToggle");
    if (!drawer || !toggle) return;
    state.drawerOpen = true;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    if (state.lenis) state.lenis.stop();
  }

  function closeNavDrawer(returnFocus = false) {
    const drawer = document.getElementById("mobileNavDrawer");
    const toggle = document.getElementById("btnNavToggle");
    if (!drawer || !toggle || !state.drawerOpen) return;
    state.drawerOpen = false;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    if (state.lenis) state.lenis.start();
    if (returnFocus) toggle.focus();
  }

  function toggleNavDrawer() {
    if (state.drawerOpen) closeNavDrawer(true);
    else openNavDrawer();
  }

  /* ---------- Load Data + Local Officer Overrides ---------- */

  function hydrateData() {
    const raw = window.PASARTANI_DATA;
    const savedOverrides = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const cachedLiveFeed = JSON.parse(localStorage.getItem(LIVE_CACHE_KEY) || "null");
    const liveCommodities = (cachedLiveFeed && cachedLiveFeed.commodities) || {};

    state.markets = raw.markets.map((m) => ({ ...m }));
    state.villages = raw.villages.map((v) => ({ ...v }));

    const savedVillage = localStorage.getItem(MY_VILLAGE_KEY);
    if (savedVillage && state.villages.some((v) => v.id === savedVillage)) {
      state.selectedVillageId = savedVillage;
    }

    state.commodities = raw.commodities.map((item) => {
      let base = {
        ...item,
        pricesByMarket: { ...item.pricesByMarket },
        history7d: [...item.history7d]
      };

      // 1. Apply automatic live feed (Bapanas Jatim / Gemini Grounding) first
      const liveItem = liveCommodities[item.id];
      if (liveItem && Number(liveItem.price) > 0) {
        const updatedMarkets = { ...base.pricesByMarket, ...(liveItem.pricesByMarket || {}) };
        const topPrice = Math.max(...Object.values(updatedMarkets));
        const prevPrice = Number(liveItem.prevPrice) > 0 ? Number(liveItem.prevPrice) : base.prevPrice;
        base = {
          ...base,
          price: topPrice,
          prevPrice,
          pricesByMarket: updatedMarkets,
          history7d: [...base.history7d.slice(0, 6), topPrice]
        };
      }

      // 2. Local officer manual overrides on this device still take top priority
      const ov = savedOverrides[item.id];
      if (!ov) return base;
      const officerMarkets = { ...base.pricesByMarket, ...(ov.pricesByMarket || {}) };
      const officerTop = Math.max(...Object.values(officerMarkets));
      return {
        ...base,
        price: officerTop,
        prevPrice: ov.prevPrice ?? base.prevPrice,
        note: ov.note || base.note,
        pricesByMarket: officerMarkets,
        history7d: [...base.history7d.slice(0, 6), officerTop]
      };
    });

    if (cachedLiveFeed) {
      if (Array.isArray(cachedLiveFeed.sources) && cachedLiveFeed.sources.length) {
        state.liveSourcesLabel = cachedLiveFeed.sources.join(" • ");
      }
      if (cachedLiveFeed.bulletin) state.liveBulletin = cachedLiveFeed.bulletin;
      state.aiEnabled = Boolean(cachedLiveFeed.aiEnabled);
    }

    const savedSync = localStorage.getItem(SYNC_TIME_KEY);
    if (savedSync) {
      state.lastSyncLabel = savedSync;
    } else if (cachedLiveFeed && cachedLiveFeed.syncLabel) {
      state.lastSyncLabel = cachedLiveFeed.syncLabel;
    } else {
      const now = new Date();
      const info = getJavaneseDateInfo(now);
      state.lastSyncLabel = `${info.weton}, ${info.shortDate} • 05.30 WIB`;
    }
  }

  /* ---------- Sparkline SVG Generator ---------- */

  function buildSparklineSVG(values, trendType) {
    if (!values || values.length < 2) return "";
    const w = 96;
    const h = 30;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const pts = values
      .map((v, idx) => {
        const x = (idx / (values.length - 1)) * (w - 6) + 3;
        const y = h - 5 - ((v - min) / span) * (h - 10);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

    const stroke =
      trendType === "up" ? "#136A39" : trendType === "down" ? "#B42B16" : "#766A60";
    const lastParts = pts.split(" ").pop().split(",");

    return `
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <polyline fill="none" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
        <circle cx="${lastParts[0]}" cy="${lastParts[1]}" r="3.2" fill="${stroke}" />
      </svg>
    `;
  }

  /* ---------- Header & Hero Live Metrics ---------- */

  function renderHeroAndLiveHeader() {
    const now = new Date();
    const todayInfo = getJavaneseDateInfo(now);

    const liveBadge = document.getElementById("livePasaranBadge");
    if (liveBadge) {
      liveBadge.innerHTML = `${svgIcon("store", "ico--sm")} <span><strong>${escapeHtml(todayInfo.weton)}</strong> (${escapeHtml(todayInfo.shortDate)})</span>`;
    }

    const terminalStatus = document.getElementById("terminalLiveStatus");
    if (terminalStatus) {
      terminalStatus.innerHTML = `${svgIcon("clock", "ico--sm")} <span>${escapeHtml(getTerminalMarketLiveState(now))}</span>`;
    }

    const openMarketsToday = state.markets.filter((m) => m.pasaran.includes(todayInfo.pasaran));
    const sortedByGain = [...state.commodities].sort(
      (a, b) => (b.price - b.prevPrice) - (a.price - a.prevPrice)
    );
    const topGainer = sortedByGain[0];
    const gainDiff = topGainer.price - topGainer.prevPrice;

    const elTotal = document.getElementById("statTotalCommodities");
    if (elTotal) {
      elTotal.innerHTML = `<span data-count="${state.villages.length}">${state.villages.length}</span> Desa • <span data-count="${state.commodities.length}">${state.commodities.length}</span> Komoditas`;
    }
    const elPasaran = document.getElementById("statTodayPasaran");
    if (elPasaran) elPasaran.textContent = todayInfo.weton;
    const elOpenCount = document.getElementById("statOpenMarketsCount");
    if (elOpenCount) elOpenCount.textContent = `${openMarketsToday.length} Pasar Tumpah Aktif`;

    const shortGainerName = topGainer.name
      .split(" (")[0]
      .replace(" Super", "")
      .replace(" Fermentasi", "");
    const elTopGainer = document.getElementById("statTopGainer");
    if (elTopGainer) elTopGainer.textContent = shortGainerName;
    const elTopDelta = document.getElementById("statTopGainerDelta");
    if (elTopDelta) {
      elTopDelta.textContent =
        gainDiff >= 0
          ? `Naik +${formatRupiah(gainDiff)} / ${topGainer.unit}`
          : `Stabil ${formatRupiah(topGainer.price)}`;
    }

    const shortTime = state.lastSyncLabel.includes("•")
      ? state.lastSyncLabel.split("•")[1].trim()
      : formatTimeWIB(now);
    const elLastUp = document.getElementById("statLastUpdated");
    if (elLastUp) elLastUp.textContent = shortTime;
    const elSyncTxt = document.getElementById("syncTimestampText");
    if (elSyncTxt) elSyncTxt.textContent = state.lastSyncLabel;

    const sourceEl = document.getElementById("syncSourceText");
    if (sourceEl) sourceEl.textContent = state.liveSourcesLabel;

    const badgeTextEl = document.getElementById("autoSyncBadgeText");
    if (badgeTextEl) {
      badgeTextEl.textContent = state.aiEnabled ? "AUTO-SYNC AI + BAPANAS" : "AUTO-SYNC AKTIF";
    }

    const bulletinEl = document.getElementById("autoBulletinText");
    if (bulletinEl && state.liveBulletin) {
      bulletinEl.textContent = state.liveBulletin;
    }

    renderDashboardKPIs(todayInfo, openMarketsToday, topGainer, gainDiff);
    renderHomeExecutivePulse(todayInfo, openMarketsToday);
    scheduleScrollEffectsScan();
  }

  /* ---------- Multi-Page Modules: Dashboard KPIs (harga.html) & Home Pulse (index.html) ---------- */

  function renderDashboardKPIs(todayInfo, openMarketsToday, topGainer, gainDiff) {
    const kpiGrid = document.getElementById("dashKpiGrid");
    if (!kpiGrid || !state.commodities.length) return;

    const gkp = state.commodities.find((c) => c.id === "padi-gkp") || state.commodities[0];
    const upCount = state.commodities.filter((c) => c.price > c.prevPrice).length;
    const stableCount = state.commodities.filter((c) => c.price === c.prevPrice).length;
    const shortGainer = topGainer.name.split(" (")[0].replace(" Super", "");

    let maxSpread = 0;
    let spreadCommodity = state.commodities[0];
    state.commodities.forEach((item) => {
      const vals = Object.values(item.pricesByMarket);
      const sp = Math.max(...vals) - Math.min(...vals);
      if (sp > maxSpread) {
        maxSpread = sp;
        spreadCommodity = item;
      }
    });

    kpiGrid.innerHTML = `
      <article class="dash-kpi-card gsap-card flip-3d">
        <div class="dash-kpi-card__head">
          <span class="dash-kpi-card__label">Acuan GKP Petani</span>
          <span class="dash-kpi-card__ico">${svgIcon("sprout", "ico--sm")}</span>
        </div>
        <div class="dash-kpi-card__val"><span data-count="${gkp.price}" data-prefix="Rp ">${formatRupiah(gkp.price)}</span>/kg</div>
        <div class="dash-kpi-card__sub">HPP Pemerintah ${formatRupiah(gkp.govRefPrice)}/kg</div>
      </article>

      <article class="dash-kpi-card gsap-card flip-3d">
        <div class="dash-kpi-card__head">
          <span class="dash-kpi-card__label">Naik Tertinggi</span>
          <span class="dash-kpi-card__ico">${svgIcon("trend-up", "ico--sm")}</span>
        </div>
        <div class="dash-kpi-card__val">${escapeHtml(shortGainer)}</div>
        <div class="dash-kpi-card__sub" style="color:var(--up-text);">${gainDiff >= 0 ? `+${formatRupiah(gainDiff)}` : formatRupiah(topGainer.price)} / ${escapeHtml(topGainer.unit)}</div>
      </article>

      <article class="dash-kpi-card gsap-card flip-3d">
        <div class="dash-kpi-card__head">
          <span class="dash-kpi-card__label">Tren Pasar Subuh</span>
          <span class="dash-kpi-card__ico">${svgIcon("tag", "ico--sm")}</span>
        </div>
        <div class="dash-kpi-card__val"><span data-count="${upCount}">${upCount}</span> Naik • <span data-count="${stableCount}">${stableCount}</span> Stabil</div>
        <div class="dash-kpi-card__sub">Dari ${state.commodities.length} komoditas pantauan</div>
      </article>

      <article class="dash-kpi-card gsap-card flip-3d">
        <div class="dash-kpi-card__head">
          <span class="dash-kpi-card__label">Pasaran ${escapeHtml(todayInfo.pasaran)}</span>
          <span class="dash-kpi-card__ico">${svgIcon("store", "ico--sm")}</span>
        </div>
        <div class="dash-kpi-card__val"><span data-count="${openMarketsToday.length}">${openMarketsToday.length}</span> Pasar Aktif</div>
        <div class="dash-kpi-card__sub">Selisih pasar s/d ${formatRupiah(maxSpread)} (${escapeHtml(shortCommodityPillName(spreadCommodity.name))})</div>
      </article>
    `;
  }

  function renderHomeExecutivePulse(todayInfo, openMarketsToday) {
    const weatherBox = document.getElementById("homeWeatherQuick");
    const marketsBox = document.getElementById("homeMarketsQuick");
    const topGrid = document.getElementById("homeTopCommoditiesGrid");

    const fb = window.PASARTANI_DATA.weatherFallback;
    const live = state.weatherLive;
    const currentTemp = live ? Math.round(live.currentTemp) : 28;
    const rainProb = live ? Math.round(live.todayRainProb) : fb.rainProb;
    const humidity = live ? Math.round(live.humidity) : fb.humidity;
    const currentCode = live ? live.currentCode : 2;
    const condText = live ? live.conditionText : "Cerah Pagi • Waspada Hujan Sore";
    const dryingWindow =
      rainProb <= 40
        ? "07.00 - 14.30 WIB (Cerah Panjang)"
        : rainProb <= 70
        ? "07.30 - 11.45 WIB (Siapkan Terpal Siang)"
        : "07.30 - 10.30 WIB (Gunakan Para-Para UV / Dryer KUD)";

    if (weatherBox) {
      weatherBox.innerHTML = `
        <div>
          <span class="reco-banner__tag">${svgIcon("cloud-sun", "ico--sm")} <span>CUACA &amp; JAM JEMUR HARI INI</span></span>
          <div class="weather-temp-row" style="margin-top:8px;">
            <span class="weather-icon-badge">${svgIcon(weatherIconName(currentCode))}</span>
            <span class="weather-temp-big"><span data-count="${currentTemp}" data-suffix="°C">${currentTemp}°C</span></span>
            <div>
              <div style="font-family:var(--font-display);font-size:1.08rem;font-weight:700;">${escapeHtml(condText)}</div>
              <div style="font-size:0.84rem;color:var(--ink-secondary);">Hujan <strong>${rainProb}%</strong> • Lembap <strong>${humidity}%</strong></div>
            </div>
          </div>
          <p style="margin:12px 0 0;font-size:0.9rem;color:var(--ink);">
            <strong>Jendela Jemur Aman:</strong> ${escapeHtml(dryingWindow)}
          </p>
        </div>
        <div>
          <a href="./pasar.html#cuaca-agroklimat" class="card-btn" style="width:100%;">
            <span>Prakiraan Cuaca 5 Hari &amp; Aturan Pupuk</span>
            ${svgIcon("arrow-right", "ico--sm")}
          </a>
        </div>
      `;
    }

    if (marketsBox) {
      marketsBox.innerHTML = `
        <div>
          <span class="reco-banner__tag">${svgIcon("store", "ico--sm")} <span>KALENDER JAWA • ${escapeHtml(todayInfo.weton.toUpperCase())} (${escapeHtml(todayInfo.shortDate)})</span></span>
          <h3 style="margin:8px 0 8px;font-family:var(--font-display);font-size:1.35rem;font-weight:700;">
            ${openMarketsToday.length} Titik Pasar Buka Hari Ini
          </h3>
          <div class="chip-row" style="margin-bottom:10px;">
            ${openMarketsToday
              .map((m) => `<span class="pasaran-pill">${svgIcon("check", "ico--sm")} <span>${escapeHtml(m.name.split(" (")[0])}</span></span>`)
              .join("")}
          </div>
          <p style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">
            Termasuk jadwal otomatis <strong>Pasar Pahing Lorok</strong> dan <strong>Pasar Pon Montongan</strong> hingga 14 hari ke depan.
          </p>
        </div>
        <div>
          <a href="./pasar.html" class="card-btn card-btn--primary" style="width:100%;">
            <span>Buka Kalender 14 Hari &amp; 9 Pasar</span>
            ${svgIcon("arrow-right", "ico--sm")}
          </a>
        </div>
      `;
    }

    if (topGrid && state.commodities.length) {
      const featuredIds = ["padi-gkp", "cengkeh-kering", "kakao-kering", "kelapa-butir", "kopra-putih", "jagung-pipil"];
      const picks = featuredIds
        .map((id) => state.commodities.find((c) => c.id === id))
        .filter(Boolean);

      topGrid.innerHTML = picks
        .map((item, idx) => {
          const diff = item.price - item.prevPrice;
          const pct = ((diff / item.prevPrice) * 100).toFixed(1).replace(".", ",");
          const trendType = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
          const trendIcon =
            diff > 0 ? svgIcon("trend-up", "ico--sm") : diff < 0 ? svgIcon("trend-down", "ico--sm") : svgIcon("trend-flat", "ico--sm");
          const trendText =
            diff > 0 ? `+${formatRupiah(diff)} (+${pct}%)` : diff < 0 ? `-${formatRupiah(Math.abs(diff))} (${pct}%)` : "Stabil";
          const best = getBestMarketForCommodity(item);
          const cutClass = idx % 2 === 0 ? "cut-card" : "cut-card-alt";

          return `
            <article class="commodity-card ${cutClass} gsap-card" data-commodity-id="${escapeHtml(item.id)}">
              <div>
                <div class="commodity-card__top">
                  <span class="category-tag">${escapeHtml(item.category)}</span>
                  <span class="trend-badge trend-badge--${trendType}">${trendIcon} <span>${trendText}</span></span>
                </div>
                <h3 class="commodity-card__name">${escapeHtml(item.name)}</h3>
                <p class="commodity-card__std">${escapeHtml(item.moistureStd)}</p>
              </div>

              <div>
                <div class="commodity-card__price-row">
                  <div>
                    <div class="price-main"><span data-count="${best.price}" data-prefix="Rp ">${formatRupiah(best.price)}</span><span class="price-unit-inline">/${escapeHtml(item.unit)}</span></div>
                    <div class="price-unit">Tertinggi di ${escapeHtml(best.node.shortName)}</div>
                  </div>
                  <div class="sparkline-wrap">
                    ${buildSparklineSVG(item.history7d, trendType)}
                    <span class="sparkline-label">Tren 7 Hari</span>
                  </div>
                </div>
              </div>

              <div class="commodity-card__actions">
                <button type="button" class="card-btn" data-action="detail-commodity" data-id="${escapeHtml(item.id)}">
                  <span>Cek 4 Pasar</span>
                  ${svgIcon("arrow-right", "ico--sm")}
                </button>
                <button type="button" class="card-btn card-btn--primary" data-action="calc-commodity" data-id="${escapeHtml(item.id)}">
                  ${svgIcon("calc", "ico--sm")}
                  <span>Hitung Panen</span>
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  /* ---------- Live Subuh Commodity Marquee Ribbon ---------- */

  function renderLiveTicker() {
    const track = document.getElementById("liveTickerTrack");
    if (!track || !state.commodities.length) return;

    const buildPass = (isClone) =>
      state.commodities
        .map((item) => {
          const best = getBestMarketForCommodity(item);
          const diff = item.price - item.prevPrice;
          const deltaCls =
            diff > 0 ? "ticker-chip__delta--up" : diff < 0 ? "ticker-chip__delta--down" : "ticker-chip__delta--flat";
          const deltaTxt =
            diff > 0
              ? `+${Math.round(diff).toLocaleString("id-ID")}`
              : diff < 0
              ? `-${Math.round(Math.abs(diff)).toLocaleString("id-ID")}`
              : "Stabil";
          return `
            <button
              type="button"
              class="ticker-chip"
              data-action="detail-commodity"
              data-id="${escapeHtml(item.id)}"
              ${isClone ? 'tabindex="-1" aria-hidden="true"' : ""}
            >
              <span class="ticker-chip__name">${escapeHtml(shortCommodityPillName(item.name))}</span>
              <span class="ticker-chip__price">${formatRupiah(best.price)}/${escapeHtml(item.unit)}</span>
              <span class="ticker-chip__delta ${deltaCls}">${escapeHtml(deltaTxt)}</span>
            </button>
          `;
        })
        .join("");

    track.innerHTML = buildPass(false) + buildPass(true);
  }

  /* ---------- Weather & Agroklimat Engine (Open-Meteo Live + BMKG Fallback) ---------- */

  function describeWeatherCode(code) {
    if (code === 0 || code === 1) return "Cerah Berawan";
    if (code === 2 || code === 3) return "Berawan Hangat";
    if (code === 45 || code === 48) return "Kabut Pagi Lereng";
    if (code >= 51 && code <= 57) return "Gerimis Ringan";
    if (code >= 61 && code <= 65) return "Hujan Sedang";
    if (code >= 80 && code <= 82) return "Hujan Lokal Siang/Sore";
    if (code >= 95) return "Hujan Petir Sore";
    return "Berawan Lembap";
  }

  function getFarmActionForRainProb(rainProb) {
    if (rainProb <= 35) return "Aman jemur gabah, cengkeh & kopra s/d 14.30 WIB";
    if (rainProb <= 65) return "Jemur pagi 07.30-11.30 WIB, tabur pupuk benam pagi";
    return "Siaga hujan: pakai terpal lipat / dryer KUD & sanitasi drainase";
  }

  function buildFallbackForecast5Days() {
    const base = new Date();
    const pattern = [
      { min: 23, max: 30, rain: 70, code: 80 },
      { min: 23, max: 31, rain: 55, code: 2 },
      { min: 22, max: 29, rain: 80, code: 63 },
      { min: 23, max: 31, rain: 40, code: 1 },
      { min: 23, max: 30, rain: 65, code: 80 }
    ];
    return pattern.map((p, idx) => {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + idx);
      const info = getJavaneseDateInfo(d);
      return {
        label: idx === 0 ? `Hari Ini (${info.pasaran})` : `${info.hari} ${info.pasaran}, ${info.shortDate}`,
        tempMin: p.min,
        tempMax: p.max,
        rainProb: p.rain,
        code: p.code,
        summary: describeWeatherCode(p.code),
        farmAction: getFarmActionForRainProb(p.rain)
      };
    });
  }

  function renderWeatherSection(animateCards = false) {
    const fb = window.PASARTANI_DATA.weatherFallback;
    const live = state.weatherLive;

    const currentTemp = live ? Math.round(live.currentTemp) : 28;
    const currentCode = live ? live.currentCode : 2;
    const tempRange = live ? `${Math.round(live.todayMin)}° - ${Math.round(live.todayMax)}°C` : `${fb.tempMin}° - ${fb.tempMax}°C`;
    const humidity = live ? Math.round(live.humidity) : fb.humidity;
    const rainProb = live ? Math.round(live.todayRainProb) : fb.rainProb;
    const windKmh = live ? Math.round(live.windKmh) : fb.windKmh;
    const condText = live ? live.conditionText : "Cerah Pagi • Potensi Hujan Sore";
    const sourceTag = live ? "DATA CUACA LANGSUNG KEC. NGADIROJO" : "ACUAN AGROKLIMAT MUSIMAN BMKG JATIM";

    const dryingWindow =
      rainProb <= 40
        ? "07.00 - 14.30 WIB (Cerah Panjang)"
        : rainProb <= 70
        ? "07.30 - 11.45 WIB (Tutup Terpal Siang)"
        : "07.30 - 10.30 WIB (Utamakan Para-Para UV / Dryer KUD)";

    const heroWeatherSub = document.getElementById("statHeroWeatherSub");
    if (heroWeatherSub) {
      heroWeatherSub.textContent = `${currentTemp}°C • Peluang Hujan ${rainProb}%`;
    }

    renderHomeExecutivePulse(getJavaneseDateInfo(new Date()), state.markets.filter((m) => m.pasaran.includes(getJavaneseDateInfo(new Date()).pasaran)));

    const nowCardEl = document.getElementById("weatherNowCard");
    if (!nowCardEl) return;

    nowCardEl.innerHTML = `
      <div>
        <span class="reco-banner__tag">${svgIcon("cloud-sun", "ico--sm")} <span>${escapeHtml(sourceTag)}</span></span>
        <div class="weather-temp-row" style="margin-top:8px;">
          <span class="weather-icon-badge">${svgIcon(weatherIconName(currentCode))}</span>
          <span class="weather-temp-big"><span data-count="${currentTemp}" data-suffix="°C">${currentTemp}°C</span></span>
          <div>
            <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;">${escapeHtml(condText)}</div>
            <div style="font-size:0.85rem;color:var(--ink-secondary);">Rentang Harian ${escapeHtml(tempRange)} • Kec. Ngadirojo (10-750 mdpl)</div>
          </div>
        </div>
      </div>

      <div class="weather-meta-pills">
        <span class="weather-pill">${svgIcon("rain", "ico--sm")} <span>Peluang Hujan: <strong data-count="${rainProb}" data-suffix="%">${rainProb}%</strong></span></span>
        <span class="weather-pill">${svgIcon("droplet", "ico--sm")} <span>Kelembapan: <strong data-count="${humidity}" data-suffix="%">${humidity}%</strong></span></span>
        <span class="weather-pill">${svgIcon("wind", "ico--sm")} <span>Angin: <strong data-count="${windKmh}" data-suffix=" km/jam">${windKmh} km/jam</strong></span></span>
      </div>

      <div style="background:var(--white);padding:14px 16px;border-radius:0 20px 0 20px;">
        <div style="display:flex;align-items:center;gap:6px;font-family:var(--font-ui);font-size:0.73rem;font-weight:700;letter-spacing:0.045em;text-transform:uppercase;color:var(--persimmon-deep);">
          ${svgIcon("sun", "ico--sm")}
          <span>Rekomendasi Jam Jemur Hari Ini</span>
        </div>
        <div style="font-family:var(--font-display);font-size:1.05rem;font-weight:700;margin-top:4px;">${escapeHtml(dryingWindow)}</div>
      </div>
    `;

    document.getElementById("weatherAdviceStack").innerHTML = `
      <div class="weather-advice-item">
        <h4 class="weather-advice-item__title">${svgIcon("sun", "ico--sm")} 1. Strategi Penjemuran Gabah, Cengkeh, Kopra &amp; Kakao</h4>
        <p class="weather-advice-item__text">${formatRichText(fb.dryingAdvice)}</p>
      </div>
      <div class="weather-advice-item">
        <h4 class="weather-advice-item__title">${svgIcon("sprout", "ico--sm")} 2. Waktu Terbaik Aplikasi Pupuk (Prinsip 4 Tepat Kementan)</h4>
        <p class="weather-advice-item__text">${formatRichText(fb.fertilizerWeatherRule)}</p>
      </div>
      <div class="weather-advice-item">
        <h4 class="weather-advice-item__title">${svgIcon("shield", "ico--sm")} 3. Peringatan Dini OPT Berdasarkan Kelembapan (${humidity}%)</h4>
        <p class="weather-advice-item__text">${formatRichText(fb.pestWeatherAlert)}</p>
      </div>
    `;

    const days5 = live && live.days5 ? live.days5 : buildFallbackForecast5Days();
    document.getElementById("forecast5Grid").innerHTML = days5
      .map(
        (d) => `
        <article class="forecast-day-card gsap-card flip-3d">
          <div class="forecast-day-card__head">
            <span class="forecast-day-card__date">${escapeHtml(d.label)}</span>
            ${svgIcon(weatherIconName(d.code))}
          </div>
          <div class="forecast-day-card__temp">${d.tempMin}° - ${d.tempMax}°C</div>
          <span class="forecast-day-card__rain">${svgIcon("droplet", "ico--sm")} <span>Hujan ${d.rainProb}% • ${escapeHtml(d.summary)}</span></span>
          <p style="margin:2px 0 0;font-size:0.82rem;color:var(--ink-secondary);font-weight:500;">${escapeHtml(d.farmAction)}</p>
        </article>
      `
      )
      .join("");

    if (animateCards) {
      refreshScrollAnimations("#forecast5Grid .gsap-card");
    }
  }

  async function fetchLiveNgadirojoWeather() {
    try {
      const { lat, lon } = window.PASARTANI_DATA.meta.coordinates;
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FJakarta&forecast_days=5`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) return;
      const json = await res.json();
      if (!json.current || !json.daily) return;

      const days5 = json.daily.time.map((isoStr, idx) => {
        const [yy, mm, dd] = isoStr.split("-").map(Number);
        const dt = new Date(yy, mm - 1, dd);
        const info = getJavaneseDateInfo(dt);
        const rainProb = Math.round(json.daily.precipitation_probability_max[idx] ?? 60);
        const wCode = json.daily.weather_code[idx];
        return {
          label: idx === 0 ? `Hari Ini (${info.pasaran})` : `${info.hari} ${info.pasaran}, ${info.shortDate}`,
          tempMin: Math.round(json.daily.temperature_2m_min[idx]),
          tempMax: Math.round(json.daily.temperature_2m_max[idx]),
          rainProb,
          code: wCode,
          summary: describeWeatherCode(wCode),
          farmAction: getFarmActionForRainProb(rainProb)
        };
      });

      state.weatherLive = {
        currentTemp: json.current.temperature_2m,
        currentCode: json.current.weather_code,
        humidity: json.current.relative_humidity_2m,
        windKmh: json.current.wind_speed_10m,
        conditionText: describeWeatherCode(json.current.weather_code),
        todayMin: json.daily.temperature_2m_min[0],
        todayMax: json.daily.temperature_2m_max[0],
        todayRainProb: json.daily.precipitation_probability_max[0] ?? 60,
        days5
      };

      renderWeatherSection(true);
    } catch (_err) {
      // Offline fallback remains active cleanly
    }
  }

  /* ---------- 18 Villages Directory & Advisory ---------- */

  function renderVillageControls() {
    const sel = document.getElementById("myVillageSelect");
    if (!sel) return;
    sel.innerHTML = state.villages
      .map((v, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        return `<option value="${escapeHtml(v.id)}" ${v.id === state.selectedVillageId ? "selected" : ""}>${num}. Desa ${escapeHtml(v.name)} (${escapeHtml(v.zone)} • ${escapeHtml(v.elevation)})</option>`;
      })
      .join("");

    const zoneCounts = { Semua: state.villages.length };
    state.villages.forEach((v) => {
      zoneCounts[v.zone] = (zoneCounts[v.zone] || 0) + 1;
    });

    const zones = [
      { key: "Semua", label: `Semua Desa (${zoneCounts.Semua})` },
      { key: "Pesisir Selatan & JLS", label: `Zona Pesisir Selatan & JLS (${zoneCounts["Pesisir Selatan & JLS"] || 0})` },
      { key: "Lembah Sungai Lorok", label: `Zona Lembah Sungai Lorok (${zoneCounts["Lembah Sungai Lorok"] || 0})` },
      { key: "Perbukitan & Lereng Utara", label: `Zona Perbukitan & Lereng Utara (${zoneCounts["Perbukitan & Lereng Utara"] || 0})` }
    ];

    document.getElementById("villageZonePills").innerHTML = zones
      .map((z) => {
        const active = state.selectedVillageZone === z.key ? "is-active" : "";
        return `<button type="button" class="pill-btn ${active}" data-village-zone="${escapeHtml(z.key)}">${escapeHtml(z.label)}</button>`;
      })
      .join("");

    syncCustomSelect(sel);
  }

  function mapVillageCropToCommodityId(cropName) {
    const lower = cropName.toLowerCase();
    if (lower.includes("gkg")) return "padi-gkg";
    if (lower.includes("padi") || lower.includes("gabah") || lower.includes("beras")) return "padi-gkp";
    if (lower.includes("cengkeh")) return "cengkeh-kering";
    if (lower.includes("kakao")) return "kakao-kering";
    if (lower.includes("kopra")) return "kopra-putih";
    if (lower.includes("kelapa")) return "kelapa-butir";
    if (lower.includes("jagung")) return "jagung-pipil";
    if (lower.includes("kedelai")) return "kedelai-lokal";
    if (lower.includes("kacang")) return "kacang-tanah";
    if (lower.includes("jahe")) return "jahe-emprit";
    if (lower.includes("porang")) return "porang-umbi";
    if (lower.includes("pisang")) return "pisang-raja";
    if (lower.includes("singkong") || lower.includes("gaplek")) return "singkong-gaplek";
    return "padi-gkp";
  }

  function renderVillageSpotlight(animateSwap = false) {
    const vIdx = state.villages.findIndex((v) => v.id === state.selectedVillageId);
    const v = state.villages[vIdx >= 0 ? vIdx : 0];
    const orderNum = String((vIdx >= 0 ? vIdx : 0) + 1).padStart(2, "0");
    const primaryCommodityId = mapVillageCropToCommodityId(v.recommendedHarvest[0] || "padi");

    const box = document.getElementById("villageSpotlightBox");
    if (!box) return;
    box.innerHTML = `
      <div class="village-spotlight__head">
        <div>
          <span class="reco-banner__tag">${svgIcon("pin", "ico--sm")} <span>DESA #${orderNum} DARI 18 DESA KEC. NGADIROJO • ${escapeHtml(v.zone)}</span></span>
          <h3 class="village-spotlight__title">Desa ${escapeHtml(v.name)}</h3>
          <div class="village-quick-facts">
            <span class="mini-chip">${svgIcon("map", "ico--sm")} <span>Ketinggian: ${escapeHtml(v.elevation)}</span></span>
            <span class="mini-chip">${svgIcon("pin", "ico--sm")} <span>Ke Terminal Lorok: ${escapeHtml(v.distanceToTerminal)}</span></span>
            <span class="mini-chip">${svgIcon("store", "ico--sm")} <span>Titik Jual: ${escapeHtml(v.nearestMarket)}</span></span>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-split" id="btnCopyVillageGuide">
            <span class="btn-split__text">Salin Panduan Desa</span>
            <span class="btn-split__icon">${conveyorIcon("arrow-right")}</span>
          </button>
          <button type="button" class="btn-soft" data-action="calc-commodity" data-id="${escapeHtml(primaryCommodityId)}">
            ${svgIcon("calc", "ico--sm")}
            <span>Hitung Panen Unggulan</span>
          </button>
        </div>
      </div>

      <div>
        <div class="micro-section-label">
          Komoditas Unggulan Panen Desa ${escapeHtml(v.name)}
        </div>
        <div class="chip-row" style="margin-bottom:10px;">
          ${v.recommendedHarvest
            .map(
              (crop) =>
                `<span class="pasaran-pill"><span style="color:var(--persimmon);display:inline-flex;">${svgIcon("spark", "ico--sm")}</span> <span>${escapeHtml(crop)}</span></span>`
            )
            .join("")}
        </div>
        <p style="margin:0;font-size:0.92rem;color:var(--ink-secondary);">
          <strong>Fokus Tanam &amp; Budidaya Lokal:</strong> ${formatRichText(v.plantingFocus)}
        </p>
      </div>

      <div class="village-detail-grid">
        <div class="village-detail-box village-detail-box--peach">
          <span class="village-detail-box__label">${svgIcon("store", "ico--sm")} <span>1. Strategi Panen, Pascapanen &amp; Pasar</span></span>
          <p class="village-detail-box__body">${formatRichText(v.harvestStrategy)}</p>
        </div>
        <div class="village-detail-box village-detail-box--peach">
          <span class="village-detail-box__label">${svgIcon("sprout", "ico--sm")} <span>2. Saran Dosis Pupuk Spesifik Lokasi (Acuan Resmi)</span></span>
          <p class="village-detail-box__body">${formatRichText(v.fertilizerAdvice)}</p>
        </div>
        <div class="village-detail-box">
          <span class="village-detail-box__label">${svgIcon("cloud-sun", "ico--sm")} <span>3. Prediksi Mikroklimat &amp; Antisipasi Cuaca Desa</span></span>
          <p class="village-detail-box__body">${formatRichText(v.localWeatherNote)}</p>
        </div>
        <div class="village-detail-box">
          <span class="village-detail-box__label">${svgIcon("shield", "ico--sm")} <span>4. Waspada Hama/Penyakit (OPT) &amp; Pengendalian PHT</span></span>
          <p class="village-detail-box__body">${formatRichText(v.pestControl)}</p>
        </div>
      </div>
    `;

    if (animateSwap) triggerSwapAnimation(box);

    const copyBtn = document.getElementById("btnCopyVillageGuide");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = [
          `PANDUAN RESMI TANI DESA ${v.name.toUpperCase()} (KEC. NGADIROJO - LOROK)`,
          `Zona: ${v.zone} (${v.elevation}) | Jarak Terminal: ${v.distanceToTerminal}`,
          `Komoditas Unggulan Panen: ${v.recommendedHarvest.join(", ")}`,
          ``,
          `- Strategi Panen & Jual: ${stripMarkdown(v.harvestStrategy)}`,
          `- Dosis Pupuk Anjuran: ${stripMarkdown(v.fertilizerAdvice)}`,
          `- Antisipasi Cuaca Desa: ${stripMarkdown(v.localWeatherNote)}`,
          `- Pengendalian Hama (PHT): ${stripMarkdown(v.pestControl)}`,
          ``,
          `Sumber Acuan: Kementan RI, BMKG Jatim, Puslitkoka, BSIP Balittro & BPP Ngadirojo.`
        ].join("\n");
        navigator.clipboard?.writeText(text);
        showToast(`Panduan tani Desa ${v.name} berhasil disalin.`);
      });
    }
  }

  function renderVillageDirectory(animateCards = false) {
    const grid = document.getElementById("villageDirectoryGrid");
    if (!grid) return;
    const q = state.villageSearchQuery.trim().toLowerCase();
    const filtered = state.villages.filter((v) => {
      const matchZone = state.selectedVillageZone === "Semua" || v.zone === state.selectedVillageZone;
      const matchText =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.zone.toLowerCase().includes(q) ||
        v.recommendedHarvest.some((c) => c.toLowerCase().includes(q)) ||
        v.fertilizerAdvice.toLowerCase().includes(q) ||
        v.harvestStrategy.toLowerCase().includes(q);
      return matchZone && matchText;
    });

    const countHeading = document.getElementById("villageCountHeading");
    if (countHeading) {
      countHeading.textContent =
        filtered.length === state.villages.length
          ? `Daftar Lengkap ${state.villages.length} Desa Kecamatan Ngadirojo`
          : `Menampilkan ${filtered.length} dari ${state.villages.length} Desa Kecamatan Ngadirojo`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="village-card cut-card" style="grid-column: 1 / -1; text-align:center;">
          <h4 style="margin:0 0 6px;">Desa atau komoditas tidak ditemukan</h4>
          <p style="margin:0;color:var(--ink-secondary);">Ketik salah satu dari 18 desa seperti Bodag, Hadiwarno, Hadiluwih, Wiyoro, atau Wonokarto.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((v) => {
        const masterIdx = state.villages.findIndex((item) => item.id === v.id);
        const num = String(masterIdx + 1).padStart(2, "0");
        const isSelected = v.id === state.selectedVillageId;

        return `
          <article class="village-card cut-card ${isSelected ? "is-selected" : ""} gsap-card">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="village-card__num">(${num}) • ${escapeHtml(v.elevation)}</span>
                <span class="category-tag">${escapeHtml(v.zone.split(" ")[0])}</span>
              </div>
              <h4 class="village-card__name">Desa ${escapeHtml(v.name)}</h4>
              <div style="font-size:0.8rem;color:var(--ink-secondary);margin-bottom:10px;">
                Ke Terminal: <strong>${escapeHtml(v.distanceToTerminal)}</strong>
              </div>
              <div class="chip-row">
                ${v.recommendedHarvest.slice(0, 3).map((c) => `<span class="mini-chip">${escapeHtml(c)}</span>`).join("")}
              </div>
            </div>

            <div>
              <p class="village-card__excerpt">
                ${formatRichText(v.harvestStrategy)}
              </p>
              <button type="button" class="card-btn ${isSelected ? "card-btn--primary" : ""}" style="width:100%;" data-select-village="${escapeHtml(v.id)}">
                ${
                  isSelected
                    ? `${svgIcon("check", "ico--sm")} <span>Aktif Ditampilkan</span>`
                    : `<span>Panduan Desa ${escapeHtml(v.name)}</span> ${svgIcon("arrow-right", "ico--sm")}`
                }
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    if (animateCards) {
      refreshScrollAnimations("#villageDirectoryGrid .gsap-card");
    }
  }

  /* ---------- Commodity Filter, Cards & Table (FR-1) ---------- */

  function renderCategoryPills() {
    const wrap = document.getElementById("categoryFilterPills");
    if (!wrap) return;
    const counts = { Semua: state.commodities.length };
    state.commodities.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });

    const categories = ["Semua", "Padi", "Palawija", "Cengkeh", "Kelapa", "Kakao", "Rempah"];
    wrap.innerHTML = categories
      .map((cat) => {
        const active = state.selectedCategory === cat ? "is-active" : "";
        return `<button type="button" class="pill-btn ${active}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${counts[cat] || 0})</button>`;
      })
      .join("");
  }

  function getFilteredCommodities() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = state.commodities.filter((item) => {
      const matchCat = state.selectedCategory === "Semua" || item.category === state.selectedCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.market_location.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    list.sort((a, b) => {
      if (state.sortBy === "gainer") {
        const pctA = ((a.price - a.prevPrice) / a.prevPrice) * 100;
        const pctB = ((b.price - b.prevPrice) / b.prevPrice) * 100;
        return pctB - pctA;
      }
      if (state.sortBy === "price-desc") return b.price - a.price;
      if (state.sortBy === "price-asc") return a.price - b.price;
      return a.name.localeCompare(b.name, "id");
    });

    return list;
  }

  function getBestMarketForCommodity(item) {
    const nodes = window.PASARTANI_DATA.marketNodes;
    let bestNode = nodes[0];
    let bestPrice = -1;
    nodes.forEach((n) => {
      const p = item.pricesByMarket[n.id] || item.price;
      if (p > bestPrice) {
        bestPrice = p;
        bestNode = n;
      }
    });
    return { node: bestNode, price: bestPrice };
  }

  function renderCommodities(animateCards = true) {
    const grid = document.getElementById("commodityGrid");
    const tbody = document.getElementById("commodityTableBody");
    if (!grid || !tbody) return;
    const items = getFilteredCommodities();

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="commodity-card cut-card" style="grid-column: 1 / -1; text-align:center; padding:36px;">
          <h3 style="margin:0 0 8px;">Komoditas tidak ditemukan</h3>
          <p style="margin:0 0 16px;color:var(--ink-secondary);">Coba kata kunci lain seperti gabah, cengkeh, kakao, kelapa, atau jagung.</p>
          <div><button type="button" class="btn-soft" id="btnResetCommoditySearch">Tampilkan Semua 16 Komoditas</button></div>
        </div>
      `;
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;">Tidak ada komoditas yang cocok dengan pencarian.</td></tr>`;
      const resetBtn = document.getElementById("btnResetCommoditySearch");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.selectedCategory = "Semua";
          state.searchQuery = "";
          document.getElementById("commoditySearch").value = "";
          renderCategoryPills();
          renderCommodities(true);
        });
      }
      return;
    }

    grid.innerHTML = items
      .map((item, idx) => {
        const diff = item.price - item.prevPrice;
        const pct = ((diff / item.prevPrice) * 100).toFixed(1).replace(".", ",");
        const trendType = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
        const trendIcon =
          diff > 0
            ? svgIcon("trend-up", "ico--sm")
            : diff < 0
            ? svgIcon("trend-down", "ico--sm")
            : svgIcon("trend-flat", "ico--sm");
        const trendText =
          diff > 0
            ? `+${formatRupiah(diff)} (+${pct}%)`
            : diff < 0
            ? `-${formatRupiah(Math.abs(diff))} (${pct}%)`
            : "Harga Stabil";

        const best = getBestMarketForCommodity(item);
        const cutClass = idx % 2 === 0 ? "cut-card" : "cut-card-alt";

        return `
          <article class="commodity-card ${cutClass} gsap-card" data-commodity-id="${escapeHtml(item.id)}">
            <div>
              <div class="commodity-card__top">
                <span class="category-tag">${escapeHtml(item.category)}</span>
                <span class="trend-badge trend-badge--${trendType}">${trendIcon} <span>${trendText}</span></span>
              </div>
              <h3 class="commodity-card__name">${escapeHtml(item.name)}</h3>
              <p class="commodity-card__std">${escapeHtml(item.moistureStd)}</p>
            </div>

            <div>
              <div class="commodity-card__price-row">
                <div>
                  <div class="price-main"><span data-count="${best.price}" data-prefix="Rp ">${formatRupiah(best.price)}</span><span class="price-unit-inline">/${escapeHtml(item.unit)}</span></div>
                  <div class="price-unit">Acuan HPP ${formatRupiah(item.govRefPrice)}</div>
                </div>
                <div class="sparkline-wrap">
                  ${buildSparklineSVG(item.history7d, trendType)}
                  <span class="sparkline-label">Tren 7 Hari</span>
                </div>
              </div>

              <div class="commodity-meta">
                <div class="commodity-meta__item">
                  <span class="commodity-meta__key">Harga Tertinggi Di</span>
                  <span class="commodity-meta__val">${escapeHtml(best.node.shortName)}</span>
                </div>
                <div class="commodity-meta__item">
                  <span class="commodity-meta__key">Jam Jual Optimal</span>
                  <span class="commodity-meta__val">${escapeHtml(item.best_time)}</span>
                </div>
              </div>
            </div>

            <div>
              <p class="commodity-card__note">${formatRichText(item.note)}</p>
              <div class="commodity-card__actions" style="margin-top:12px;">
                <button type="button" class="card-btn" data-action="detail-commodity" data-id="${escapeHtml(item.id)}">
                  <span>Cek 4 Pasar</span>
                  ${svgIcon("arrow-right", "ico--sm")}
                </button>
                <button type="button" class="card-btn card-btn--primary" data-action="calc-commodity" data-id="${escapeHtml(item.id)}">
                  ${svgIcon("calc", "ico--sm")}
                  <span>Hitung Panen</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    tbody.innerHTML = items
      .map((item) => {
        const diff = item.price - item.prevPrice;
        const trendType = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
        const trendIcon =
          diff > 0
            ? svgIcon("trend-up", "ico--sm")
            : diff < 0
            ? svgIcon("trend-down", "ico--sm")
            : svgIcon("trend-flat", "ico--sm");
        const trendLabel =
          diff > 0 ? `+${formatRupiah(diff)}` : diff < 0 ? `-${formatRupiah(Math.abs(diff))}` : "Stabil";
        const best = getBestMarketForCommodity(item);
        return `
          <tr>
            <td><strong>${escapeHtml(item.name)}</strong></td>
            <td>${escapeHtml(item.category)}</td>
            <td style="font-family:var(--font-num);font-weight:700;">${formatRupiah(best.price)} / ${escapeHtml(item.unit)}</td>
            <td><span class="trend-badge trend-badge--${trendType}">${trendIcon} <span>${trendLabel}</span></span></td>
            <td>${formatRupiah(item.govRefPrice)}</td>
            <td><strong>${escapeHtml(best.node.shortName)}</strong></td>
            <td>${escapeHtml(item.best_time)}</td>
            <td><button type="button" class="card-btn" data-action="detail-commodity" data-id="${escapeHtml(item.id)}"><span>4 Pasar</span> ${svgIcon("arrow-right", "ico--sm")}</button></td>
          </tr>
        `;
      })
      .join("");

    if (animateCards) {
      refreshScrollAnimations("#commodityGrid .gsap-card");
    }
  }

  /* ---------- Morning Recommendation & 4-Market Matrix (FR-3) ---------- */

  function renderRecommendationControls() {
    const select = document.getElementById("recoCommoditySelect");
    const pillsWrap = document.getElementById("recoQuickPills");
    if (!select || !pillsWrap) return;
    select.innerHTML = state.commodities
      .map(
        (c) =>
          `<option value="${escapeHtml(c.id)}" ${c.id === state.recoCommodityId ? "selected" : ""}>${escapeHtml(c.name)} (${formatRupiah(c.price)}/${escapeHtml(c.unit)})</option>`
      )
      .join("");

    pillsWrap.innerHTML = state.commodities
      .map((item) => {
        const active = state.recoCommodityId === item.id ? "is-active" : "";
        return `<button type="button" class="pill-btn ${active}" data-reco-id="${escapeHtml(item.id)}">${escapeHtml(shortCommodityPillName(item.name))}</button>`;
      })
      .join("");

    syncCustomSelect(select);
  }

  function renderRecommendationSection(animateCards = false) {
    const banner = document.getElementById("recoSummaryBanner");
    const grid = document.getElementById("recoComparisonGrid");
    if (!banner || !grid) return;
    const item = state.commodities.find((c) => c.id === state.recoCommodityId) || state.commodities[0];
    const nodes = window.PASARTANI_DATA.marketNodes;

    const evaluated = nodes
      .map((node) => {
        const gross = item.pricesByMarket[node.id] || item.price;
        const transport = item.unit === "butir" || item.unit === "sisir" ? Math.round(node.transportCostPerKg * 0.8) : node.transportCostPerKg;
        const net = gross - transport;
        return { node, gross, transport, net };
      })
      .sort((a, b) => b.net - a.net);

    const winner = evaluated[0];
    const lowest = evaluated[evaluated.length - 1];
    const gainPer100 = (winner.net - lowest.net) * 100;

    banner.innerHTML = `
      <div>
        <span class="reco-banner__tag">${svgIcon("spark", "ico--sm")} <span>REKOMENDASI TERBAIK PAGI INI • ${escapeHtml(item.category)}</span></span>
        <h3 class="reco-banner__title">Pasarkan ${escapeHtml(item.name)} ke ${escapeHtml(winner.node.fullName)}</h3>
        <p class="reco-banner__desc">
          Datang pada pukul <strong>${escapeHtml(item.best_time)}</strong> saat ${escapeHtml(winner.node.buyerType.toLowerCase())} mulai menimbang. ${formatRichText(item.note)}
        </p>
      </div>
      <div class="reco-highlights">
        <div class="reco-metric">
          <div class="reco-metric__label">Harga Bersih Tertinggi</div>
          <div class="reco-metric__val"><span data-count="${winner.net}" data-prefix="Rp ">${formatRupiah(winner.net)}</span> / ${escapeHtml(item.unit)}</div>
        </div>
        <div class="reco-metric">
          <div class="reco-metric__label">Selisih Untung / 100 ${escapeHtml(item.unit)}</div>
          <div class="reco-metric__val" style="color:var(--up-text);"><span data-count="${gainPer100}" data-prefix="+Rp ">+${formatRupiah(gainPer100)}</span></div>
        </div>
      </div>
    `;
    if (animateCards) triggerSwapAnimation(banner);

    grid.innerHTML = evaluated
      .map((entry, idx) => {
        const isBest = idx === 0;
        return `
          <article class="reco-card cut-card ${isBest ? "reco-card--best" : ""} gsap-card">
            <div>
              ${
                isBest
                  ? `<span class="best-ribbon">${svgIcon("spark", "ico--sm")} <span>Paling Untung Hari Ini</span></span>`
                  : `<span class="category-tag">Urutan #${idx + 1}</span>`
              }
              <h4 style="margin:10px 0 4px;font-family:var(--font-display);font-size:1.12rem;font-weight:700;">${escapeHtml(entry.node.shortName)}</h4>
              <p style="margin:0;font-size:0.82rem;color:var(--ink-secondary);">${escapeHtml(entry.node.buyerType)}</p>
            </div>

            <div style="background:var(--cream);padding:12px 14px;border-radius:0 18px 0 18px;">
              <div style="font-family:var(--font-ui);font-size:0.71rem;font-weight:700;letter-spacing:0.04em;color:var(--ink-muted);text-transform:uppercase;">Harga Bersih (Potong Angkut)</div>
              <div style="font-family:var(--font-num);font-variant-numeric:tabular-nums;font-size:1.45rem;font-weight:700;"><span data-count="${entry.net}" data-prefix="Rp ">${formatRupiah(entry.net)}</span> <span style="font-size:0.84rem;font-weight:600;color:var(--ink-secondary);">/${escapeHtml(item.unit)}</span></div>
              <div style="font-size:0.78rem;color:var(--ink-secondary);margin-top:3px;">Harga Beli ${formatRupiah(entry.gross)} • Angkut -${formatRupiah(entry.transport)}</div>
            </div>

            <div style="font-size:0.84rem;">
              <div style="display:flex;align-items:center;gap:6px;">${svgIcon("clock", "ico--sm")} <span><strong>Jam Ramai:</strong> ${escapeHtml(entry.node.peakHours)}</span></div>
              <div style="margin-top:10px;">
                <button type="button" class="card-btn ${isBest ? "card-btn--primary" : ""}" style="width:100%;" data-action="open-node-location" data-node-id="${escapeHtml(entry.node.id)}" data-commodity-id="${escapeHtml(item.id)}">
                  <span>Detail Lokasi &amp; Patokan</span>
                  ${svgIcon("arrow-right", "ico--sm")}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    if (animateCards) {
      refreshScrollAnimations("#recoComparisonGrid .gsap-card");
    }
  }

  /* ---------- Interactive (01)-(04) Quality Steps (Smooth CSS-Grid Accordion) ---------- */

  function renderQualitySteps() {
    const guides = window.PASARTANI_DATA.qualityGuides;
    const box = document.getElementById("qualityStepsList");
    if (!box) return;

    const existingItems = box.querySelectorAll(".step-item");
    if (existingItems.length === guides.length) {
      existingItems.forEach((itemEl, idx) => {
        const isOpen = idx === state.activeStepIndex;
        itemEl.classList.toggle("is-open", isOpen);
        const btn = itemEl.querySelector(".step-trigger");
        if (btn) btn.setAttribute("aria-expanded", String(isOpen));
      });
      return;
    }

    box.innerHTML = guides
      .map((g, idx) => {
        const isOpen = idx === state.activeStepIndex;
        return `
          <div class="step-item ${isOpen ? "is-open" : ""}">
            <button type="button" class="step-trigger" data-step-idx="${idx}" aria-expanded="${isOpen}">
              <span class="step-num">${escapeHtml(g.step)}</span>
              <span class="step-heading">${escapeHtml(g.title)}</span>
              <span class="step-toggle-circle" aria-hidden="true">${svgIcon("plus", "ico--sm")}</span>
            </button>
            <div class="step-collapse">
              <div class="step-collapse__inner">
                <p class="step-body">${escapeHtml(g.summary)}</p>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* ---------- 14-Day Javanese Calendar & Pasar Tumpah (FR-2) ---------- */

  function get14DaysCalendar() {
    const days = [];
    const base = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      const info = getJavaneseDateInfo(d);
      const openCount = state.markets.filter((m) => m.pasaran.includes(info.pasaran)).length;
      days.push({ ...info, offset: i, openCount });
    }
    return days;
  }

  function renderCalendarAndPasaranPills() {
    const strip = document.getElementById("calendar14Strip");
    const pillsWrap = document.getElementById("pasaranFilterPills");
    if (!strip || !pillsWrap) return;
    const days = get14DaysCalendar();
    const todayPasaran = days[0].pasaran;

    strip.innerHTML = days
      .map((d) => {
        const isSelected = state.selectedCalendarDateISO === d.iso;
        const labelTop = d.offset === 0 ? `HARI INI • ${d.shortDate}` : d.offset === 1 ? `BESOK • ${d.shortDate}` : `${d.hari}, ${d.shortDate}`;
        return `
          <button type="button" class="day-card ${isSelected ? "is-active" : ""}" data-iso="${escapeHtml(d.iso)}" data-pasaran="${escapeHtml(d.pasaran)}" data-weton="${escapeHtml(d.weton)} (${escapeHtml(d.shortDate)})">
            <span class="day-card__top">${escapeHtml(labelTop)}</span>
            <span class="day-card__pasaran">${escapeHtml(d.pasaran)}</span>
            <span class="day-card__count">${d.openCount} Pasar Buka</span>
          </button>
        `;
      })
      .join("");

    const filterOptions = [
      { key: "Semua", label: `Semua Pasar (${state.markets.length})` },
      { key: "HariIni", label: `Buka Hari Ini (${todayPasaran})` },
      ...PASARAN_JAWA.map((p) => ({
        key: p,
        label: `Pasaran ${p}`
      }))
    ];

    pillsWrap.innerHTML = filterOptions
      .map((opt) => {
        const active = state.selectedPasaranFilter === opt.key ? "is-active" : "";
        return `<button type="button" class="pill-btn ${active}" data-pasaran-filter="${escapeHtml(opt.key)}">${escapeHtml(opt.label)}</button>`;
      })
      .join("");
  }

  function renderMarkets(animateCards = false) {
    const grid = document.getElementById("marketCardsGrid");
    if (!grid) return;
    const todayInfo = getJavaneseDateInfo(new Date());
    const activePasaran =
      state.selectedPasaranFilter === "HariIni"
        ? todayInfo.pasaran
        : PASARAN_JAWA.includes(state.selectedPasaranFilter)
        ? state.selectedPasaranFilter
        : null;

    const q = state.marketSearchQuery.trim().toLowerCase();

    const filtered = state.markets.filter((m) => {
      const matchPasaran = !activePasaran || m.pasaran.includes(activePasaran);
      const matchText =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.location_detail.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.schedule_days.toLowerCase().includes(q) ||
        m.topCommodities.some((c) => c.toLowerCase().includes(q));
      return matchPasaran && matchText;
    });

    const summaryEl = document.getElementById("selectedDateSummary");
    if (summaryEl) {
      summaryEl.textContent = activePasaran
        ? `Menampilkan ${filtered.length} pasar aktif pada pasaran ${activePasaran}`
        : `Menampilkan ${filtered.length} titik pasar sekitar Ngadirojo Lorok`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="market-card cut-card" style="grid-column: 1 / -1; text-align:center;">
          <h3 style="margin:0 0 6px;">Tidak ada pasar tumpah yang cocok</h3>
          <p style="margin:0;color:var(--ink-secondary);">Gunakan kata kunci desa lain atau pilih filter "Semua Pasar".</p>
        </div>
      `;
      return;
    }

    const checkPasaran = activePasaran || todayInfo.pasaran;

    grid.innerHTML = filtered
      .map((m) => {
        const isOpenOnTarget = m.pasaran.includes(checkPasaran);
        const isPeakOnTarget = m.peakPasaran.includes(checkPasaran);
        const statusIcon = isPeakOnTarget
          ? svgIcon("spark", "ico--sm")
          : isOpenOnTarget
          ? svgIcon("check", "ico--sm")
          : svgIcon("clock", "ico--sm");
        const statusText = isPeakOnTarget
          ? `Pasaran Puncak (${checkPasaran})`
          : isOpenOnTarget
          ? `Aktif Buka (${checkPasaran})`
          : `Buka: ${m.pasaran.join(", ")}`;

        return `
          <article class="market-card cut-card ${isOpenOnTarget ? "market-card--open" : ""} gsap-card">
            <div>
              <div class="market-card__head">
                <span class="category-tag">${escapeHtml(m.schedule_days)}</span>
                <span class="market-status-pill ${isOpenOnTarget ? "market-status-pill--open" : "market-status-pill--Wait"}">${statusIcon} <span>${escapeHtml(statusText)}</span></span>
              </div>
              <h3 class="market-card__title">${escapeHtml(m.name)}</h3>
              <p style="margin:4px 0 0;font-size:0.9rem;color:var(--ink-secondary);">${escapeHtml(m.description)}</p>
            </div>

            <div class="market-info-list">
              <div>
                <div class="commodity-meta__key">Jam Ramai Transaksi</div>
                <div class="commodity-meta__val">${escapeHtml(m.hours)}</div>
              </div>
              <div>
                <div class="commodity-meta__key">Jarak dari Terminal</div>
                <div class="commodity-meta__val">${escapeHtml(m.distanceFromTerminal)}</div>
              </div>
              <div>
                <div class="commodity-meta__key">Akses Kendaraan</div>
                <div class="commodity-meta__val">${escapeHtml(m.vehicleAccess)}</div>
              </div>
              <div>
                <div class="commodity-meta__key">Fasilitas Timbang</div>
                <div class="commodity-meta__val">${escapeHtml(m.weighingFacility)}</div>
              </div>
            </div>

            <div>
              <div class="micro-section-label">Komoditas Utama Dicari Pembeli</div>
              <div class="chip-row" style="margin-bottom:14px;">
                ${m.topCommodities.map((c) => `<span class="mini-chip">${escapeHtml(c)}</span>`).join("")}
              </div>
              <button type="button" class="btn-split" data-action="detail-market" data-market-id="${escapeHtml(m.id)}">
                <span class="btn-split__text">Detail Lokasi &amp; Patokan</span>
                <span class="btn-split__icon">${conveyorIcon("arrow-right")}</span>
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    if (animateCards) {
      refreshScrollAnimations("#marketCardsGrid .gsap-card");
    }
  }

  /* ---------- Harvest Revenue Calculator ---------- */

  function initCalculatorOptions() {
    const sel = document.getElementById("calcCommodity");
    if (!sel) return;
    const urlParams = new URLSearchParams(window.location.search);
    const requestedId = urlParams.get("komoditas");
    const initialId =
      requestedId && state.commodities.some((c) => c.id === requestedId) ? requestedId : sel.value || "padi-gkp";
    sel.innerHTML = state.commodities
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (${formatRupiah(c.price)}/${escapeHtml(c.unit)})</option>`)
      .join("");
    sel.value = initialId;
    syncCustomSelect(sel);
  }

  function updateCalculator() {
    const selEl = document.getElementById("calcCommodity");
    if (!selEl) return;
    const id = selEl.value;
    const qty = Math.max(1, Number(document.getElementById("calcQty").value) || 1);
    const gradeFactor = Number(document.getElementById("calcGrade").value) || 1;
    const extraTransport = Math.max(0, Number(document.getElementById("calcExtraTransport").value) || 0);

    const item = state.commodities.find((c) => c.id === id) || state.commodities[0];
    document.getElementById("calcUnitLabel").textContent = item.unit;

    document.querySelectorAll(".preset-btn[data-qty]").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-qty")) === qty);
    });

    const nodes = window.PASARTANI_DATA.marketNodes;
    const results = nodes
      .map((node) => {
        const unitPrice = Math.round((item.pricesByMarket[node.id] || item.price) * gradeFactor);
        const grossTotal = unitPrice * qty;
        const perUnitHandling = Math.round(node.transportCostPerKg * 0.4) * qty;
        const netTotal = Math.max(0, grossTotal - extraTransport - perUnitHandling);
        return { node, unitPrice, grossTotal, netTotal };
      })
      .sort((a, b) => b.netTotal - a.netTotal);

    const best = results[0];
    const worst = results[results.length - 1];
    const diff = best.netTotal - worst.netTotal;

    document.getElementById("calcWinnerLabel").textContent = `Hasil Tertinggi di ${best.node.fullName}`;
    animateCurrency(document.getElementById("calcNetBest"), best.netTotal);
    document.getElementById("calcDiffNote").textContent =
      diff > 0
        ? `Lebih untung +${formatRupiah(diff)} dibanding dijual ke ${worst.node.shortName}`
        : "Pendapatan bersih setara antar titik pasar";

    document.getElementById("calcMarketBreakdown").innerHTML = results
      .map((r, idx) => {
        return `
          <div class="calc-market-row ${idx === 0 ? "calc-market-row--winner" : ""}">
            <div>
              <div style="display:flex;align-items:center;gap:6px;">
                ${idx === 0 ? `<span style="color:var(--persimmon);display:inline-flex;">${svgIcon("spark", "ico--sm")}</span>` : ""}
                <span>${escapeHtml(r.node.shortName)}</span>
              </div>
              <div style="font-size:0.78rem;color:var(--ink-secondary);font-weight:500;">Harga Mutu: ${formatRupiah(r.unitPrice)}/${escapeHtml(item.unit)} x ${qty.toLocaleString("id-ID")}</div>
            </div>
            <div style="font-family:var(--font-num);font-size:1.05rem;font-weight:700;">${formatRupiah(r.netTotal)}</div>
          </div>
        `;
      })
      .join("");

    updateCalculator._latestSummary = `Hitungan Panen PasarTani Lorok:\n- Komoditas: ${item.name}\n- Jumlah: ${qty.toLocaleString("id-ID")} ${item.unit}\n- Lokasi Jual Terbaik: ${best.node.fullName}\n- Estimasi Uang Bersih: ${formatRupiah(best.netTotal)} (Jam jual ${item.best_time})`;
  }

  /* ---------- Official Facilities, Announcements & Trusted References ---------- */

  function renderOfficialDirectory() {
    const facEl = document.getElementById("facilityList");
    const annEl = document.getElementById("announcementList");
    const refEl = document.getElementById("trustedReferencesGrid");
    if (!facEl && !annEl && !refEl) return;
    const facilities = window.PASARTANI_DATA.officialFacilities;
    const announcements = window.PASARTANI_DATA.announcements;
    const refs = window.PASARTANI_DATA.trustedReferences;

    if (facEl) facEl.innerHTML = facilities
      .map(
        (f) => `
        <article class="facility-card cut-card gsap-card">
          <span class="category-tag">${svgIcon("scale", "ico--sm")} <span>${escapeHtml(f.type)}</span></span>
          <h4 style="margin:9px 0 4px;font-family:var(--font-display);font-size:1.08rem;font-weight:700;">${escapeHtml(f.name)}</h4>
          <div style="font-size:0.85rem;color:var(--ink-secondary);margin-bottom:8px;">
            <strong>Lokasi:</strong> ${escapeHtml(f.village)} • <strong>Jam:</strong> ${escapeHtml(f.hours)}
          </div>
          <p style="margin:0;font-size:0.9rem;">${escapeHtml(f.service)}</p>
        </article>
      `
      )
      .join("");

    if (annEl) annEl.innerHTML = announcements
      .map(
        (a) => `
        <article class="announcement-card cut-card-alt gsap-card">
          <div style="margin-bottom:6px;">
            <span class="ann-badge">${escapeHtml(a.badge)}</span>
            <span style="font-size:0.78rem;font-weight:600;color:var(--ink-secondary);">${escapeHtml(a.dateLabel)}</span>
          </div>
          <h4 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.03rem;font-weight:700;">${escapeHtml(a.title)}</h4>
          <p style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${formatRichText(a.body)}</p>
        </article>
      `
      )
      .join("");

    if (refEl) refEl.innerHTML = refs
      .map(
        (r) => `
        <article class="ref-card gsap-card">
          <div>
            <div class="ref-card__inst">${escapeHtml(r.code)} • ${escapeHtml(r.institution)}</div>
            <h4 class="ref-card__title" style="margin:4px 0 6px;">${escapeHtml(r.title)}</h4>
            <p class="ref-card__scope">${formatRichText(r.scope)}</p>
          </div>
          <div>
            <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="ref-card__link">
              <span>Buka Portal Resmi Lembaga</span>
              ${svgIcon("arrow-up-right", "ico--sm")}
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ---------- Modals: 4-Market Detail, Location Detail, & Officer Update Panel ---------- */

  function openModal(eyebrow, title, htmlContent) {
    closeNavDrawer(false);
    const backdrop = document.getElementById("appModalBackdrop");
    if (!backdrop) return;
    clearTimeout(closeModal._timer);
    document.getElementById("appModalEyebrow").textContent = eyebrow;
    document.getElementById("appModalTitle").textContent = title;
    document.getElementById("appModalBody").innerHTML = htmlContent;
    backdrop.classList.remove("is-closing", "is-hidden");
    if (state.lenis) state.lenis.stop();
  }

  function closeModal() {
    const backdrop = document.getElementById("appModalBackdrop");
    if (!backdrop || backdrop.classList.contains("is-hidden")) return;
    backdrop.classList.add("is-closing");
    clearTimeout(closeModal._timer);
    closeModal._timer = setTimeout(() => {
      backdrop.classList.add("is-hidden");
      backdrop.classList.remove("is-closing");
    }, 210);
    if (state.lenis && !state.drawerOpen) state.lenis.start();
  }

  function showCommodityDetailModal(commodityId) {
    const item = state.commodities.find((c) => c.id === commodityId);
    if (!item) return;
    const nodes = window.PASARTANI_DATA.marketNodes;

    const rowsHtml = nodes
      .map((n) => {
        const p = item.pricesByMarket[n.id] || item.price;
        return `
          <div class="calc-market-row" style="background:var(--white);">
            <div>
              <strong>${escapeHtml(n.fullName)}</strong>
              <div style="font-size:0.8rem;color:var(--ink-secondary);">Jam Ramai: ${escapeHtml(n.peakHours)} • ${escapeHtml(n.buyerType)}</div>
            </div>
            <div style="font-family:var(--font-num);font-weight:700;font-size:1.08rem;">${formatRupiah(p)} / ${escapeHtml(item.unit)}</div>
          </div>
        `;
      })
      .join("");

    openModal(
      `PERBANDINGAN 4 PASAR • ${item.category.toUpperCase()}`,
      item.name,
      `
        <p style="margin:0 0 14px;font-size:0.94rem;color:var(--ink-secondary);">
          <strong>Standar Mutu Kecamatan:</strong> ${escapeHtml(item.moistureStd)}<br>
          <strong>Harga Acuan Pemerintah (HPP):</strong> ${formatRupiah(item.govRefPrice)} / ${escapeHtml(item.unit)}
        </p>
        <div class="calc-market-rows">${rowsHtml}</div>
        <div style="background:var(--peach);padding:14px 16px;border-radius:12px;font-size:0.88rem;margin-bottom:16px;">
          <strong>Catatan Lapangan Pagi Ini:</strong> ${escapeHtml(item.note)}
        </div>
        <button type="button" class="btn-split" id="modalJumpToCalc" data-id="${escapeHtml(item.id)}">
          <span class="btn-split__text">Hitung Panen Komoditas Ini</span>
          <span class="btn-split__icon">${conveyorIcon("arrow-right")}</span>
        </button>
      `
    );

    const jumpBtn = document.getElementById("modalJumpToCalc");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        closeModal();
        jumpToCalculatorWithCommodity(item.id);
      });
    }
  }

  function showMarketDetailModal(marketId) {
    const m = state.markets.find((x) => x.id === marketId);
    if (!m) return;
    const mapsQuery = encodeURIComponent(m.mapsQuery || `${m.name} Ngadirojo Pacitan`);
    openModal(
      "PANDUAN LOKASI & JAM BONGKAR PASAR TUMPAH",
      m.name,
      `
        <div class="market-info-list" style="margin-bottom:16px;background:var(--white);border:1px solid var(--line);">
          <div>
            <div class="commodity-meta__key">Hari Pasaran Aktif</div>
            <div class="commodity-meta__val">${escapeHtml(m.schedule_days)}</div>
          </div>
          <div>
            <div class="commodity-meta__key">Jam Operasional Puncak</div>
            <div class="commodity-meta__val">${escapeHtml(m.hours)}</div>
          </div>
          <div>
            <div class="commodity-meta__key">Patokan dari Terminal Lorok</div>
            <div class="commodity-meta__val">${escapeHtml(m.distanceFromTerminal)}</div>
          </div>
          <div>
            <div class="commodity-meta__key">Fasilitas Timbangan</div>
            <div class="commodity-meta__val">${escapeHtml(m.weighingFacility)}</div>
          </div>
        </div>
        <p style="margin:0 0 12px;font-size:0.94rem;"><strong>Detail Titik Lokasi:</strong> ${escapeHtml(m.location_detail)}</p>
        <p style="margin:0 0 18px;font-size:0.92rem;color:var(--ink-secondary);">${escapeHtml(m.description)}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="https://www.google.com/maps/search/?api=1&query=${mapsQuery}" target="_blank" rel="noopener noreferrer" class="btn-split">
            <span class="btn-split__text">Buka Peta Google Maps</span>
            <span class="btn-split__icon">${conveyorIcon("arrow-up-right", true)}</span>
          </a>
          <button type="button" class="btn-soft" id="btnCopyMarketDirection">
            ${svgIcon("copy", "ico--sm")}
            <span>Salin Patokan Lokasi</span>
          </button>
        </div>
      `
    );

    const copyBtn = document.getElementById("btnCopyMarketDirection");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const txt = `${m.name}\nJadwal: ${m.schedule_days} (${m.hours})\nPatokan: ${m.location_detail} (${m.distanceFromTerminal})`;
        navigator.clipboard?.writeText(txt);
        showToast("Patokan lokasi pasar berhasil disalin.");
      });
    }
  }

  function showOfficerUpdateModal() {
    const optionsHtml = state.commodities
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (Saat ini: ${formatRupiah(c.price)}/${escapeHtml(c.unit)})</option>`)
      .join("");

    const first = state.commodities[0];
    openModal(
      "PANEL PENGELOLA LOKAL • POS PASAR & BPP NGADIROJO",
      "Pembaruan Harga Pagi Tingkat Kecamatan",
      `
        <p style="margin:0 0 14px;font-size:0.88rem;color:var(--ink-secondary);">
          Panel ringan bagi petugas pemantau harga Pasar Terminal Ngadirojo Lorok untuk memperbarui harga harian langsung di perangkat ini.
        </p>
        <form id="officerUpdateForm">
          <div class="form-group">
            <label class="form-label" for="offCommodity">Pilih Komoditas</label>
            <select id="offCommodity" class="form-input">${optionsHtml}</select>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="offPriceTerminal">Terminal Ngadirojo (Rp)</label>
              <input type="number" id="offPriceTerminal" class="form-input" value="${first.pricesByMarket["terminal-ngadirojo"]}" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="offPriceLorok">Pasar Induk Lorok (Rp)</label>
              <input type="number" id="offPriceLorok" class="form-input" value="${first.pricesByMarket["pasar-lorok"]}" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="offPriceHadiwarno">Sentra Hadiwarno (Rp)</label>
              <input type="number" id="offPriceHadiwarno" class="form-input" value="${first.pricesByMarket["sentra-hadiwarno"]}" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="offPriceWiyoro">KUD Tani Wiyoro (Rp)</label>
              <input type="number" id="offPriceWiyoro" class="form-input" value="${first.pricesByMarket["kud-wiyoro"]}" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="offNote">Catatan Kondisi Pasar Subuh</label>
            <input type="text" id="offNote" class="form-input" value="${escapeHtml(first.note)}">
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="submit" class="btn-split">
              <span class="btn-split__text">Simpan Harga Terbaru</span>
              <span class="btn-split__icon">${svgIcon("check")}</span>
            </button>
            <button type="button" class="btn-soft" id="btnResetOfficerData">
              ${svgIcon("refresh", "ico--sm")}
              <span>Kembalikan Data Awal</span>
            </button>
          </div>
        </form>
      `
    );

    const sel = document.getElementById("offCommodity");
    enhanceSelect(sel);
    sel.addEventListener("change", () => {
      const c = state.commodities.find((x) => x.id === sel.value);
      if (!c) return;
      document.getElementById("offPriceTerminal").value = c.pricesByMarket["terminal-ngadirojo"];
      document.getElementById("offPriceLorok").value = c.pricesByMarket["pasar-lorok"];
      document.getElementById("offPriceHadiwarno").value = c.pricesByMarket["sentra-hadiwarno"];
      document.getElementById("offPriceWiyoro").value = c.pricesByMarket["kud-wiyoro"];
      document.getElementById("offNote").value = c.note;
    });

    document.getElementById("officerUpdateForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = sel.value;
      const current = state.commodities.find((x) => x.id === id);
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      saved[id] = {
        prevPrice: current.price,
        pricesByMarket: {
          "terminal-ngadirojo": Number(document.getElementById("offPriceTerminal").value) || current.price,
          "pasar-lorok": Number(document.getElementById("offPriceLorok").value) || current.price,
          "sentra-hadiwarno": Number(document.getElementById("offPriceHadiwarno").value) || current.price,
          "kud-wiyoro": Number(document.getElementById("offPriceWiyoro").value) || current.price
        },
        note: document.getElementById("offNote").value.trim() || current.note
      };
      const now = new Date();
      const info = getJavaneseDateInfo(now);
      const syncText = `${info.weton}, ${info.shortDate} • ${formatTimeWIB(now)}`;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      localStorage.setItem(SYNC_TIME_KEY, syncText);

      hydrateData();
      renderAllDynamicViews();
      closeModal();
      showToast(`Harga ${current.name} berhasil diperbarui (${formatTimeWIB(now)}).`);
    });

    document.getElementById("btnResetOfficerData").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(SYNC_TIME_KEY);
      hydrateData();
      renderAllDynamicViews();
      closeModal();
      showToast("Data harga dikembalikan ke data acuan resmi kecamatan.");
    });
  }

  /* ---------- Automatic Live Feed Engine (/api/live-data -> /live-snapshot.json -> Open-Meteo) ---------- */

  function applyLiveWeatherPayload(w) {
    if (!w || !w.daily || !Array.isArray(w.daily.time)) return false;
    const days5 = w.daily.time.map((isoStr, idx) => {
      const [yy, mm, dd] = isoStr.split("-").map(Number);
      const dt = new Date(yy, mm - 1, dd);
      const info = getJavaneseDateInfo(dt);
      const rainProb = Math.round(w.daily.precipitation_probability_max?.[idx] ?? 60);
      const wCode = w.daily.weather_code?.[idx] ?? 2;
      return {
        label: idx === 0 ? `Hari Ini (${info.pasaran})` : `${info.hari} ${info.pasaran}, ${info.shortDate}`,
        tempMin: Math.round(w.daily.temperature_2m_min?.[idx] ?? 23),
        tempMax: Math.round(w.daily.temperature_2m_max?.[idx] ?? 30),
        rainProb,
        code: wCode,
        summary: describeWeatherCode(wCode),
        farmAction: getFarmActionForRainProb(rainProb)
      };
    });

    state.weatherLive = {
      currentTemp: w.currentTemp,
      currentCode: w.weatherCode,
      humidity: w.humidity,
      windKmh: w.windKmh,
      conditionText: describeWeatherCode(w.weatherCode),
      todayMin: w.todayMin,
      todayMax: w.todayMax,
      todayRainProb: w.rainProb,
      days5
    };
    return true;
  }

  async function fetchAutoLiveUpdates(opts = {}) {
    const force = Boolean(opts.force);
    let payload = null;

    // 1. Try Cloudflare Pages Serverless Live Endpoint (/api/live-data)
    try {
      const endpoint = force ? `./api/live-data?force=1&_=${Date.now()}` : "./api/live-data";
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 5500);
      const res = await fetch(endpoint, {
        headers: { Accept: "application/json" },
        cache: force ? "no-store" : "default",
        signal: controller.signal
      });
      clearTimeout(t);
      if (res.ok && (res.headers.get("content-type") || "").includes("application/json")) {
        payload = await res.json();
      }
    } catch (_e) {
      // Fallback to static snapshot when running on plain local static server
    }

    // 2. Fallback to GitHub Actions scheduled /live-snapshot.json
    if (!payload) {
      try {
        const resSnap = await fetch(`./live-snapshot.json?_=${Date.now()}`, { cache: "no-store" });
        if (resSnap.ok && (resSnap.headers.get("content-type") || "").includes("application/json")) {
          payload = await resSnap.json();
        }
      } catch (_e2) {
        // Offline mode: retain cached snapshot
      }
    }

    if (payload && payload.ok) {
      localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(payload));
      if (payload.syncLabel) {
        state.lastSyncLabel = payload.syncLabel;
        localStorage.setItem(SYNC_TIME_KEY, payload.syncLabel);
      }
      state.lastSyncEpoch = Date.now();
      hydrateData();

      if (payload.weather) {
        applyLiveWeatherPayload(payload.weather);
      } else {
        fetchLiveNgadirojoWeather();
      }

      if (opts.skipRender) {
        return true;
      }

      renderHeroAndLiveHeader();
      renderLiveTicker();
      renderCommodities(false);
      renderRecommendationControls();
      renderRecommendationSection(false);
      renderWeatherSection(false);
      renderCalendarAndPasaranPills();
      renderMarkets(false);
      initCalculatorOptions();
      updateCalculator();
      scheduleScrollEffectsScan();
      return true;
    }

    if (!opts.skipRender) {
      await fetchLiveNgadirojoWeather();
    }
    return false;
  }

  function startAutoUpdateScheduler(skipInitialFetch = false) {
    if (!skipInitialFetch) {
      fetchAutoLiveUpdates({ force: false });
    }

    setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchAutoLiveUpdates({ force: false });
      }
    }, AUTO_POLL_INTERVAL_MS);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && Date.now() - state.lastSyncEpoch > 5 * 60 * 1000) {
        fetchAutoLiveUpdates({ force: false });
      }
    });
  }

  /* ---------- Skeleton Shimmer & Page-Open Loading Controller ---------- */

  function buildSkeletonCardHtml(variant = "card") {
    if (variant === "kpi") {
      return `<div class="skel-card skel-card--kpi" aria-hidden="true">
        <div class="skel-row"><span class="skel-bone" style="width:58%;height:12px;"></span><span class="skel-bone" style="width:30px;height:30px;border-radius:0 10px 0 10px;"></span></div>
        <span class="skel-bone" style="width:74%;height:28px;"></span>
        <span class="skel-bone" style="width:84%;height:13px;"></span>
      </div>`;
    }
    if (variant === "pulse") {
      return `<div class="skel-card skel-card--pulse" aria-hidden="true">
        <span class="skel-bone" style="width:48%;height:22px;"></span>
        <span class="skel-bone" style="width:82%;height:34px;"></span>
        <span class="skel-bone" style="width:92%;height:16px;"></span>
        <span class="skel-bone" style="width:100%;height:46px;border-radius:11px;"></span>
      </div>`;
    }
    return `<div class="skel-card" aria-hidden="true">
      <div class="skel-row"><span class="skel-bone skel-bone--pill" style="width:74px;height:24px;"></span><span class="skel-bone skel-bone--pill" style="width:106px;height:24px;"></span></div>
      <div><span class="skel-bone" style="width:78%;height:22px;margin-bottom:8px;"></span><span class="skel-bone" style="width:56%;height:14px;"></span></div>
      <span class="skel-bone skel-bone--leaf" style="width:100%;height:68px;"></span>
      <div class="skel-actions"><span class="skel-bone" style="width:100%;height:44px;border-radius:11px;"></span><span class="skel-bone" style="width:100%;height:44px;border-radius:11px;"></span></div>
    </div>`;
  }

  function showRefreshSkeletons() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const bar = document.getElementById("pageLoadBar");
    if (bar) {
      bar.classList.remove("is-done", "is-progress");
      bar.classList.add("is-mid");
      requestAnimationFrame(() => {
        bar.classList.add("is-progress");
      });
    }
    const targets = [
      ["commodityGrid", "card", 6],
      ["homeTopCommoditiesGrid", "card", 6],
      ["dashKpiGrid", "kpi", 4],
      ["homeWeatherQuick", "pulse", 1],
      ["homeMarketsQuick", "pulse", 1],
      ["recoComparisonGrid", "card", 4],
      ["villageDirectoryGrid", "card", 6],
      ["marketCardsGrid", "card", 4],
      ["forecast5Grid", "kpi", 5],
      ["calcMarketBreakdown", "kpi", 4]
    ];
    targets.forEach(([id, variant, count]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = buildSkeletonCardHtml(variant).repeat(count);
    });
  }

  async function dissolveOutSkeletons() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const skels = document.querySelectorAll(".skel-card");
    if (!skels.length) return;
    skels.forEach((el) => el.classList.add("is-dissolving"));
    await new Promise((r) => setTimeout(r, 175));
  }

  function finishPageLoadBar() {
    const bar = document.getElementById("pageLoadBar");
    if (!bar) return;
    bar.classList.remove("is-mid", "is-progress");
    bar.classList.add("is-done");
  }

  const prefetchedPages = new Set();
  function prefetchInternalPage(href) {
    if (!href || prefetchedPages.has(href)) return;
    try {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      prefetchedPages.add(href);
      prefetchedPages.add(url.href);
      const linkEl = document.createElement("link");
      linkEl.rel = "prefetch";
      linkEl.href = url.href;
      linkEl.as = "document";
      document.head.appendChild(linkEl);
    } catch (_e) {
      // Ignore invalid URLs
    }
  }

  function initPageLinkTransitions() {
    window.addEventListener("pageshow", () => {
      document.body.classList.remove("is-page-leaving");
    });

    // Instant hover & touchstart prefetching so next page HTML is warm in cache before click completes
    const onWarmLink = (e) => {
      const link = e.target.closest && e.target.closest("a[href]");
      if (!link || link.target === "_blank") return;
      const rawHref = link.getAttribute("href") || "";
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("http") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }
      prefetchInternalPage(link.href);
    };
    document.addEventListener("pointerover", onWarmLink, { passive: true });
    document.addEventListener("touchstart", onWarmLink, { passive: true });

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const supportsNativeViewTransition = "onpagereveal" in window;

    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const rawHref = link.getAttribute("href") || "";
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("http") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }
      const destUrl = new URL(link.href, window.location.href);
      if (destUrl.origin !== window.location.origin || destUrl.pathname === window.location.pathname) return;

      const bar = document.getElementById("pageLoadBar");
      if (bar) {
        bar.classList.remove("is-done");
        bar.classList.add("is-mid");
      }

      // Browsers with native Cross-Document View Transitions glide immediately with zero artificial delay
      if (supportsNativeViewTransition) {
        if (state.drawerOpen) closeNavDrawer(false);
        return;
      }

      e.preventDefault();
      if (state.drawerOpen) closeNavDrawer(false);
      document.body.classList.add("is-page-leaving");
      setTimeout(() => {
        window.location.href = destUrl.href;
      }, 115);
    });
  }

  /* ---------- Refresh & Share Bulletin Helpers ---------- */

  async function triggerLiveRefresh() {
    const label = document.getElementById("refreshBtnLabel");
    const refreshBtns = document.querySelectorAll(".btn-split--refresh");
    refreshBtns.forEach((b) => b.classList.add("is-spinning"));
    if (label) label.textContent = "Menyinkronkan...";

    showRefreshSkeletons();
    const minSkelWait = new Promise((r) => setTimeout(r, 340));
    const [synced] = await Promise.all([fetchAutoLiveUpdates({ force: true, skipRender: true }), minSkelWait]);

    const now = new Date();
    if (!synced) {
      const info = getJavaneseDateInfo(now);
      state.lastSyncLabel = `${info.weton}, ${info.shortDate} • ${formatTimeWIB(now)}`;
      localStorage.setItem(SYNC_TIME_KEY, state.lastSyncLabel);
    }
    await dissolveOutSkeletons();
    renderAllDynamicViews(true);
    finishPageLoadBar();

    refreshBtns.forEach((b) => b.classList.remove("is-spinning"));
    if (label) label.textContent = "Segarkan Data";
    showToast(`Data harga Bapanas Jatim & cuaca Ngadirojo tersinkron (${formatTimeWIB(now)}).`);
  }

  function copyDailySummaryBulletin() {
    const today = getJavaneseDateInfo(new Date());
    const keyIds = ["padi-gkp", "padi-gkg", "cengkeh-kering", "kakao-kering", "kelapa-butir", "kopra-putih", "jagung-pipil"];
    const lines = keyIds.map((id) => {
      const c = state.commodities.find((x) => x.id === id);
      return `- ${c.name}: ${formatRupiah(c.price)}/${c.unit} (${c.market_location})`;
    });
    const openMarkets = state.markets
      .filter((m) => m.pasaran.includes(today.pasaran))
      .map((m) => m.name)
      .slice(0, 4)
      .join(", ");

    const currentVillage = state.villages.find((v) => v.id === state.selectedVillageId) || state.villages[0];

    const bulletin = [
      `INFO RESMI HARGA TANI & 18 DESA KEC. NGADIROJO LOROK`,
      `Hari/Pasaran: ${today.weton}, ${today.tanggalLabel}`,
      ``,
      ...lines,
      ``,
      `Pasar Tumpah Buka (${today.pasaran}): ${openMarkets}.`,
      `Sorotan Desa ${currentVillage.name}: Panen utama ${currentVillage.recommendedHarvest.slice(0, 2).join(" & ")}.`,
      `Jam jual terbaik Terminal Ngadirojo: 04.15 - 06.30 WIB.`
    ].join("\n");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(bulletin).then(() => {
        showToast("Ringkasan harga pagi & desa berhasil disalin.");
      });
    } else {
      showToast("Ringkasan harga siap dibagikan.");
    }
  }

  function jumpToCalculatorWithCommodity(commodityId) {
    const calcSel = document.getElementById("calcCommodity");
    if (calcSel) {
      calcSel.value = commodityId;
      syncCustomSelect(calcSel);
      updateCalculator();
      smoothScrollTo("#kalkulator");
    } else {
      window.location.href = `./kalkulator.html?komoditas=${encodeURIComponent(commodityId)}#kalkulator`;
    }
  }

  function smoothScrollToTop() {
    if (state.drawerOpen) closeNavDrawer(false);
    if (state.lenis) {
      state.lenis.scrollTo(0, { duration: 0.95 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function smoothScrollTo(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (state.drawerOpen) closeNavDrawer(false);
    if (state.lenis) {
      state.lenis.scrollTo(target, { offset: -78, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  /* ---------- Interactive Card Pointer Sunlight Glow & Header Scroll Elevation (rAF-Batched) ---------- */

  function initCardHoverGlow() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const cardSelector = ".feature-tile, .commodity-card, .reco-card, .market-card, .village-card, .forecast-day-card, .facility-card, .ref-card";
    let pendingCard = null;
    let pendingX = 0;
    let pendingY = 0;
    let glowRaf = 0;

    document.addEventListener(
      "pointermove",
      (e) => {
        const card = e.target.closest(cardSelector);
        if (!card) return;
        pendingCard = card;
        pendingX = e.clientX;
        pendingY = e.clientY;
        if (!glowRaf) {
          glowRaf = requestAnimationFrame(() => {
            glowRaf = 0;
            if (!pendingCard || !pendingCard.isConnected) return;
            const rect = pendingCard.getBoundingClientRect();
            pendingCard.style.setProperty("--mx", `${(pendingX - rect.left).toFixed(0)}px`);
            pendingCard.style.setProperty("--my", `${(pendingY - rect.top).toFixed(0)}px`);
          });
        }
      },
      { passive: true }
    );
  }

  function initHeaderScrollState() {
    const header = document.getElementById("navbar");
    const progressBar = document.getElementById("scrollProgressBar");
    if (!header) return;

    let maxScroll = 1;
    let scrollRaf = 0;
    let wasScrolled = false;

    const measureMaxScroll = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const flushScrollState = () => {
      scrollRaf = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      const isScrolled = y > 18;
      if (isScrolled !== wasScrolled) {
        wasScrolled = isScrolled;
        header.classList.toggle("is-scrolled", isScrolled);
      }
      if (progressBar) {
        const ratio = Math.min(1, Math.max(0, y / maxScroll));
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(flushScrollState);
      }
    };

    measureMaxScroll();
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        measureMaxScroll();
        onScroll();
      });
      ro.observe(document.documentElement);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      measureMaxScroll();
      onScroll();
    }, { passive: true });
    flushScrollState();
  }

  /* ---------- Animation Engine: Lenis Smooth Scroll + Liquid GSAP Staggered Reveal ---------- */

  let cardRevealObserver = null;
  let revealBatchQueue = [];
  let revealBatchTimer = null;

  function lockGsapCards(els) {
    els.forEach((el) => {
      el.classList.remove("is-gsap-prep");
      el.classList.add("is-gsap-animating");
    });
  }

  function unlockGsapCards(els) {
    els.forEach((el) => el.classList.remove("is-gsap-prep", "is-gsap-animating"));
  }

  function flushCardRevealBatch() {
    const batch = revealBatchQueue.splice(0, revealBatchQueue.length);
    revealBatchTimer = null;
    if (!batch.length) return;

    if (window.gsap) {
      const flips = batch.filter((el) => el.classList.contains("flip-3d"));
      const normals = batch.filter((el) => !el.classList.contains("flip-3d"));
      if (normals.length) {
        lockGsapCards(normals);
        window.gsap.to(normals, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.76,
          stagger: 0.052,
          ease: "expo.out",
          force3D: true,
          overwrite: "auto",
          clearProps: "transform,opacity,visibility",
          onComplete: () => unlockGsapCards(normals),
          onInterrupt: () => unlockGsapCards(normals)
        });
      }
      if (flips.length) {
        lockGsapCards(flips);
        window.gsap.to(flips, {
          autoAlpha: 1,
          rotateX: 0,
          y: 0,
          scale: 1,
          duration: 0.88,
          stagger: 0.068,
          ease: "expo.out",
          force3D: true,
          overwrite: "auto",
          clearProps: "transform,opacity,visibility",
          onComplete: () => unlockGsapCards(flips),
          onInterrupt: () => unlockGsapCards(flips)
        });
      }
    } else {
      batch.forEach((el) => {
        el.classList.remove("is-gsap-animating");
        el.style.opacity = "";
        el.style.visibility = "";
        el.style.transform = "";
      });
    }
  }

  function ensureCardRevealObserver() {
    if (cardRevealObserver || !("IntersectionObserver" in window)) return cardRevealObserver;
    cardRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          cardRevealObserver.unobserve(el);
          el.dataset.revealed = "1";
          revealBatchQueue.push(el);
        });
        if (revealBatchQueue.length && !revealBatchTimer) {
          revealBatchTimer = requestAnimationFrame(flushCardRevealBatch);
        }
      },
      {
        rootMargin: "0px 0px -4% 0px",
        threshold: 0.04
      }
    );
    return cardRevealObserver;
  }

  function initAnimations() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    const isCoarseTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      (("ontouchstart" in window || navigator.maxTouchPoints > 0) && !window.matchMedia("(pointer: fine)").matches);

    // Desktop/trackpad gets silky Lenis lerp wheel; mobile touch uses pure native 120Hz hardware compositor (zero background rAF overhead)
    if (window.Lenis && !prefersReduced && !isCoarseTouch) {
      const lenis = new window.Lenis({
        lerp: 0.088,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
        prevent: (node) =>
          Boolean(
            node.closest &&
              node.closest("[data-lenis-prevent], .filter-pills, .pasaran-strip, .table-wrap, .cselect__list")
          )
      });

      state.lenis = lenis;

      if (window.ScrollTrigger) {
        lenis.on("scroll", window.ScrollTrigger.update);
      }

      if (window.gsap) {
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    } else if (window.gsap && window.ScrollTrigger) {
      window.addEventListener("scroll", () => window.ScrollTrigger.update(), { passive: true });
    }

    // Hero Staggered Entrance Choreography
    if (window.gsap && !prefersReduced) {
      const heroTargets = [
        ".hero__kicker",
        ".hero__title",
        ".hero__desc",
        ".hero__cta-row",
        ".hero__trust",
        ".hero__media",
        ".page-hero .breadcrumb",
        ".page-hero__title",
        ".page-hero__sub",
        ".page-hero__actions"
      ]
        .map((s) => document.querySelector(s))
        .filter(Boolean);

      if (heroTargets.length) {
        lockGsapCards(heroTargets);
        window.gsap.fromTo(
          heroTargets,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.82,
            stagger: 0.06,
            ease: "expo.out",
            force3D: true,
            clearProps: "transform,opacity,visibility",
            onComplete: () => unlockGsapCards(heroTargets)
          }
        );
      }

      const heroStats = window.gsap.utils.toArray(".hero-stat");
      if (heroStats.length) {
        lockGsapCards(heroStats);
        window.gsap.fromTo(
          heroStats,
          { autoAlpha: 0, y: 14, scale: 0.986 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.74,
            delay: 0.2,
            stagger: 0.055,
            ease: "expo.out",
            force3D: true,
            clearProps: "transform,opacity,visibility",
            onComplete: () => unlockGsapCards(heroStats)
          }
        );
      }
    }

    refreshScrollAnimations(".gsap-card");

    if (window.gsap && window.ScrollTrigger && !prefersReduced) {
      window.gsap.utils.toArray(".parallax-img").forEach((img) => {
        const container = img.parentElement;
        if (!container) return;
        window.gsap.fromTo(
          img,
          { scale: 1.07, yPercent: -3.5 },
          {
            scale: 1.07,
            yPercent: 3.5,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55
            }
          }
        );
      });
    }
  }

  function refreshScrollAnimations(selector) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(document.querySelectorAll(selector));
    if (!cards.length) return;

    if (prefersReduced || !window.gsap || !("IntersectionObserver" in window)) {
      cards.forEach((el) => {
        el.classList.remove("is-gsap-animating");
        el.style.opacity = "";
        el.style.visibility = "";
        el.style.transform = "";
      });
      return;
    }

    const observer = ensureCardRevealObserver();
    const winH = window.innerHeight || document.documentElement.clientHeight || 800;
    const immediateBatch = [];

    cards.forEach((card) => {
      observer.unobserve(card);
      delete card.dataset.revealed;
      const rect = card.getBoundingClientRect();
      const isFlip = card.classList.contains("flip-3d");
      if (rect.top <= winH * 0.96) {
        card.dataset.revealed = "1";
        immediateBatch.push(card);
      } else {
        card.classList.add("is-gsap-prep");
        window.gsap.set(
          card,
          isFlip
            ? { autoAlpha: 0, rotateX: -36, y: 18, scale: 0.986, transformPerspective: 1100, transformOrigin: "50% 0%" }
            : { autoAlpha: 0, y: 20, scale: 0.988 }
        );
        observer.observe(card);
      }
    });

    if (immediateBatch.length) {
      const flipNow = immediateBatch.filter((el) => el.classList.contains("flip-3d"));
      const normalNow = immediateBatch.filter((el) => !el.classList.contains("flip-3d"));
      if (normalNow.length) {
        lockGsapCards(normalNow);
        window.gsap.fromTo(
          normalNow,
          { autoAlpha: 0, y: 16, scale: 0.988 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.76,
            stagger: 0.048,
            ease: "expo.out",
            force3D: true,
            overwrite: "auto",
            clearProps: "transform,opacity,visibility",
            onComplete: () => unlockGsapCards(normalNow),
            onInterrupt: () => unlockGsapCards(normalNow)
          }
        );
      }
      if (flipNow.length) {
        lockGsapCards(flipNow);
        window.gsap.fromTo(
          flipNow,
          { autoAlpha: 0, rotateX: -36, y: 18, scale: 0.986, transformPerspective: 1100, transformOrigin: "50% 0%" },
          {
            autoAlpha: 1,
            rotateX: 0,
            y: 0,
            scale: 1,
            duration: 0.88,
            stagger: 0.065,
            ease: "expo.out",
            force3D: true,
            overwrite: "auto",
            clearProps: "transform,opacity,visibility",
            onComplete: () => unlockGsapCards(flipNow),
            onInterrupt: () => unlockGsapCards(flipNow)
          }
        );
      }
    }

    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    if (window.AOS) window.AOS.refresh();
    scheduleScrollEffectsScan();
  }

  /* ---------- Event Listeners & Navigation Highlighting ---------- */

  function bindEvents() {
    const on = (id, evt, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(evt, fn);
    };

    // Hamburger & Drawer bindings
    on("btnNavToggle", "click", toggleNavDrawer);
    on("btnCloseDrawer", "click", () => closeNavDrawer(true));
    on("navDrawerBackdrop", "click", () => closeNavDrawer(true));

    on("btnDrawerShare", "click", () => {
      closeNavDrawer(false);
      copyDailySummaryBulletin();
    });
    on("btnDrawerPrint", "click", () => {
      closeNavDrawer(false);
      window.print();
    });
    on("btnDrawerOfficer", "click", () => {
      closeNavDrawer(false);
      showOfficerUpdateModal();
    });

    on("btnBackToTop", "click", smoothScrollToTop);

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".cselect")) {
        closeAllCustomSelects();
      }

      const scrollLink = e.target.closest("[data-scroll-to]");
      if (scrollLink) {
        const targetSel = scrollLink.getAttribute("data-scroll-to");
        if (targetSel && targetSel.startsWith("#")) {
          e.preventDefault();
          smoothScrollTo(targetSel);
        }
      }

      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.selectedCategory = catBtn.getAttribute("data-cat");
        renderCategoryPills();
        document.querySelector(`[data-cat="${CSS.escape(state.selectedCategory)}"]`)?.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest"
        });
        renderCommodities(true);
      }

      const zoneBtn = e.target.closest("[data-village-zone]");
      if (zoneBtn) {
        state.selectedVillageZone = zoneBtn.getAttribute("data-village-zone");
        renderVillageControls();
        document.querySelector(`[data-village-zone="${CSS.escape(state.selectedVillageZone)}"]`)?.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest"
        });
        renderVillageDirectory(true);
      }

      const pickVillageBtn = e.target.closest("[data-select-village]");
      if (pickVillageBtn) {
        const vid = pickVillageBtn.getAttribute("data-select-village");
        state.selectedVillageId = vid;
        localStorage.setItem(MY_VILLAGE_KEY, vid);
        renderVillageControls();
        renderVillageSpotlight(true);
        renderVillageDirectory(false);
        smoothScrollTo("#villageSpotlightBox");
      }

      const recoPill = e.target.closest("[data-reco-id]");
      if (recoPill) {
        state.recoCommodityId = recoPill.getAttribute("data-reco-id");
        renderRecommendationControls();
        renderRecommendationSection(true);
      }

      const stepTrigger = e.target.closest("[data-step-idx]");
      if (stepTrigger) {
        const idx = Number(stepTrigger.getAttribute("data-step-idx"));
        state.activeStepIndex = state.activeStepIndex === idx ? -1 : idx;
        renderQualitySteps();
      }

      const dayCard = e.target.closest(".day-card");
      if (dayCard) {
        const iso = dayCard.getAttribute("data-iso");
        const pasaran = dayCard.getAttribute("data-pasaran");
        if (state.selectedCalendarDateISO === iso) {
          state.selectedCalendarDateISO = null;
          state.selectedPasaranFilter = "Semua";
        } else {
          state.selectedCalendarDateISO = iso;
          state.selectedPasaranFilter = pasaran;
        }
        renderCalendarAndPasaranPills();
        renderMarkets(true);
      }

      const pasaranBtn = e.target.closest("[data-pasaran-filter]");
      if (pasaranBtn) {
        state.selectedCalendarDateISO = null;
        state.selectedPasaranFilter = pasaranBtn.getAttribute("data-pasaran-filter");
        renderCalendarAndPasaranPills();
        document.querySelector(`[data-pasaran-filter="${CSS.escape(state.selectedPasaranFilter)}"]`)?.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest"
        });
        renderMarkets(true);
      }

      const presetBtn = e.target.closest("[data-qty]");
      if (presetBtn) {
        document.getElementById("calcQty").value = presetBtn.getAttribute("data-qty");
        updateCalculator();
      }

      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const action = actionBtn.getAttribute("data-action");
        if (action === "detail-commodity") {
          showCommodityDetailModal(actionBtn.getAttribute("data-id"));
        } else if (action === "calc-commodity") {
          jumpToCalculatorWithCommodity(actionBtn.getAttribute("data-id"));
        } else if (action === "detail-market") {
          showMarketDetailModal(actionBtn.getAttribute("data-market-id"));
        } else if (action === "open-node-location") {
          const nodeId = actionBtn.getAttribute("data-node-id");
          const mapNodeToMarket = {
            "terminal-ngadirojo": "mkt-terminal-lorok",
            "pasar-lorok": "mkt-induk-lorok",
            "sentra-hadiwarno": "mkt-hadiwarno",
            "kud-wiyoro": "mkt-wiyoro"
          };
          showMarketDetailModal(mapNodeToMarket[nodeId] || "mkt-terminal-lorok");
        }
      }
    });

    const debounce = (fn, ms = 110) => {
      let t = 0;
      return (...args) => {
        clearTimeout(t);
        t = setTimeout(() => fn(...args), ms);
      };
    };

    on(
      "commoditySearch",
      "input",
      debounce((e) => {
        state.searchQuery = e.target.value;
        renderCommodities(true);
      })
    );

    on("commoditySort", "change", (e) => {
      state.sortBy = e.target.value;
      renderCommodities(true);
    });

    on("myVillageSelect", "change", (e) => {
      state.selectedVillageId = e.target.value;
      localStorage.setItem(MY_VILLAGE_KEY, state.selectedVillageId);
      renderVillageSpotlight(true);
      renderVillageDirectory(false);
    });

    on(
      "villageSearchInput",
      "input",
      debounce((e) => {
        state.villageSearchQuery = e.target.value;
        renderVillageDirectory(true);
      })
    );

    on("recoCommoditySelect", "change", (e) => {
      state.recoCommodityId = e.target.value;
      renderRecommendationControls();
      renderRecommendationSection(true);
    });

    on(
      "marketSearchInput",
      "input",
      debounce((e) => {
        state.marketSearchQuery = e.target.value;
        renderMarkets(true);
      })
    );

    on("btnViewCards", "click", () => {
      state.viewMode = "cards";
      document.getElementById("btnViewCards")?.classList.add("is-active");
      document.getElementById("btnViewTable")?.classList.remove("is-active");
      document.getElementById("commodityGrid")?.classList.remove("is-hidden");
      document.getElementById("commodityTableWrap")?.classList.add("is-hidden");
      refreshScrollAnimations("#commodityGrid .gsap-card");
    });

    on("btnViewTable", "click", () => {
      state.viewMode = "table";
      document.getElementById("btnViewTable")?.classList.add("is-active");
      document.getElementById("btnViewCards")?.classList.remove("is-active");
      document.getElementById("commodityTableWrap")?.classList.remove("is-hidden");
      document.getElementById("commodityGrid")?.classList.add("is-hidden");
    });

    ["calcCommodity", "calcQty", "calcGrade", "calcExtraTransport"].forEach((id) => {
      on(id, "input", updateCalculator);
      on(id, "change", updateCalculator);
    });

    on("btnCopyCalcResult", "click", () => {
      if (updateCalculator._latestSummary) {
        navigator.clipboard?.writeText(updateCalculator._latestSummary);
        showToast("Hitungan hasil panen berhasil disalin.");
      }
    });

    on("btnRefreshHeader", "click", triggerLiveRefresh);
    on("btnRefreshMain", "click", triggerLiveRefresh);
    on("btnShareSummaryTop", "click", copyDailySummaryBulletin);
    on("btnShareSummaryBottom", "click", copyDailySummaryBulletin);
    on("btnShareSummaryFooter", "click", copyDailySummaryBulletin);
    on("btnPrintReport", "click", () => window.print());
    on("btnDashPrint", "click", () => window.print());

    ["btnOpenOfficerTop", "btnOpenOfficerBottom", "btnOpenOfficerFooter", "btnDashOfficer"].forEach((id) => {
      on(id, "click", showOfficerUpdateModal);
    });

    on("btnCloseModal", "click", closeModal);
    on("appModalBackdrop", "click", (e) => {
      if (e.target.id === "appModalBackdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (document.querySelector(".cselect.is-open")) {
          closeAllCustomSelects();
        } else if (state.drawerOpen) {
          closeNavDrawer(true);
        } else {
          closeModal();
        }
      }
    });
  }

  function renderAllDynamicViews(animateReveal = false) {
    renderHeroAndLiveHeader();
    renderLiveTicker();
    renderCategoryPills();
    renderCommodities(false);
    renderWeatherSection(false);
    renderVillageControls();
    renderVillageSpotlight(animateReveal);
    renderVillageDirectory(false);
    renderRecommendationControls();
    renderRecommendationSection(false);
    renderQualitySteps();
    renderCalendarAndPasaranPills();
    renderMarkets(false);
    initCalculatorOptions();
    updateCalculator();
    renderOfficialDirectory();
    if (animateReveal) {
      refreshScrollAnimations(".gsap-card");
    }
  }

  /* ---------- Bootstrap (Skeleton Shimmer Boot -> Live Morph Reveal) ---------- */

  document.addEventListener("DOMContentLoaded", async () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hydrateData();

    // Populate instant header weton, live ticker, filter controls & custom selects immediately
    const now = new Date();
    const todayInfo = getJavaneseDateInfo(now);
    const liveBadge = document.getElementById("livePasaranBadge");
    if (liveBadge) {
      liveBadge.innerHTML = `${svgIcon("store", "ico--sm")} <span><strong>${escapeHtml(todayInfo.weton)}</strong> (${escapeHtml(todayInfo.shortDate)})</span>`;
    }
    const terminalStatus = document.getElementById("terminalLiveStatus");
    if (terminalStatus) {
      terminalStatus.innerHTML = `${svgIcon("clock", "ico--sm")} <span>${escapeHtml(getTerminalMarketLiveState(now))}</span>`;
    }
    renderLiveTicker();
    renderCategoryPills();
    renderVillageControls();
    renderRecommendationControls();
    renderQualitySteps();
    initCalculatorOptions();
    enhanceAllSelects();
    bindEvents();
    initPageLinkTransitions();
    initCardHoverGlow();
    initHeaderScrollState();
    initSoundFX();
    initAnimations();

    // Hold warm GPU shimmer skeletons briefly (~360ms) while racing live data fetch (max 540ms cap), then cross-dissolve into cards
    if (!prefersReduced) {
      const bar = document.getElementById("pageLoadBar");
      if (bar) {
        bar.classList.add("is-mid");
        setTimeout(() => {
          if (!bar.classList.contains("is-done")) bar.classList.add("is-progress");
        }, 140);
      }
      const skelWindow = new Promise((r) => setTimeout(r, 360));
      const liveBootRace = Promise.race([
        fetchAutoLiveUpdates({ force: false, skipRender: true }),
        new Promise((r) => setTimeout(r, 540))
      ]);
      await Promise.all([skelWindow, liveBootRace]);
      await dissolveOutSkeletons();
    }

    // Morph skeletons into real interactive cards with silky expo.out entrance & counters
    renderAllDynamicViews(true);
    enhanceAllSelects();
    initScrollEffects();
    finishPageLoadBar();
    startAutoUpdateScheduler(true);
    fetchLiveNgadirojoWeather();

    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  });
})();
