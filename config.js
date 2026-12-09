/**
 * ============================================================================
 * WEDDING E-INVITATION — KRISHNA SADADEKAR & RASHMI SWAMY
 * ============================================================================
 * Edit any detail below — every section on the website updates automatically!
 */

window.WEDDING_CONFIG = {
  version: "v5-krishna-rashmi",

  // 1. COUPLE & COVER DETAILS
  couple: {
    partnerOne: "KRISHNA",
    partnerTwo: "RASHMI",
    partnerOneFull: "Krishna Sadadekar",
    partnerTwoFull: "Rashmi Swamy",
    connector: "and",
    monogram: "K&R",
    subtitle: "A CELEBRATION OF LOVE & TOGETHERNESS",
    dateRangeText: "28 – 29 JANUARY 2027",
    heroQuote: "Two souls, two families — one beautiful forever filled with love and blessings.",
    destinationShort: "Ambernath",
    destinationGreeting: "See you in Ambernath",
    destinationSignoff: "SEE YOU IN AMBERNATH!",
    familiesLine: "With the blessings of our elders & both families · Sadadekar & Swamy"
  },

  // 2. MAIN WEDDING DATE & TIME (Drives Live Countdown + Scratch Reveal)
  // Friday, 29 January 2027 at 12:30 PM IST
  weddingDateISO: "2027-01-29T12:30:00+05:30",
  saveTheDate: {
    kicker: "SCRATCH THE GOLD FOIL TO REVEAL",
    dayName: "Friday",
    dateLarge: "29 January 2027",
    locationLine: "12:30 PM · Rotary Club Hall, Ambernath",
    celebrationNote: "Mehndi & Haldi begin Thursday, 28 January 2027"
  },

  // 3. OUR STORY SECTION
  story: {
    heading: "Our story",
    paragraphs: [
      "What began as a warm connection soon blossomed into our favourite journey — filled with laughter, understanding, and countless little moments that felt effortlessly like home.",
      "Now, with the love and blessings of the Sadadekar and Swamy families, we joyfully invite you to celebrate the beginning of our forever together in Ambernath."
    ],
    highlights: [
      { icon: "waves", label: "Two Hearts" },
      { icon: "palm", label: "Warm Blessings" },
      { icon: "sun", label: "Haldi & Joy" },
      { icon: "camera", label: "Timeless Memories" },
      { icon: "plane", label: "Family Gathering" },
      { icon: "toast", label: "Cheers to Forever" }
    ]
  },

  // 4. THE CELEBRATIONS (28 Jan: Mehndi & Haldi · 29 Jan: Wedding & Reception)
  celebrations: {
    kicker: "TWO DAYS · A LIFETIME OF MEMORIES",
    headingPrefix: "THE",
    headingScript: "Celebrations",
    subline: "LOVE • LAUGHTER • BLESSINGS",

    // Left-column 3D magnetic Polaroids (swap anytime with your real couple photos!)
    polaroids: [
      {
        image: "assets/canva-pro/pro-canopy-sunset.jpg",
        caption: "Two Families, One Celebration",
        tilt: "-3.2deg"
      },
      {
        image: "assets/coastal/polaroid-bonfire.jpg",
        caption: "Good Food, Good People",
        tilt: "2.6deg"
      },
      {
        image: "assets/canva-pro/pro-scrapbook-panel.jpg",
        caption: "Rituals, Music & Forever",
        tilt: "-2.1deg"
      }
    ],

    // Right-column expandable itinerary (Update Mehndi/Haldi/Reception times anytime)
    events: [
      {
        dayKey: "28",
        dayLabel: "Day 1 · 28 Jan",
        day: "28",
        monthYear: "JAN 2027",
        icon: "mehendi",
        title: "MEHNDI",
        tagline: "Colours of Love & Tradition",
        time: "11:00 AM Onwards (Time TBC)",
        venue: "Rotary Club Hall, Ambernath",
        dressCode: "Pastels & Florals",
        dressNote: "Vibrant greens, soft blush, floral prints, and festive ease.",
        palette: ["#A8C3A4", "#F2C6C2", "#F3C969", "#FAF1DF"],
        startISO: "2027-01-28T11:00:00+05:30",
        startUTC: "20270128T053000Z",
        endUTC: "20270128T093000Z"
      },
      {
        dayKey: "28",
        dayLabel: "Day 1 · 28 Jan",
        day: "28",
        monthYear: "JAN 2027",
        icon: "haldi",
        title: "HALDI",
        tagline: "Sunlit Turmeric & Joyful Blessings",
        time: "4:00 PM Onwards (Time TBC)",
        venue: "Rotary Club Hall, Ambernath",
        dressCode: "Shades of Yellow & Marigold",
        dressNote: "Bright turmeric yellow, mustard, ivory, and breezy festive wear.",
        palette: ["#F4C430", "#E7A33A", "#FFF3D1", "#D98A6C"],
        startISO: "2027-01-28T16:00:00+05:30",
        startUTC: "20270128T103000Z",
        endUTC: "20270128T140000Z"
      },
      {
        dayKey: "29",
        dayLabel: "Day 2 · 29 Jan",
        day: "29",
        monthYear: "JAN 2027",
        icon: "rings",
        title: "THE WEDDING",
        tagline: "Shubh Muhurat — Two Souls, One Forever",
        time: "12:30 PM",
        venue: "Rotary Club Hall, Ambernath",
        dressCode: "Traditional Indian Elegance",
        dressNote: "Rich silk sarees, kurtas, warm ivory, crimson, and antique gold.",
        palette: ["#9A3F4B", "#D9B372", "#F7E7DA", "#E3B8B0"],
        startISO: "2027-01-29T12:30:00+05:30",
        startUTC: "20270129T070000Z",
        endUTC: "20270129T100000Z"
      },
      {
        dayKey: "29",
        dayLabel: "Day 2 · 29 Jan",
        day: "29",
        monthYear: "JAN 2027",
        icon: "sangeet",
        title: "RECEPTION",
        tagline: "An Evening of Dining, Music & Wishes",
        time: "7:00 PM Onwards (Time TBC)",
        venue: "Rotary Club Hall, Ambernath",
        dressCode: "Evening Festive / Indo-Western",
        dressNote: "Jewel tones, shimmering sarees, bandhgalas, and celebratory warmth.",
        palette: ["#7B2D3B", "#C8A055", "#243B4A", "#E6C9A8"],
        startISO: "2027-01-29T19:00:00+05:30",
        startUTC: "20270129T133000Z",
        endUTC: "20270129T173000Z"
      }
    ]
  },

  // 5. VENUE BANNER & LOGISTICS (Rotary Club Hall, Ambernath)
  banner: {
    image: "assets/coastal/beach-dinner.jpg",
    caption: "Good People Make Every Celebration Unforgettable",
    subTag: "ROTARY CLUB HALL · AMBERNATH, THANE"
  },

  logistics: {
    venueName: "Rotary Club Hall, Ambernath",
    venueAddress: "Rotary Club Hall, Vadavali, Ambernath, Thane - 421501, Maharashtra",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rotary+Club+Hall+Vadavali+Ambernath+Thane+421501+Maharashtra",
    mapsEmbedUrl: "https://www.google.com/maps?q=Rotary+Club+Hall,+Vadavali,+Ambernath,+Maharashtra+421501&output=embed",

    stay: [
      {
        name: "Hotels Near Vadavali & Ambernath West",
        note: "Comfortable guest stays are available within 10–15 minutes of Rotary Club Hall. Reach out via WhatsApp RSVP if you'd like room assistance.",
        tag: "Nearby Stays"
      },
      {
        name: "Kalyan & Ulhasnagar Boutique Hotels",
        note: "15–20 minutes away with smooth cab connectivity to Vadavali, Ambernath.",
        tag: "15 Mins Away"
      }
    ],

    travel: [
      {
        mode: "By Local Train — Ambernath Station (Central Line)",
        detail: "Approx. 10 minutes by auto or cab from Ambernath Railway Station to Rotary Club Hall, Vadavali."
      },
      {
        mode: "By Road — Kalyan–Badlapur Road / Thane",
        detail: "Easy road connectivity from Thane, Kalyan, Navi Mumbai, and Mumbai with venue parking."
      },
      {
        mode: "By Air — Mumbai Airport (BOM / CSMIA)",
        detail: "Approx. 1.5 – 2 hours by cab via Eastern Express Highway / Kalyan."
      }
    ],

    gallery: [
      { image: "assets/coastal/hero-mandap-couple.jpg", caption: "Krishna & Rashmi — Where Forever Begins" },
      { image: "assets/canva-pro/pro-canopy-sunset.jpg", caption: "Floral Canopy & Warm Candlelight" },
      { image: "assets/coastal/polaroid-bonfire.jpg", caption: "Evening Joy & Togetherness" },
      { image: "assets/canva-pro/pro-scrapbook-panel.jpg", caption: "Mehndi, Rituals & Celebration Moments" },
      { image: "assets/coastal/beach-dinner.jpg", caption: "Good People Make Every Celebration Unforgettable" },
      { image: "assets/canva-pro/pro-story-umbrella.jpg", caption: "Grateful for Everyone Joining Us" }
    ]
  },

  // 6. INITIAL WARM WISHES
  initialWishes: [
    {
      name: "Sadadekar Family",
      relation: "Groom's Family",
      message: "Counting down the days to welcome Rashmi into our family — we cannot wait to celebrate with everyone!"
    },
    {
      name: "Swamy Family",
      relation: "Bride's Family",
      message: "Wishing Krishna & Rashmi a lifetime of love, harmony, and endless happiness together."
    },
    {
      name: "Friends Squad",
      relation: "Close Friends",
      message: "Haldi & Reception outfits ready — see you all at Rotary Club Hall, Ambernath!"
    }
  ],

  // 7. RSVP & FOOTER
  rsvp: {
    polaroidImage: "assets/canva-pro/pro-story-umbrella.jpg",
    polaroidCaption: "Grateful for the people who make life beautiful",
    thankYouLine: "THANK YOU FOR BEING A PART OF OUR STORY",
    heading: "PLEASE RSVP",
    subline: "YOUR PRESENCE AND BLESSINGS MAKE OUR CELEBRATION TRULY SPECIAL",
    deadline: "Kindly respond by 20 January 2027",

    // WhatsApp number (+91 7387245688)
    whatsappNumber: "917387245688",
    defaultWhatsAppGreeting: "Warmest congratulations to Krishna & Rashmi!",

    calendarTitle: "Wedding of Krishna Sadadekar & Rashmi Swamy",
    calendarDescription: "Join us to celebrate the wedding of Krishna Sadadekar & Rashmi Swamy at Rotary Club Hall, Vadavali, Ambernath, Thane-421501. Muhurat: 29 Jan 2027 at 12:30 PM.",
    calendarStartUTC: "20270129T070000Z",
    calendarEndUTC: "20270129T163000Z"
  },

  // 8. BACKGROUND MUSIC
  music: {
    src: "assets/bg-music.mp4",
    volume: 0.42
  },

  // 9. FULL-BLEED BACKDROPS & CANVA PRO LAYERS
  assets: {
    heroMandapCouple: "assets/coastal/hero-mandap-couple.jpg",
    gateCanopyBg: "assets/canva-pro/pro-canopy-sunset.jpg",
    storyBg: "assets/coastal/story-bg.jpg",
    celebrationsBg: "assets/coastal/celebrations-bg.jpg",
    rsvpBg: "assets/coastal/rsvp-bg.jpg",
    vineLeft: "assets/coastal/vine-left.png",
    vineRight: "assets/coastal/vine-right.png"
  }
};
