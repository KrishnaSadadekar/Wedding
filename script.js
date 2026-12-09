/**
 * ============================================================================
 * COASTAL WEDDING E-INVITATION — DYNAMIC CINEMATIC INTERACTIVE ENGINE
 * ============================================================================
 */
(() => {
  "use strict";

  const STORAGE_KEY = "wedding_overrides_krishna_rashmi_v1";
  const WISHES_KEY = "wedding_wishes_krishna_rashmi_v1";
  const baseConfig = window.WEDDING_CONFIG;
  if (!baseConfig) return;

  function getActiveConfig() {
    const cfg = JSON.parse(JSON.stringify(baseConfig));
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved === "object") {
        if (saved.partnerOne) cfg.couple.partnerOne = saved.partnerOne;
        if (saved.partnerTwo) cfg.couple.partnerTwo = saved.partnerTwo;
        if (saved.monogram) cfg.couple.monogram = saved.monogram;
        if (saved.subtitle) cfg.couple.subtitle = saved.subtitle;
        if (saved.destinationShort) {
          cfg.couple.destinationShort = saved.destinationShort;
          cfg.couple.destinationGreeting = `See you in ${saved.destinationShort}`;
          cfg.couple.destinationSignoff = `SEE YOU IN ${saved.destinationShort.toUpperCase()}!`;
        }
        if (saved.weddingDateISO) cfg.weddingDateISO = saved.weddingDateISO;
        if (saved.whatsappNumber) cfg.rsvp.whatsappNumber = saved.whatsappNumber;
      }
    } catch (_) {}
    return cfg;
  }

  function getWishes() {
    const base = baseConfig.initialWishes || [];
    try {
      const custom = JSON.parse(localStorage.getItem(WISHES_KEY) || "[]");
      return Array.isArray(custom) ? [...custom, ...base] : base;
    } catch (_) {
      return base;
    }
  }

  let config = getActiveConfig();
  let activeDayFilter = "all";

  // ==========================================================================
  // FINE-LINE EDITORIAL SVG ICON LIBRARY
  // ==========================================================================
  const STORY_ICONS = {
    waves: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 15c3-3 6-3 9 0s6 3 9 0 6-3 10 0"/>
      <path d="M4 21c3-3 6-3 9 0s6 3 9 0 6-3 10 0"/>
      <path d="M8 27c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 7.5 0"/>
    </svg>`,
    palm: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 31c0-8 1-14 0-19"/>
      <path d="M18 12c-5-4-10-3-13 1M18 12c-6 0-10 3-12 7M18 12c-2-6-6-7-9-5M18 12c5-4 10-3 13 1M18 12c6 0 10 3 12 7M18 12c2-6 6-7 9-5"/>
      <path d="M11 31h14"/>
    </svg>`,
    sun: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round">
      <path d="M5 24h26"/>
      <path d="M11 24a7 7 0 0 1 14 0"/>
      <path d="M18 9v4M10.2 13.2l2.8 2.8M25.8 13.2l-2.8 2.8M6 20h3M27 20h3"/>
      <path d="M10 28h16" opacity="0.6"/>
    </svg>`,
    camera: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 13h4l2-3h12l2 3h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V15a2 2 0 0 1 2-2Z"/>
      <circle cx="18" cy="21" r="4.5"/>
      <circle cx="26.5" cy="16.5" r="0.8" fill="currentColor"/>
    </svg>`,
    plane: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M30 8 15 17l-9-3 3-2 7 1 7-6 7 1Z"/>
      <path d="M15 17v9l4-4 5 5 6-19"/>
    </svg>`,
    toast: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 9h7l-1 8a3.5 3.5 0 0 1-6.5 0L9 9Z"/>
      <path d="M12.5 19.5V28M9.5 28h6"/>
      <path d="M20 9h7l-1 8a3.5 3.5 0 0 1-6.5 0L20 9Z"/>
      <path d="M23.5 19.5V28M20.5 28h6"/>
      <path d="M18 5v2M14.5 6l1 1.5M21.5 6l-1 1.5"/>
    </svg>`
  };

  const EVENT_ICONS = {
    cocktail: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 7h20L16 18 6 7Z"/>
      <path d="M16 18v9M11 27h10"/>
      <path d="M10.5 11.5h11"/>
      <circle cx="20.5" cy="7" r="2.2"/>
    </svg>`,
    mehendi: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 27v-7l-3.5-4.5a1.5 1.5 0 0 1 2.3-1.9L12 16V8.5a1.4 1.4 0 0 1 2.8 0V14V6.8a1.4 1.4 0 0 1 2.8 0V14V8a1.4 1.4 0 0 1 2.8 0v6.5V10.5a1.4 1.4 0 0 1 2.8 0v9.5c0 4-2.5 7-6.5 7H11Z"/>
      <circle cx="16.5" cy="20" r="2.2"/>
      <circle cx="16.5" cy="20" r="0.6" fill="currentColor"/>
    </svg>`,
    haldi: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 16h20a10 10 0 0 1-20 0Z"/>
      <path d="M11 26h10"/>
      <path d="M11 16c0-3 2.5-5 5-5s5 2 5 5"/>
      <path d="M16 6v2M11 8l1.2 1.4M21 8l-1.2 1.4"/>
    </svg>`,
    sangeet: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 24V9l13-3v15"/>
      <path d="M12 14l13-3"/>
      <circle cx="9.2" cy="24" r="2.8"/>
      <circle cx="22.2" cy="21" r="2.8"/>
    </svg>`,
    rings: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12.5" cy="18.5" r="6.5"/>
      <circle cx="20" cy="18.5" r="6.5"/>
      <path d="M10 11.5 12.5 8l2.5 3.5-2.5 1.5L10 11.5Z"/>
    </svg>`,
    brunch: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 22h22"/>
      <path d="M7 22a9 9 0 0 1 18 0"/>
      <circle cx="16" cy="11" r="1.8"/>
      <path d="M8 25h16"/>
    </svg>`
  };

  // ==========================================================================
  // DOM REFERENCES
  // ==========================================================================
  const $ = (id) => document.getElementById(id);

  const curtainGate = $("curtainGate");
  const openGateBtn = $("openGateBtn");
  const openGateSilentBtn = $("openGateSilentBtn");
  const bgMusic = $("bgMusic");
  const musicToggle = $("musicToggle");
  const tourToggle = $("tourToggle");
  const customizeToggle = $("customizeToggle");
  const dreamyVeil = $("dreamyVeil");
  const scrollProgress = $("scrollProgress");
  const floatingNav = $("floatingNav");
  const timelineRailFill = $("timelineRailFill");
  const modalBackdrop = $("modalBackdrop");
  const modalClose = $("modalClose");
  const modalKicker = $("modalKicker");
  const modalTitle = $("modalTitle");
  const modalBody = $("modalBody");
  const toastEl = $("toast");

  let toastTimer = null;
  let countdownInterval = null;
  let galleryIndex = 0;
  let lastSec = null;

  // ==========================================================================
  // 1. LIVING 60FPS AMBIENT PETAL & GOLDEN BOKEH CANVAS
  // ==========================================================================
  const canvas = $("petalCanvas");
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const particles = [];
  let windShift = 0;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle(burst = false, originX = null, originY = null) {
    const isPetal = Math.random() < 0.62;
    const colors = isPetal
      ? ["rgba(222,126,138,0.58)", "rgba(238,182,178,0.62)", "rgba(186,78,94,0.45)", "rgba(244,210,196,0.58)"]
      : ["rgba(232,196,134,0.55)", "rgba(255,238,198,0.6)", "rgba(218,174,110,0.45)"];
    return {
      isPetal,
      x: originX !== null ? originX + (Math.random() - 0.5) * 80 : Math.random() * canvas.width,
      y: originY !== null ? originY + (Math.random() - 0.5) * 40 : (burst ? -10 : Math.random() * canvas.height),
      size: isPetal ? 5 + Math.random() * 6 : 2 + Math.random() * 3.5,
      vx: burst ? (Math.random() - 0.5) * 4.2 : (Math.random() - 0.35) * 0.65,
      vy: burst ? -2.2 - Math.random() * 3.2 : 0.42 + Math.random() * 0.78,
      gravity: burst ? 0.065 : 0,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.035,
      swayPhase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: burst ? 1 : Infinity,
      burst
    };
  }

  function initParticles() {
    resizeCanvas();
    particles.length = 0;
    const count = window.innerWidth < 680 ? 22 : 38;
    for (let i = 0; i < count; i++) {
      particles.push(createParticle(false));
    }
  }

  function burstPetals(x = window.innerWidth / 2, y = window.innerHeight * 0.42, count = 36) {
    if (prefersReduced) return;
    for (let i = 0; i < count; i++) {
      particles.push(createParticle(true, x, y));
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.swayPhase += 0.022;
      if (p.burst) {
        p.vy += p.gravity;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.6;
        p.y += p.vy;
        p.life -= 0.0085;
        if (p.life <= 0 || p.y > canvas.height + 40) {
          particles.splice(i, 1);
          continue;
        }
      } else {
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45 + windShift * 0.35;
        p.y += p.vy;
        if (p.y > canvas.height + 20) {
          p.y = -18;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 20) p.x = -16;
        if (p.x < -20) p.x = canvas.width + 16;
      }

      p.rot += p.vrot;
      ctx.save();
      ctx.globalAlpha = p.burst ? Math.max(0, p.life) : 0.85;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.isPetal) {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.54, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    windShift *= 0.96;
    requestAnimationFrame(animateParticles);
  }

  if (!prefersReduced) {
    initParticles();
    window.addEventListener("resize", resizeCanvas);
    let lastSparkTime = 0;
    window.addEventListener("mousemove", (e) => {
      const norm = (e.clientX / window.innerWidth - 0.5) * 2;
      windShift = norm * 0.9;
      // Subtle golden stardust cursor trail on desktop
      const now = performance.now();
      if (window.innerWidth >= 900 && now - lastSparkTime > 48 && particles.length < 95) {
        lastSparkTime = now;
        particles.push({
          isPetal: false,
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          size: 1.6 + Math.random() * 2.2,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -0.35 - Math.random() * 0.5,
          gravity: 0.015,
          rot: 0,
          vrot: 0,
          swayPhase: Math.random() * 6,
          color: "rgba(232,196,128,0.72)",
          life: 0.72,
          burst: true
        });
      }
    }, { passive: true });
    requestAnimationFrame(animateParticles);
  }

  // ==========================================================================
  // UTILITIES
  // ==========================================================================
  function escapeHTML(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2800);
  }

  function daysUntil(isoStr) {
    if (!isoStr) return "";
    const diff = new Date(isoStr).getTime() - Date.now();
    const d = Math.ceil(diff / 86400000);
    if (d > 1) return `In ${d} days`;
    if (d === 1) return "Tomorrow";
    if (d === 0) return "Today!";
    return "";
  }

  function buildGoogleCalUrl({ title, description, location, startUTC, endUTC }) {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${startUTC}/${endUTC}`,
      details: description,
      location: location
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function downloadICS({ title, description, location, startUTC, endUTC, filename }) {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Coastal Wedding Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `DTSTART:${startUTC}`,
      `DTEND:${endUTC}`,
      `SUMMARY:${title.replace(/\n/g, " ")}`,
      `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
      `LOCATION:${location.replace(/\n/g, " ")}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename || "wedding-invitation.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Calendar invite (.ics) downloaded");
  }

  // ==========================================================================
  // 2. SILK CURTAIN OPENING GATE
  // ==========================================================================
  function openCurtainGate(withMusic) {
    if (!curtainGate || curtainGate.classList.contains("opening")) return;
    curtainGate.classList.add("opening");
    document.body.classList.remove("gate-locked");
    burstPetals(window.innerWidth / 2, window.innerHeight * 0.45, 44);

    if (withMusic) {
      tryPlayMusic();
    }

    setTimeout(() => {
      curtainGate.classList.add("gone");
    }, 1250);
  }

  openGateBtn.addEventListener("click", () => openCurtainGate(true));
  openGateSilentBtn.addEventListener("click", () => openCurtainGate(false));

  // ==========================================================================
  // 3. HYDRATE PAGE FROM CONFIG
  // ==========================================================================
  function renderWishes() {
    const wishes = getWishes();
    $("wishesGrid").innerHTML = wishes
      .slice(0, 6)
      .map(
        (w) => `
        <article class="wish-card">
          <p class="wish-msg">&ldquo;${escapeHTML(w.message)}&rdquo;</p>
          <p class="wish-author">${escapeHTML(w.name)}</p>
          ${w.relation ? `<span class="wish-rel">${escapeHTML(w.relation)}</span>` : ""}
        </article>`
      )
      .join("");
  }

  function renderDayFilters() {
    const events = config.celebrations.events;
    const seen = new Map();
    events.forEach((ev) => {
      if (!seen.has(ev.dayKey)) seen.set(ev.dayKey, ev.dayLabel);
    });

    const buttons = [
      `<button type="button" class="day-pill ${activeDayFilter === "all" ? "active" : ""}" data-day="all">All Celebrations</button>`,
      ...[...seen.entries()].map(
        ([k, lbl]) =>
          `<button type="button" class="day-pill ${activeDayFilter === k ? "active" : ""}" data-day="${escapeHTML(k)}">${escapeHTML(lbl)}</button>`
      )
    ];

    $("dayFilterBar").innerHTML = buttons.join("");
    $("dayFilterBar").querySelectorAll(".day-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDayFilter = btn.dataset.day;
        $("dayFilterBar").querySelectorAll(".day-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(".event-row").forEach((row) => {
          const match = activeDayFilter === "all" || row.dataset.day === activeDayFilter;
          row.classList.toggle("filtered-out", !match);
        });
        updateScrollDynamics();
      });
    });
  }

  function renderInvitation() {
    const { couple, story, celebrations, banner, logistics, rsvp, assets, music } = config;

    document.title = `${couple.partnerOne} & ${couple.partnerTwo} — ${couple.subtitle}`;

    // Gate labels
    const dateRange = couple.dateRangeText || "28 – 29 JANUARY 2027";
    $("gateMonogram").textContent = couple.monogram;
    $("gatePartnerOne").textContent = couple.partnerOne;
    $("gateConnector").textContent = couple.connector;
    $("gatePartnerTwo").textContent = couple.partnerTwo;
    $("gateMeta").textContent = `${dateRange} · ${couple.destinationShort.toUpperCase()}`;

    // Hero
    $("heroFamilies").textContent = couple.familiesLine;
    $("partnerOne").textContent = couple.partnerOne;
    $("partnerConnector").textContent = couple.connector;
    $("partnerTwo").textContent = couple.partnerTwo;
    $("heroSubtitle").textContent = couple.subtitle;
    $("heroQuote").textContent = couple.heroQuote;

    if (assets?.heroMandapCouple) $("heroPhotoImg").src = assets.heroMandapCouple;
    if (assets?.gateCanopyBg) $("gateCanopyBg").style.backgroundImage = `url('${assets.gateCanopyBg}')`;
    if (assets?.storyBg) $("storyBg").style.backgroundImage = `url('${assets.storyBg}')`;
    if (assets?.celebrationsBg) $("celebrationsBg").style.backgroundImage = `url('${assets.celebrationsBg}')`;
    if (assets?.rsvpBg) $("rsvpBg").style.backgroundImage = `url('${assets.rsvpBg}')`;

    // Update Gliding Marquee Ribbon dynamically with couple & destination
    const mq = $("marqueeTrack");
    if (mq) {
      const chunk = `<span>${escapeHTML(couple.partnerOne)} &amp; ${escapeHTML(couple.partnerTwo)}</span><i>✦</i><span>${escapeHTML(couple.destinationShort.toUpperCase())}</span><i>✦</i><span>${escapeHTML(dateRange)}</span><i>✦</i><span>${escapeHTML(couple.subtitle)}</span><i>✦</i>`;
      mq.innerHTML = chunk + chunk;
    }

    // Save the Date Scratch Card content
    if (config.saveTheDate) {
      $("scratchKicker").textContent = config.saveTheDate.kicker;
      $("scratchDay").textContent = config.saveTheDate.dayName;
      $("scratchDateLarge").textContent = config.saveTheDate.dateLarge;
      $("scratchLoc").textContent = config.saveTheDate.locationLine;
      $("scratchNote").textContent = config.saveTheDate.celebrationNote;
    }

    // Story
    $("storyHeading").textContent = story.heading;
    $("storyParagraphs").innerHTML = story.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join("");
    $("coastalIconGrid").innerHTML = story.highlights
      .map(
        (h) => `
        <div class="coastal-icon-item">
          ${STORY_ICONS[h.icon] || STORY_ICONS.waves}
          <span>${escapeHTML(h.label)}</span>
        </div>`
      )
      .join("");
    $("destinationGreeting").textContent = couple.destinationGreeting;

    // Celebrations
    $("celKicker").textContent = celebrations.kicker;
    $("celPrefix").textContent = celebrations.headingPrefix;
    $("celScript").textContent = celebrations.headingScript;
    $("celSubline").textContent = celebrations.subline;

    renderDayFilters();

    $("polaroidColumn").innerHTML = celebrations.polaroids
      .map((pol, idx) => {
        const galleryIdx = Math.min(idx + 1, logistics.gallery.length - 1);
        return `
        <figure class="polaroid-card tilt-card reveal" style="--tilt:${escapeHTML(pol.tilt || "-2deg")}" data-gallery-idx="${galleryIdx}" tabindex="0" role="button" aria-label="View ${escapeHTML(pol.caption)}">
          <div class="polaroid-img-wrap">
            <img src="${escapeHTML(pol.image)}" alt="${escapeHTML(pol.caption)}" loading="lazy" />
            <div class="polaroid-sheen" aria-hidden="true"></div>
          </div>
          <figcaption class="polaroid-caption">${escapeHTML(pol.caption)}</figcaption>
        </figure>`;
      })
      .join("");

    $("timelineColumn").innerHTML = celebrations.events
      .map((ev, idx) => {
        const badge = daysUntil(ev.startISO);
        const swatches = (ev.palette || [])
          .map((hex) => `<span class="swatch-dot" style="background:${escapeHTML(hex)}" title="${escapeHTML(hex)}"></span>`)
          .join("");
        return `
        <article class="event-row reveal ${idx === 0 ? "expanded" : ""}" data-day="${escapeHTML(ev.dayKey)}">
          <div class="event-date">
            <span class="event-day">${escapeHTML(ev.day)}</span>
            <span class="event-month">${escapeHTML(ev.monthYear)}</span>
          </div>
          <div class="event-icon-box" aria-hidden="true">
            ${EVENT_ICONS[ev.icon] || EVENT_ICONS.rings}
          </div>
          <div class="event-info">
            <div class="event-title-row">
              <h3 class="event-title">${escapeHTML(ev.title)}</h3>
              ${badge ? `<span class="event-days-away">${escapeHTML(badge)}</span>` : ""}
            </div>
            <p class="event-tagline">${escapeHTML(ev.tagline)}</p>
            <p class="event-meta">${escapeHTML(ev.time)} &middot; ${escapeHTML(ev.venue)}</p>
            <div class="event-footer-row">
              ${ev.dressCode ? `<span class="event-dress">${escapeHTML(ev.dressCode)}</span>` : ""}
              <button type="button" class="event-cal-mini" data-event-cal="${idx}">+ Calendar</button>
            </div>
          </div>
          <div class="event-drawer">
            <div class="event-drawer-inner">
              ${ev.dressNote ? `<p class="dress-note-text">${escapeHTML(ev.dressNote)}</p>` : ""}
              ${swatches ? `<div class="swatch-row"><span class="swatch-label">Palette</span>${swatches}</div>` : ""}
            </div>
          </div>
        </article>`;
      })
      .join("");

    // Click ceremony row to smoothly expand/collapse dress-code colour palette
    document.querySelectorAll(".event-row").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        row.classList.toggle("expanded");
      });
    });

    // Destination Banner
    $("bannerImage").src = banner.image;
    $("bannerCaption").textContent = banner.caption;
    if (banner.subTag && $("bannerSubTag")) $("bannerSubTag").textContent = banner.subTag;
    $("destinationSignoff").textContent = couple.destinationSignoff;

    // RSVP Footer
    $("rsvpPolaroidImg").src = rsvp.polaroidImage;
    $("rsvpPolaroidCaption").textContent = rsvp.polaroidCaption;
    $("rsvpCouple").textContent = `${couple.partnerOne} & ${couple.partnerTwo}`;
    $("rsvpThankYou").textContent = rsvp.thankYouLine;
    $("rsvpHeading").textContent = rsvp.heading;
    $("rsvpSubline").textContent = rsvp.subline;
    $("rsvpDeadline").textContent = rsvp.deadline;
    $("directionsBtn").href = logistics.mapsUrl;
    $("monogramText").textContent = couple.monogram;

    renderWishes();

    if (music?.src && bgMusic.getAttribute("src") !== music.src) {
      bgMusic.src = music.src;
      bgMusic.volume = music.volume ?? 0.42;
    }

    // Bind Polaroid Gallery clicks + 3D Magnetic Tilt
    document.querySelectorAll(".polaroid-card").forEach((card) => {
      const open = () => openGalleryModal(Number(card.dataset.galleryIdx) || 0);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    bindTiltCards();

    // Bind per-event calendar clicks
    document.querySelectorAll("[data-event-cal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = config.celebrations.events[Number(btn.dataset.eventCal)];
        if (ev) {
          openCalendarModal({
            title: `${ev.title} — ${config.couple.partnerOne} & ${config.couple.partnerTwo}`,
            description: `${ev.tagline} (${ev.time} · Dress code: ${ev.dressCode || "Festive"})`,
            location: `${ev.venue}, ${config.logistics.venueName}`,
            startUTC: ev.startUTC,
            endUTC: ev.endUTC,
            filename: `${ev.title.toLowerCase().replace(/\s+/g, "-")}.ics`
          });
        }
      });
    });

    startCountdown();
    observeReveals();
    updateScrollDynamics();
  }

  // ==========================================================================
  // 4. INTERACTIVE 3D MAGNETIC POLAROID TILT
  // ==========================================================================
  function bindTiltCards() {
    if (prefersReduced || window.innerWidth < 768) return;
    document.querySelectorAll(".tilt-card").forEach((card) => {
      const baseTilt = card.style.getPropertyValue("--tilt") || "0deg";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * 14;
        const rotX = (0.5 - y) * 12;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px) scale(1.03)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = `rotate(${baseTilt})`;
      });
    });
  }

  // ==========================================================================
  // 5. LIVE COUNTDOWN TIMER (WITH SECOND-TICK MICRO-PULSE)
  // ==========================================================================
  function startCountdown() {
    clearInterval(countdownInterval);
    const targetDate = new Date(config.weddingDateISO);
    const targetMs = targetDate.getTime();
    const cdKicker = $("countdownKicker");
    if (cdKicker && !Number.isNaN(targetMs)) {
      const dateLabel = targetDate.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
      const timeLabel = targetDate.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
      cdKicker.textContent = `COUNTING DOWN TO ${dateLabel} · ${timeLabel}`;
    }

    function tick() {
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      $("cdDays").textContent = String(days).padStart(2, "0");
      $("cdHours").textContent = String(hours).padStart(2, "0");
      $("cdMins").textContent = String(mins).padStart(2, "0");

      const secEl = $("cdSecs");
      const secStr = String(secs).padStart(2, "0");
      if (secStr !== lastSec) {
        secEl.textContent = secStr;
        secEl.classList.add("tick-pop");
        setTimeout(() => secEl.classList.remove("tick-pop"), 220);
        lastSec = secStr;
      }
    }

    tick();
    countdownInterval = setInterval(tick, 1000);
  }

  // ==========================================================================
  // 6. SCROLL-DRIVEN DYNAMICS: PROGRESS, TIMELINE RAIL, PARALLAX, FLOATING NAV
  // ==========================================================================
  const sectionIds = ["cover", "story", "savethedate", "celebrations", "destination", "rsvp"];
  let scrollRaf = null;

  function updateScrollDynamics() {
    const sy = window.scrollY;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight - vh;

    // 1. Top progress hairline
    const pct = docH > 0 ? Math.min(100, (sy / docH) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;

    // 2. Floating bottom pill nav visibility + active tab
    floatingNav.classList.toggle("visible", sy > vh * 0.45);
    let currentSec = "cover";
    sectionIds.forEach((id) => {
      const el = $(id);
      if (el && el.getBoundingClientRect().top <= vh * 0.42) {
        currentSec = id;
      }
    });
    floatingNav.querySelectorAll(".fnav-link").forEach((a) => {
      a.classList.toggle("active", a.dataset.section === currentSec);
    });
    const sideNav = $("sideDotNav");
    if (sideNav) {
      sideNav.querySelectorAll(".side-dot").forEach((d) => {
        d.classList.toggle("active", d.dataset.section === currentSec);
      });
    }

    // 3. Scroll-synced Celebrations timeline progress rail + active ceremony node
    const tlCol = $("timelineColumn");
    if (tlCol && timelineRailFill) {
      const rect = tlCol.getBoundingClientRect();
      const triggerY = vh * 0.56;
      const progress = Math.max(0, Math.min(1, (triggerY - rect.top) / Math.max(1, rect.height)));
      timelineRailFill.style.height = `${progress * 100}%`;

      tlCol.querySelectorAll(".event-row:not(.filtered-out)").forEach((row) => {
        const r = row.getBoundingClientRect();
        const isActive = r.top <= triggerY && r.bottom >= triggerY * 0.45;
        row.classList.toggle("is-active", isActive);
      });
    }

    // 4. Subtle parallax on Destination sunset dinner banner
    if (!prefersReduced) {
      const bannerEl = $("destinationBanner");
      const bannerImg = $("bannerImage");
      if (bannerEl && bannerImg) {
        const br = bannerEl.getBoundingClientRect();
        if (br.top < vh && br.bottom > 0) {
          const ratio = (vh - br.top) / (vh + br.height);
          const shift = (ratio - 0.5) * 12;
          bannerImg.style.transform = `translate3d(0, ${shift - 6}%, 0)`;
        }
      }
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        updateScrollDynamics();
        scrollRaf = null;
      });
    },
    { passive: true }
  );

  // Subtle Mouse Depth Parallax on Desktop Hero Photo
  if (!prefersReduced) {
    const heroStage = document.querySelector(".hero-media-stage");
    document.addEventListener(
      "mousemove",
      (e) => {
        if (window.scrollY > window.innerHeight || window.innerWidth < 900 || !heroStage) return;
        const dx = (e.clientX / window.innerWidth - 0.5) * -14;
        const dy = (e.clientY / window.innerHeight - 0.5) * -10;
        heroStage.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      },
      { passive: true }
    );
  }

  // ==========================================================================
  // 7. CINEMATIC GUIDED AUTO-TOUR (SMOOTH AUTO-SCROLL)
  // ==========================================================================
  let tourActive = false;
  let tourRaf = null;

  function setTourUI(active) {
    tourToggle.classList.toggle("active", active);
    tourToggle.querySelector(".icon-tour-play").classList.toggle("hidden", active);
    tourToggle.querySelector(".icon-tour-pause").classList.toggle("hidden", !active);
  }

  function stopTour() {
    tourActive = false;
    if (tourRaf) cancelAnimationFrame(tourRaf);
    tourRaf = null;
    setTourUI(false);
  }

  function stepTour() {
    if (!tourActive) return;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxY - 2) {
      stopTour();
      return;
    }
    window.scrollBy(0, 1.35);
    tourRaf = requestAnimationFrame(stepTour);
  }

  tourToggle.addEventListener("click", () => {
    if (tourActive) {
      stopTour();
      showToast("Guided tour paused");
    } else {
      tourActive = true;
      setTourUI(true);
      tryPlayMusic();
      showToast("Cinematic tour started — scroll anytime to pause");
      tourRaf = requestAnimationFrame(stepTour);
    }
  });

  // Immediately yield control if user manually scrolls or touches screen
  ["wheel", "touchstart", "keydown"].forEach((evt) => {
    window.addEventListener(evt, () => {
      if (tourActive) stopTour();
    }, { passive: true });
  });

  // ==========================================================================
  // 8. MUSIC CONTROLS & HERO "CLICK HERE" TRANSITION
  // ==========================================================================
  function updateMusicIcon(isPlaying) {
    musicToggle.querySelector(".icon-music-on").classList.toggle("hidden", !isPlaying);
    musicToggle.querySelector(".icon-music-off").classList.toggle("hidden", isPlaying);
    musicToggle.classList.toggle("playing", isPlaying);
  }

  function tryPlayMusic() {
    if (!bgMusic.src) return;
    bgMusic.play().then(() => updateMusicIcon(true)).catch(() => updateMusicIcon(false));
  }

  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      tryPlayMusic();
    } else {
      bgMusic.pause();
      updateMusicIcon(false);
    }
  });

  updateMusicIcon(false);

  $("enterInviteBtn").addEventListener("click", (e) => {
    burstPetals(e.clientX, e.clientY, 30);
    dreamyVeil.classList.add("active");
    tryPlayMusic();

    setTimeout(() => {
      $("story").scrollIntoView({ behavior: "instant", block: "start" });
      requestAnimationFrame(() => dreamyVeil.classList.remove("active"));
    }, 420);
  });

  // ==========================================================================
  // 9. MODALS (MAP, STAY, TRAVEL, GALLERY, RSVP, WISHES, CALENDAR, EDIT)
  // ==========================================================================
  function openModal({ kicker, title, html }) {
    stopTour();
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modalBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modalBackdrop.classList.contains("hidden")) return;
    if (e.key === "Escape") closeModal();
    if (document.querySelector(".gallery-stage")) {
      if (e.key === "ArrowRight") stepGallery(1);
      if (e.key === "ArrowLeft") stepGallery(-1);
    }
  });

  function openMapModal() {
    const { venueName, venueAddress, mapsUrl, mapsEmbedUrl } = config.logistics;
    openModal({
      kicker: "DESTINATION LOCATION",
      title: "Getting There",
      html: `
        <div class="map-frame-wrap">
          <iframe src="${escapeHTML(mapsEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Venue map"></iframe>
        </div>
        <div class="modal-info-card" style="margin-bottom:14px">
          <h4>${escapeHTML(venueName)}</h4>
          <p>${escapeHTML(venueAddress)}</p>
        </div>
        <a class="primary-btn" href="${escapeHTML(mapsUrl)}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      `
    });
  }

  function openStayModal() {
    const cards = config.logistics.stay
      .map(
        (s) => `
        <div class="modal-info-card">
          <div class="modal-info-header">
            <h4>${escapeHTML(s.name)}</h4>
            ${s.tag ? `<span class="modal-tag">${escapeHTML(s.tag)}</span>` : ""}
          </div>
          <p>${escapeHTML(s.note)}</p>
        </div>`
      )
      .join("");
    openModal({
      kicker: "ACCOMMODATION",
      title: `Where to Stay in ${config.couple.destinationShort}`,
      html: `<div class="modal-card-list">${cards}</div>`
    });
  }

  function openTravelModal() {
    const cards = config.logistics.travel
      .map(
        (t) => `
        <div class="modal-info-card">
          <h4>${escapeHTML(t.mode)}</h4>
          <p>${escapeHTML(t.detail)}</p>
        </div>`
      )
      .join("");
    openModal({
      kicker: "TRAVEL GUIDE",
      title: `Reaching ${config.couple.destinationShort}`,
      html: `<div class="modal-card-list">${cards}</div>`
    });
  }

  function renderGalleryStage() {
    const items = config.logistics.gallery;
    const item = items[galleryIndex] || items[0];
    const imgEl = modalBody.querySelector("#galleryMainImg");
    const capEl = modalBody.querySelector("#galleryCaption");
    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = item.caption;
    }
    if (capEl) capEl.textContent = item.caption;
    modalBody.querySelectorAll(".gallery-thumb").forEach((btn, i) => {
      btn.classList.toggle("active", i === galleryIndex);
    });
  }

  function stepGallery(delta) {
    const len = config.logistics.gallery.length;
    galleryIndex = (galleryIndex + delta + len) % len;
    renderGalleryStage();
  }

  function openGalleryModal(startIdx = 0) {
    const items = config.logistics.gallery;
    galleryIndex = Math.max(0, Math.min(startIdx, items.length - 1));
    const thumbs = items
      .map(
        (it, i) => `
        <button type="button" class="gallery-thumb ${i === galleryIndex ? "active" : ""}" data-thumb="${i}" aria-label="View photo ${i + 1}">
          <img src="${escapeHTML(it.image)}" alt="${escapeHTML(it.caption)}" />
        </button>`
      )
      .join("");

    openModal({
      kicker: "MEMORIES & MOOD",
      title: "Wedding Gallery",
      html: `
        <div class="gallery-stage">
          <img id="galleryMainImg" src="${escapeHTML(items[galleryIndex].image)}" alt="${escapeHTML(items[galleryIndex].caption)}" />
        </div>
        <div class="gallery-nav-row">
          <button type="button" class="gallery-arrow" id="galPrev" aria-label="Previous photo">&lsaquo;</button>
          <p class="gallery-caption" id="galleryCaption">${escapeHTML(items[galleryIndex].caption)}</p>
          <button type="button" class="gallery-arrow" id="galNext" aria-label="Next photo">&rsaquo;</button>
        </div>
        <div class="gallery-thumbs">${thumbs}</div>
      `
    });

    modalBody.querySelector("#galPrev").addEventListener("click", () => stepGallery(-1));
    modalBody.querySelector("#galNext").addEventListener("click", () => stepGallery(1));
    modalBody.querySelectorAll(".gallery-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        galleryIndex = Number(btn.dataset.thumb);
        renderGalleryStage();
      });
    });
  }

  function openRsvpModal() {
    let attendance = "Joyfully Attending";

    openModal({
      kicker: "WHATSAPP RSVP",
      title: "Celebrate With Us",
      html: `
        <form class="editorial-form" id="rsvpForm">
          <div class="form-field">
            <label for="rsvpName">Your Full Name</label>
            <input id="rsvpName" type="text" placeholder="e.g., Aarav Sharma" required />
          </div>
          <div class="form-field">
            <label>Will you join us?</label>
            <div class="pill-toggle-row">
              <button type="button" class="pill-choice active" data-att="Joyfully Attending">Joyfully Attending</button>
              <button type="button" class="pill-choice" data-att="Sending Warm Wishes from Afar">Unable to Attend</button>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-field">
              <label for="rsvpGuests">Number of Guests</label>
              <select id="rsvpGuests">
                <option value="1">1 Guest</option>
                <option value="2" selected>2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5+">5+ Family Members</option>
              </select>
            </div>
            <div class="form-field">
              <label for="rsvpArrival">Arrival Date (Optional)</label>
              <input id="rsvpArrival" type="text" placeholder="e.g., 16 Feb Morning" />
            </div>
          </div>
          <div class="form-field">
            <label for="rsvpNote">Message or Dietary Note</label>
            <textarea id="rsvpNote" rows="2" placeholder="Can't wait to celebrate with you!"></textarea>
          </div>
          <button type="submit" class="primary-btn">Send RSVP on WhatsApp</button>
        </form>
      `
    });

    modalBody.querySelectorAll(".pill-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalBody.querySelectorAll(".pill-choice").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        attendance = btn.dataset.att;
      });
    });

    modalBody.querySelector("#rsvpForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = modalBody.querySelector("#rsvpName").value.trim();
      const guests = modalBody.querySelector("#rsvpGuests").value;
      const arrival = modalBody.querySelector("#rsvpArrival").value.trim();
      const note = modalBody.querySelector("#rsvpNote").value.trim();

      const lines = [
        `Hello ${config.couple.partnerOne} & ${config.couple.partnerTwo}!`,
        `RSVP from: ${name}`,
        `Status: ${attendance}`,
        attendance.startsWith("Joyfully") ? `Guests: ${guests}` : null,
        arrival ? `Arrival: ${arrival}` : null,
        note ? `Note: ${note}` : config.rsvp.defaultWhatsAppGreeting
      ].filter(Boolean);

      const phone = String(config.rsvp.whatsappNumber || "").replace(/[^\d]/g, "");
      const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
      burstPetals(window.innerWidth / 2, window.innerHeight * 0.5, 42);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      closeModal();
      showToast("Opening WhatsApp with your RSVP!");
    });
  }

  function openWishModal() {
    openModal({
      kicker: "GUESTBOOK",
      title: `Leave a Blessing for ${config.couple.partnerOne} & ${config.couple.partnerTwo}`,
      html: `
        <form class="editorial-form" id="wishForm">
          <div class="form-grid-2">
            <div class="form-field">
              <label for="wishName">Your Name</label>
              <input id="wishName" type="text" placeholder="e.g., Priya & Family" required />
            </div>
            <div class="form-field">
              <label for="wishRel">Relation (Optional)</label>
              <input id="wishRel" type="text" placeholder="e.g., Childhood Friend" />
            </div>
          </div>
          <div class="form-field">
            <label for="wishMsg">Your Warm Wish</label>
            <textarea id="wishMsg" rows="3" placeholder="Wishing you a lifetime of love and seaside sunsets..." required></textarea>
          </div>
          <button type="submit" class="primary-btn">Post Blessing</button>
        </form>
      `
    });

    modalBody.querySelector("#wishForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const entry = {
        name: modalBody.querySelector("#wishName").value.trim(),
        relation: modalBody.querySelector("#wishRel").value.trim() || "Wedding Guest",
        message: modalBody.querySelector("#wishMsg").value.trim()
      };
      try {
        const existing = JSON.parse(localStorage.getItem(WISHES_KEY) || "[]");
        existing.unshift(entry);
        localStorage.setItem(WISHES_KEY, JSON.stringify(existing.slice(0, 12)));
      } catch (_) {}
      renderWishes();
      closeModal();
      burstPetals(window.innerWidth / 2, window.innerHeight * 0.6, 36);
      showToast("Your blessing has been added!");
    });
  }

  function openCalendarModal(eventData) {
    const ev = eventData || {
      title: config.rsvp.calendarTitle,
      description: config.rsvp.calendarDescription,
      location: `${config.logistics.venueName}, ${config.logistics.venueAddress}`,
      startUTC: config.rsvp.calendarStartUTC,
      endUTC: config.rsvp.calendarEndUTC,
      filename: `${config.couple.partnerOne.toLowerCase()}-${config.couple.partnerTwo.toLowerCase()}-wedding.ics`
    };

    const gcalUrl = buildGoogleCalUrl(ev);

    openModal({
      kicker: "SAVE THE DATE",
      title: "Add to Calendar",
      html: `
        <div class="modal-info-card" style="margin-bottom:14px">
          <h4>${escapeHTML(ev.title)}</h4>
          <p>${escapeHTML(ev.location)}</p>
        </div>
        <div class="btn-stack">
          <a class="primary-btn" href="${escapeHTML(gcalUrl)}" target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>
          <button type="button" class="secondary-btn" id="downloadIcsBtn">Download Apple / Outlook (.ics)</button>
        </div>
      `
    });

    modalBody.querySelector("#downloadIcsBtn").addEventListener("click", () => {
      downloadICS(ev);
      closeModal();
    });
  }

  function openCustomizeModal() {
    const dtVal = (config.weddingDateISO || "2027-02-18T17:30:00+05:30").slice(0, 16);

    openModal({
      kicker: "LIVE PREVIEW EDITOR",
      title: "Customize Placeholder Details",
      html: `
        <form class="editorial-form" id="customizeForm">
          <div class="form-grid-2">
            <div class="form-field">
              <label for="editP1">Partner 1 Name</label>
              <input id="editP1" type="text" value="${escapeHTML(config.couple.partnerOne)}" required />
            </div>
            <div class="form-field">
              <label for="editP2">Partner 2 Name</label>
              <input id="editP2" type="text" value="${escapeHTML(config.couple.partnerTwo)}" required />
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-field">
              <label for="editDest">Destination</label>
              <input id="editDest" type="text" value="${escapeHTML(config.couple.destinationShort)}" required />
            </div>
            <div class="form-field">
              <label for="editWa">WhatsApp Number</label>
              <input id="editWa" type="text" value="${escapeHTML(config.rsvp.whatsappNumber)}" placeholder="919876543210" />
            </div>
          </div>
          <div class="form-field">
            <label for="editSub">Cover Subtitle</label>
            <input id="editSub" type="text" value="${escapeHTML(config.couple.subtitle)}" />
          </div>
          <div class="form-field">
            <label for="editDate">Wedding Date &amp; Time</label>
            <input id="editDate" type="datetime-local" value="${escapeHTML(dtVal)}" />
          </div>
          <div class="btn-stack">
            <button type="submit" class="primary-btn">Apply Preview Changes</button>
            <button type="button" class="secondary-btn" id="resetCustomizeBtn">Reset to Default Placeholders</button>
          </div>
        </form>
      `
    });

    modalBody.querySelector("#customizeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const p1 = modalBody.querySelector("#editP1").value.trim().toUpperCase();
      const p2 = modalBody.querySelector("#editP2").value.trim().toUpperCase();
      const dest = modalBody.querySelector("#editDest").value.trim();
      const wa = modalBody.querySelector("#editWa").value.trim();
      const sub = modalBody.querySelector("#editSub").value.trim();
      const dt = modalBody.querySelector("#editDate").value;

      const overrides = {
        partnerOne: p1 || baseConfig.couple.partnerOne,
        partnerTwo: p2 || baseConfig.couple.partnerTwo,
        monogram: `${(p1 || "S")[0]}&${(p2 || "M")[0]}`,
        destinationShort: dest || baseConfig.couple.destinationShort,
        whatsappNumber: wa || baseConfig.rsvp.whatsappNumber,
        subtitle: sub || baseConfig.couple.subtitle,
        weddingDateISO: dt ? `${dt}:00+05:30` : baseConfig.weddingDateISO
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
      config = getActiveConfig();
      renderInvitation();
      closeModal();
      showToast("Preview updated! Edit config.js to make permanent.");
    });

    modalBody.querySelector("#resetCustomizeBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      config = getActiveConfig();
      renderInvitation();
      closeModal();
      showToast("Reset to default placeholders");
    });
  }

  // Bind buttons
  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.modal;
      if (type === "map") openMapModal();
      else if (type === "stay") openStayModal();
      else if (type === "travel") openTravelModal();
      else if (type === "gallery") openGalleryModal(0);
    });
  });

  $("openRsvpBtn").addEventListener("click", openRsvpModal);
  $("openCalendarBtn").addEventListener("click", () => openCalendarModal());
  $("openWishBtn").addEventListener("click", openWishModal);
  customizeToggle.addEventListener("click", openCustomizeModal);

  const rsvpPol = $("rsvpPolaroid");
  const openRsvpPhoto = () => openGalleryModal(1);
  rsvpPol.addEventListener("click", openRsvpPhoto);
  rsvpPol.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openRsvpPhoto();
    }
  });

  const proScrap = $("proScrapbookCard");
  if (proScrap) {
    const openScrap = () => openGalleryModal(3);
    proScrap.addEventListener("click", openScrap);
    proScrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openScrap();
      }
    });
  }

  // IntersectionObserver for smooth reveals
  function observeReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // ==========================================================================
  // 10. INTERACTIVE GOLD-FOIL "SAVE THE DATE" SCRATCH CARD
  // ==========================================================================
  function initScratchCard() {
    const sc = $("scratchCanvas");
    const skipBtn = $("revealDateBtn");
    if (!sc) return;
    const sctx = sc.getContext("2d");
    let scratching = false;
    let revealed = false;
    let strokes = 0;

    function paintGoldFoil() {
      const w = sc.width;
      const h = sc.height;
      const grad = sctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#d8b474");
      grad.addColorStop(0.35, "#f0d49c");
      grad.addColorStop(0.68, "#c2944c");
      grad.addColorStop(1, "#e5c382");
      sctx.globalCompositeOperation = "source-over";
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, w, h);

      // Subtle brushed metallic shimmer lines
      sctx.strokeStyle = "rgba(255, 250, 232, 0.22)";
      sctx.lineWidth = 1;
      for (let i = -h; i < w; i += 14) {
        sctx.beginPath();
        sctx.moveTo(i, 0);
        sctx.lineTo(i + h * 0.5, h);
        sctx.stroke();
      }

      // Prompt etched onto foil
      sctx.fillStyle = "rgba(85, 52, 24, 0.78)";
      sctx.font = "500 15px Montserrat, sans-serif";
      sctx.textAlign = "center";
      sctx.fillText("✦  SCRATCH HERE TO REVEAL OUR DATE  ✦", w / 2, h / 2 + 5);
    }

    function revealAll() {
      if (revealed) return;
      revealed = true;
      sc.classList.add("revealed");
      if (skipBtn) skipBtn.classList.add("hidden");
      const rect = sc.getBoundingClientRect();
      burstPetals(rect.left + rect.width / 2, rect.top + rect.height / 2, 46);
      const dtText = config.saveTheDate?.dateLarge || "29 January 2027";
      showToast(`Save the date — ${dtText}!`);
    }

    function scratchAt(clientX, clientY) {
      if (revealed) return;
      const rect = sc.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * sc.width;
      const y = ((clientY - rect.top) / rect.height) * sc.height;
      sctx.globalCompositeOperation = "destination-out";
      sctx.beginPath();
      sctx.arc(x, y, 28, 0, Math.PI * 2);
      sctx.fill();
      strokes++;
      if (strokes % 10 === 0) {
        const data = sctx.getImageData(0, 0, sc.width, sc.height).data;
        let cleared = 0;
        for (let i = 3; i < data.length; i += 64) {
          if (data[i] === 0) cleared++;
        }
        if (cleared / (data.length / 64) > 0.36) revealAll();
      }
    }

    paintGoldFoil();

    sc.addEventListener("pointerdown", (e) => {
      scratching = true;
      sc.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    sc.addEventListener("pointermove", (e) => {
      if (scratching) scratchAt(e.clientX, e.clientY);
    });
    sc.addEventListener("pointerup", () => { scratching = false; });
    sc.addEventListener("pointercancel", () => { scratching = false; });
    if (skipBtn) skipBtn.addEventListener("click", revealAll);
  }

  // Boot
  renderInvitation();
  initScratchCard();
})();
