/**
 * ============================================================================
 * COASTAL WEDDING E-INVITATION — INTERACTIVE ENGINE
 * ============================================================================
 */
(() => {
  "use strict";

  const STORAGE_KEY = "coastal_wedding_overrides_v1";
  const baseConfig = window.WEDDING_CONFIG;
  if (!baseConfig) return;

  // Deep clone + apply optional local preview overrides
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
        if (saved.mapsUrl) cfg.logistics.mapsUrl = saved.mapsUrl;
      }
    } catch (_) {
      // Ignore storage issues
    }
    return cfg;
  }

  let config = getActiveConfig();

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

  const bgMusic = $("bgMusic");
  const musicToggle = $("musicToggle");
  const customizeToggle = $("customizeToggle");
  const dreamyVeil = $("dreamyVeil");
  const scrollProgress = $("scrollProgress");
  const modalBackdrop = $("modalBackdrop");
  const modalClose = $("modalClose");
  const modalKicker = $("modalKicker");
  const modalTitle = $("modalTitle");
  const modalBody = $("modalBody");
  const toastEl = $("toast");

  let toastTimer = null;
  let countdownInterval = null;
  let galleryIndex = 0;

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
  // HYDRATE PAGE FROM CONFIG
  // ==========================================================================
  function renderInvitation() {
    const { couple, story, celebrations, banner, logistics, rsvp, assets, music } = config;

    // Document title
    document.title = `${couple.partnerOne} & ${couple.partnerTwo} — ${couple.subtitle}`;

    // Hero
    $("heroFamilies").textContent = couple.familiesLine;
    $("partnerOne").textContent = couple.partnerOne;
    $("partnerConnector").textContent = couple.connector;
    $("partnerTwo").textContent = couple.partnerTwo;
    $("heroSubtitle").textContent = couple.subtitle;
    $("heroQuote").textContent = couple.heroQuote;

    if (assets?.heroMandapCouple) {
      $("heroBackdrop").style.backgroundImage = `url('${assets.heroMandapCouple}')`;
    }
    if (assets?.storyBg) {
      $("storyBg").style.backgroundImage = `url('${assets.storyBg}')`;
    }
    if (assets?.celebrationsBg) {
      $("celebrationsBg").style.backgroundImage = `url('${assets.celebrationsBg}')`;
    }
    if (assets?.rsvpBg) {
      $("rsvpBg").style.backgroundImage = `url('${assets.rsvpBg}')`;
    }

    // Story
    $("storyHeading").textContent = story.heading;
    $("storyParagraphs").innerHTML = story.paragraphs
      .map((p) => `<p>${escapeHTML(p)}</p>`)
      .join("");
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

    // Celebrations Header
    $("celKicker").textContent = celebrations.kicker;
    $("celPrefix").textContent = celebrations.headingPrefix;
    $("celScript").textContent = celebrations.headingScript;
    $("celSubline").textContent = celebrations.subline;

    // Left Column: Polaroid Scrapbook
    $("polaroidColumn").innerHTML = celebrations.polaroids
      .map((pol, idx) => {
        const galleryIdx = Math.min(idx + 1, logistics.gallery.length - 1);
        return `
        <figure class="polaroid-card reveal" style="--tilt:${escapeHTML(pol.tilt || "-2deg")}" data-gallery-idx="${galleryIdx}" tabindex="0" role="button" aria-label="View ${escapeHTML(pol.caption)}">
          <div class="polaroid-img-wrap">
            <img src="${escapeHTML(pol.image)}" alt="${escapeHTML(pol.caption)}" loading="lazy" />
          </div>
          <figcaption class="polaroid-caption">${escapeHTML(pol.caption)}</figcaption>
        </figure>`;
      })
      .join("");

    // Right Column: 5-Event Timeline
    $("timelineColumn").innerHTML = celebrations.events
      .map(
        (ev, idx) => `
        <article class="event-row reveal">
          <div class="event-date">
            <span class="event-day">${escapeHTML(ev.day)}</span>
            <span class="event-month">${escapeHTML(ev.monthYear)}</span>
          </div>
          <div class="event-icon-box" aria-hidden="true">
            ${EVENT_ICONS[ev.icon] || EVENT_ICONS.rings}
          </div>
          <div class="event-info">
            <h3 class="event-title">${escapeHTML(ev.title)}</h3>
            <p class="event-tagline">${escapeHTML(ev.tagline)}</p>
            <p class="event-meta">${escapeHTML(ev.time)} &middot; ${escapeHTML(ev.venue)}</p>
            <div class="event-footer-row">
              ${ev.dressCode ? `<span class="event-dress">${escapeHTML(ev.dressCode)}</span>` : ""}
              <button type="button" class="event-cal-mini" data-event-cal="${idx}">+ Calendar</button>
            </div>
          </div>
        </article>`
      )
      .join("");

    // Destination Banner & Signoff
    $("bannerImage").src = banner.image;
    $("bannerCaption").textContent = banner.caption;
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

    // Music source
    if (music?.src && bgMusic.getAttribute("src") !== music.src) {
      bgMusic.src = music.src;
      bgMusic.volume = music.volume ?? 0.42;
    }

    // Bind dynamic clicks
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
  }

  // ==========================================================================
  // LIVE COUNTDOWN TIMER
  // ==========================================================================
  function startCountdown() {
    clearInterval(countdownInterval);
    const targetMs = new Date(config.weddingDateISO).getTime();

    function tick() {
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      $("cdDays").textContent = String(days).padStart(2, "0");
      $("cdHours").textContent = String(hours).padStart(2, "0");
      $("cdMins").textContent = String(mins).padStart(2, "0");
      $("cdSecs").textContent = String(secs).padStart(2, "0");
    }

    tick();
    countdownInterval = setInterval(tick, 1000);
  }

  // ==========================================================================
  // MUSIC CONTROLS
  // ==========================================================================
  function updateMusicIcon(isPlaying) {
    const iconOn = musicToggle.querySelector(".icon-music-on");
    const iconOff = musicToggle.querySelector(".icon-music-off");
    iconOn.classList.toggle("hidden", !isPlaying);
    iconOff.classList.toggle("hidden", isPlaying);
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

  // Start showing "music off" icon until user taps to enable audio
  updateMusicIcon(false);

  // ==========================================================================
  // HERO "CLICK HERE" DREAMY CROSS-FADE TRANSITION
  // ==========================================================================
  $("enterInviteBtn").addEventListener("click", () => {
    dreamyVeil.classList.add("active");
    tryPlayMusic();

    setTimeout(() => {
      $("story").scrollIntoView({ behavior: "instant", block: "start" });
      requestAnimationFrame(() => {
        dreamyVeil.classList.remove("active");
      });
    }, 440);
  });

  // ==========================================================================
  // MODAL FRAMEWORK
  // ==========================================================================
  function openModal({ kicker, title, html }) {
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

  // --- MAP MODAL ---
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

  // --- STAY MODAL ---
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

  // --- TRAVEL MODAL ---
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

  // --- GALLERY LIGHTBOX MODAL ---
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
      title: "Coastal Gallery",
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

  // --- WHATSAPP RSVP MODAL ---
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
      window.open(waUrl, "_blank", "noopener,noreferrer");
      closeModal();
      showToast("Opening WhatsApp with your RSVP");
    });
  }

  // --- CALENDAR MODAL ---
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

  // --- OWNER QUICK CUSTOMIZE MODAL ---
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

  // ==========================================================================
  // BIND STATIC BUTTONS & SCROLL EFFECTS
  // ==========================================================================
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
  customizeToggle.addEventListener("click", openCustomizeModal);

  const rsvpPol = $("rsvpPolaroid");
  const openRsvpPhoto = () => openGalleryModal(config.logistics.gallery.length - 1);
  rsvpPol.addEventListener("click", openRsvpPhoto);
  rsvpPol.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openRsvpPhoto();
    }
  });

  // Scroll Progress Bar
  window.addEventListener(
    "scroll",
    () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    },
    { passive: true }
  );

  // IntersectionObserver for smooth editorial reveal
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // Boot
  renderInvitation();
})();
