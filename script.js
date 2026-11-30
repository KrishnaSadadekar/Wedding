document.addEventListener('DOMContentLoaded', () => {
  const page1Splash = document.getElementById('page1Splash');
  const page2Invitation = document.getElementById('page2Invitation');
  const openEnvelopeHitbox = document.getElementById('openEnvelopeHitbox');
  const envelopeVideo = document.getElementById('envelopeVideo');
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  const iconMusicOn = musicToggle.querySelector('.icon-music-on');
  const iconMusicOff = musicToggle.querySelector('.icon-music-off');

  // Match Canva's exact video playbackRate (0.75) on Page 1
  if (envelopeVideo) {
    envelopeVideo.playbackRate = 0.75;
    envelopeVideo.play().catch(() => { });
  }

  let isOpened = false;

  function openInvitation(e) {
    if (e) e.preventDefault();
    if (isOpened) return;
    isOpened = true;

    // Fade out Page 1 (Envelope Splash) and show Page 2 (5-Section Scrollable Invitation)
    page1Splash.classList.add('fade-out');

    setTimeout(() => {
      page1Splash.classList.add('hidden-page');
      page2Invitation.classList.remove('hidden-page');
      document.body.classList.remove('splash-active');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 420);

    // Start background music on user tap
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
  }

  if (openEnvelopeHitbox) {
    openEnvelopeHitbox.addEventListener('click', openInvitation);
  }

  // Also allow direct navigation to #page-2 or ?page=2
  if (window.location.hash === '#page-2' || window.location.hash === '#page-0') {
    openInvitation();
  }

  // Music Toggle Handler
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

  // =========================================================================
  // SECRET OWNER MODE (?edit=true) & GUEST SHAREABLE URL (?invite=...)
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
    groomParents: 'Mr. Suresh Kumar &\nMrs. Meena Suresh',
    brideParents: 'Mr. Rajesh Sharma &\nMrs. Kavita Sharma',
    event1: 'Haldi | 15 May 2027 | 10:00 AM',
    event2: 'Mehendi | 15 May 2027 | 4:00 PM',
    event3: 'Sangeet | 15 May 2027 | 7:00 PM',
    event4: 'Wedding | 16 May 2027 | 3:00 PM',
    ceremonyDay: 'SUNDAY',
    ceremonyDateNum: '16',
    ceremonyMonthYear: 'MAY\n2027',
    ceremonyTime: '3:00 PM',
    venueName: 'The Windsong Estate\nWedding Center',
    venueCity: 'Bangalore, Karnataka',
    mapUrl: 'https://maps.google.com/?q=The+Windsong+Estate+Wedding+Center+Bangalore',
    defaultQrSrc: 'assets/media/cf471667d2c5e1978400dc8bbdcbb5d0.png'
  };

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
    setField('groomParents', data.groomParents.replace(' & ', ' &amp;<br/>'));
    setField('brideParents', data.brideParents.replace(' & ', ' &amp;<br/>'));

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

    if (data.mapUrl && venueMapLink && qrImage) {
      venueMapLink.href = data.mapUrl;
      if (data.mapUrl !== DEFAULT_DATA.mapUrl) {
        qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&color=f4d0b0&bgcolor=664c68&data=${encodeURIComponent(data.mapUrl)}`;
      } else {
        qrImage.src = DEFAULT_DATA.defaultQrSrc;
      }
    }

    document.title = `The Wedding of ${data.brideName} & ${data.groomName}`;
  }

  function populateForm(data) {
    Object.keys(data).forEach((k) => {
      if (customizerForm.elements[k]) {
        customizerForm.elements[k].value = data[k].replace(/\n/g, ' ');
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

  const urlParams = new URLSearchParams(window.location.search);
  const isOwnerEditMode = urlParams.get('edit') === 'true' || urlParams.get('admin') === 'true';
  const encodedInvite = urlParams.get('invite');

  if (isOwnerEditMode) {
    editToggle.classList.remove('hidden');
  }

  if (encodedInvite) {
    const decoded = decodeInviteData(encodedInvite);
    if (decoded) {
      const merged = { ...DEFAULT_DATA, ...decoded };
      applyInvitationData(merged);
      populateForm(merged);
    }
  } else {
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

  customizerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const updated = getFormDataObject();
    localStorage.setItem('weddingInviteData', JSON.stringify(updated));
    applyInvitationData({ ...DEFAULT_DATA, ...updated });
    shareStatus.textContent = 'Preview updated! Click "Copy Guest Share Link" when ready to share.';
    shareStatus.classList.remove('hidden');
  });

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
