document.addEventListener('DOMContentLoaded', () => {
  const envelopeOverlay = document.getElementById('envelopeOverlay');
  const openInviteBtn = document.getElementById('openInviteBtn');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const bgMusic = document.getElementById('bgMusic');
  const floatingControls = document.getElementById('floatingControls');
  const musicToggle = document.getElementById('musicToggle');
  const iconMusicOn = musicToggle.querySelector('.icon-music-on');
  const iconMusicOff = musicToggle.querySelector('.icon-music-off');

  let isOpened = false;

  // 1. Open Envelope Handler
  function openEnvelope() {
    if (isOpened) return;
    isOpened = true;

    envelopeOverlay.classList.add('opened');
    document.body.classList.remove('locked');
    floatingControls.classList.add('visible');
    floatingControls.setAttribute('aria-hidden', 'false');

    // Play background music from the reference video
    if (bgMusic) {
      bgMusic.volume = 0.75;
      bgMusic.play().then(() => {
        iconMusicOn.classList.remove('hidden');
        iconMusicOff.classList.add('hidden');
      }).catch(() => {
        iconMusicOn.classList.add('hidden');
        iconMusicOff.classList.remove('hidden');
      });
    }

    setTimeout(checkScrollReveal, 400);
  }

  openInviteBtn.addEventListener('click', openEnvelope);
  waxSealBtn.addEventListener('click', openEnvelope);
  waxSealBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  // 2. Music Toggle Handler
  musicToggle.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play();
      iconMusicOn.classList.remove('hidden');
      iconMusicOff.classList.add('hidden');
    } else {
      bgMusic.pause();
      iconMusicOn.classList.add('hidden');
      iconMusicOff.classList.remove('hidden');
    }
  });

  // 3. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => observer.observe(el));

  function checkScrollReveal() {
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add('in-view');
      }
    });
  }

  // 4. Floating Golden Sparkles & Lotus Petals Canvas
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 20;
      this.size = Math.random() * 2.6 + 1;
      this.speedY = -(Math.random() * 0.45 + 0.15);
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.65 + 0.2;
      this.pulseSpeed = Math.random() * 0.02 + 0.008;
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.isPetal = Math.random() > 0.78;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.pulsePhase) * 0.2;
      this.pulsePhase += this.pulseSpeed;

      if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset(false);
      }
    }

    draw() {
      const currentAlpha = this.alpha * (0.65 + 0.35 * Math.sin(this.pulsePhase));
      ctx.save();
      ctx.translate(this.x, this.y);

      if (this.isPetal) {
        ctx.rotate(this.pulsePhase * 0.3);
        ctx.fillStyle = `rgba(245, 185, 210, ${currentAlpha * 0.65})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 1.8, this.size * 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size * 2.5);
        grad.addColorStop(0, `rgba(255, 245, 200, ${currentAlpha})`);
        grad.addColorStop(0.5, `rgba(232, 195, 116, ${currentAlpha * 0.6})`);
        grad.addColorStop(1, 'rgba(232, 195, 116, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  for (let i = 0; i < 42; i++) {
    particles.push(new Particle());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // =========================================================================
  // 5. SECRET OWNER MODE (?edit=true) & GUEST SHAREABLE URL (?invite=...)
  // =========================================================================
  const editToggle = document.getElementById('editToggle');
  const customizerModal = document.getElementById('customizerModal');
  const closeCustomizer = document.getElementById('closeCustomizer');
  const customizerForm = document.getElementById('customizerForm');
  const resetDefaultsBtn = document.getElementById('resetDefaultsBtn');
  const copyShareLinkBtn = document.getElementById('copyShareLinkBtn');
  const shareStatus = document.getElementById('shareStatus');
  const venueMapLink = document.getElementById('venueMapLink');
  const qrImage = document.getElementById('qrImage');

  const DEFAULT_DATA = {
    brideName: 'Ananya',
    groomName: 'Raghav',
    groomParents: 'Mr. Suresh Kumar & Mrs. Meena Suresh',
    brideParents: 'Mr. Rajesh Sharma & Mrs. Kavita Sharma',
    event1: 'Haldi | 15 May 2027 | 10:00 AM',
    event2: 'Mehendi | 15 May 2027 | 4:00 PM',
    event3: 'Sangeet | 15 May 2027 | 7:00 PM',
    event4: 'Wedding | 16 May 2027 | 3:00 PM',
    ceremonyDay: 'SUNDAY',
    ceremonyDateNum: '16',
    ceremonyMonthYear: 'MAY 2027',
    ceremonyTime: '3:00 PM',
    venueName: 'The Windsong Estate Wedding Center',
    venueCity: 'Bangalore, Karnataka',
    mapUrl: 'https://maps.google.com/?q=The+Windsong+Estate+Wedding+Center+Bangalore'
  };

  // UTF-8 safe base64 encode/decode for URL parameter `?invite=...`
  function encodeInviteData(obj) {
    const jsonStr = JSON.stringify(obj);
    return btoa(encodeURIComponent(jsonStr));
  }

  function decodeInviteData(encoded) {
    try {
      const jsonStr = decodeURIComponent(atob(encoded));
      return JSON.parse(jsonStr);
    } catch (e) {
      return null;
    }
  }

  function applyInvitationData(data) {
    const setField = (field, val) => {
      document.querySelectorAll(`[data-field="${field}"]`).forEach((el) => {
        el.innerHTML = val.replace(/\n/g, '<br/>');
      });
    };

    setField('brideName', data.brideName);
    setField('groomName', data.groomName);
    setField('envBride', data.brideName);
    setField('envGroom', data.groomName);
    setField('groomParents', data.groomParents.replace(' & ', ' &amp;<br/>'));
    setField('brideParents', data.brideParents.replace(' & ', ' &amp;<br/>'));

    // Apply 4 festivity events (Format: "Title | Date | Time")
    ['1', '2', '3', '4'].forEach((num) => {
      const raw = data[`event${num}`];
      if (raw) {
        const parts = raw.split('|').map((s) => s.trim());
        if (parts[0]) setField(`event${num}Title`, parts[0]);
        if (parts[1]) setField(`event${num}Date`, parts[1]);
        if (parts[2]) setField(`event${num}Time`, parts[2]);
      }
    });

    setField('ceremonyDay', data.ceremonyDay);
    setField('ceremonyDateNum', data.ceremonyDateNum);
    setField('ceremonyMonthYear', data.ceremonyMonthYear.replace(' ', '<br/>'));
    setField('ceremonyTime', data.ceremonyTime);
    setField('venueName', data.venueName.replace(' Estate ', ' Estate<br/>'));
    setField('venueCity', data.venueCity);

    if (data.mapUrl) {
      venueMapLink.href = data.mapUrl;
      qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=f5d98e&bgcolor=331f4a&data=${encodeURIComponent(data.mapUrl)}`;
    }

    document.title = `The Wedding of ${data.brideName} & ${data.groomName} | Royal Invitation`;
  }

  function populateForm(data) {
    Object.keys(data).forEach((k) => {
      if (customizerForm.elements[k]) {
        customizerForm.elements[k].value = data[k];
      }
    });
  }

  function getFormDataObject() {
    const formData = new FormData(customizerForm);
    const updated = {};
    formData.forEach((value, key) => {
      updated[key] = value.toString().trim();
    });
    return updated;
  }

  // Check URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const isOwnerEditMode = urlParams.get('edit') === 'true' || urlParams.get('admin') === 'true';
  const encodedInvite = urlParams.get('invite');

  // Show Pencil Button ONLY when ?edit=true (or ?admin=true) is in the URL
  if (isOwnerEditMode) {
    editToggle.classList.remove('hidden');
  }

  // Priority 1: If URL has `?invite=...`, load the exact shared data for all guests
  if (encodedInvite) {
    const decoded = decodeInviteData(encodedInvite);
    if (decoded) {
      const merged = { ...DEFAULT_DATA, ...decoded };
      applyInvitationData(merged);
      populateForm(merged);
    }
  } else {
    // Priority 2: If owner saved draft in localStorage
    const saved = localStorage.getItem('weddingInviteData');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const merged = { ...DEFAULT_DATA, ...parsed };
        applyInvitationData(merged);
        populateForm(merged);
      } catch (e) {
        console.error(e);
      }
    }
  }

  editToggle.addEventListener('click', () => {
    shareStatus.classList.add('hidden');
    customizerModal.classList.remove('hidden');
  });

  closeCustomizer.addEventListener('click', () => {
    customizerModal.classList.add('hidden');
  });

  customizerModal.addEventListener('click', (e) => {
    if (e.target === customizerModal) {
      customizerModal.classList.add('hidden');
    }
  });

  // Preview Changes button
  customizerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const updated = getFormDataObject();
    localStorage.setItem('weddingInviteData', JSON.stringify(updated));
    applyInvitationData({ ...DEFAULT_DATA, ...updated });
    shareStatus.textContent = 'Preview updated! Click "Copy Guest Share Link" when ready to share.';
    shareStatus.classList.remove('hidden');
  });

  // Copy Guest Share Link (Encodes all custom details into a clean guest URL without ?edit=true)
  copyShareLinkBtn.addEventListener('click', async () => {
    const updated = getFormDataObject();
    localStorage.setItem('weddingInviteData', JSON.stringify(updated));
    applyInvitationData({ ...DEFAULT_DATA, ...updated });

    const encoded = encodeInviteData(updated);
    const guestUrl = `${window.location.origin}${window.location.pathname}?invite=${encoded}`;

    try {
      await navigator.clipboard.writeText(guestUrl);
      shareStatus.innerHTML = '<strong>Guest Share Link Copied!</strong><br/>Anyone opening this link will see your customized details (and will NOT see the edit button).';
      shareStatus.classList.remove('hidden');
    } catch (err) {
      prompt('Copy this Guest Share Link:', guestUrl);
    }
  });

  resetDefaultsBtn.addEventListener('click', () => {
    localStorage.removeItem('weddingInviteData');
    applyInvitationData(DEFAULT_DATA);
    populateForm(DEFAULT_DATA);
    customizerModal.classList.add('hidden');
  });
});
