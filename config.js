/**
 * ============================================================================
 * COASTAL WEDDING E-INVITATION — v5 DYNAMIC CANVA ELEMENTS EDITION
 * ============================================================================
 * Built on v3's beloved full-bleed widescreen layout + razor-sharp Bride & Groom
 * Hero, elevated with independent animated Canva floral layers, swaying glowing
 * lanterns, interactive Gold-Foil Scratch Card, expandable ceremony color
 * palettes, gliding editorial marquee, cursor stardust & 60fps petal canvas.
 *
 * Edit ANY placeholder below — every section updates automatically!
 */

window.WEDDING_CONFIG = {
  version: "v5-dynamic-elements-pro",

  // 1. COUPLE & COVER DETAILS (Placeholders — edit anytime)
  couple: {
    partnerOne: "SANKET",
    partnerTwo: "MEERA",
    connector: "and",
    monogram: "S&M",
    subtitle: "A CELEBRATION OF LOVE BY THE SEA",
    heroQuote: "Two souls, different paths — one timeless horizon by the sea.",
    destinationShort: "Goa",
    destinationGreeting: "See you in Goa",
    destinationSignoff: "SEE YOU IN GOA!",
    familiesLine: "With love & blessings from both our families"
  },

  // 2. MAIN WEDDING DATE & TIME (Drives Live Countdown + Scratch Reveal)
  weddingDateISO: "2027-02-18T17:30:00+05:30",
  saveTheDate: {
    kicker: "SCRATCH THE GOLD FOIL TO REVEAL",
    dayName: "Thursday",
    dateLarge: "18 February 2027",
    locationLine: "Beachfront Mandap · South Goa",
    celebrationNote: "Festivities begin Tuesday, 16 February at sunset"
  },

  // 3. OUR STORY SECTION
  story: {
    heading: "Our story",
    paragraphs: [
      "What began as a chance conversation over coffee slowly turned into our favourite adventure — filled with quiet sunsets, endless laughter, and a thousand little moments that felt like home.",
      "Now, surrounded by the people who have shaped our lives, we are ready to begin our forever by the ocean breeze. Pack your warmest smiles — we cannot wait to celebrate under the palms with you."
    ],
    highlights: [
      { icon: "waves", label: "By the Sea" },
      { icon: "palm", label: "Goa Palms" },
      { icon: "sun", label: "Golden Sunsets" },
      { icon: "camera", label: "Timeless Memories" },
      { icon: "plane", label: "Coastal Escape" },
      { icon: "toast", label: "Cheers to Forever" }
    ]
  },

  // 4. THE CELEBRATIONS (Interactive Polaroids + Expandable 5-Event Timeline)
  celebrations: {
    kicker: "A FEW DAYS · A LIFETIME OF MEMORIES",
    headingPrefix: "THE",
    headingScript: "Celebrations",
    subline: "LOVE • LAUGHTER • GOOD COMPANY",

    // Left-column 3D magnetic Polaroids (mix of Canva Pro + sharp coastal art)
    polaroids: [
      {
        image: "assets/canva-pro/pro-canopy-sunset.jpg",
        caption: "More than a Wedding, A Week of Magic",
        tilt: "-3.2deg"
      },
      {
        image: "assets/coastal/polaroid-bonfire.jpg",
        caption: "Good Food, Good People",
        tilt: "2.6deg"
      },
      {
        image: "assets/coastal/polaroid-coconut.jpg",
        caption: "Sun, Sea & Celebration",
        tilt: "-2.1deg"
      }
    ],

    // Right-column expandable 5-event itinerary with Dress Code Swatches
    events: [
      {
        dayKey: "16",
        dayLabel: "Day 1 · 16 Feb",
        day: "16",
        monthYear: "FEB 2027",
        icon: "cocktail",
        title: "WELCOME DINNER",
        tagline: "Sunset sips & coastal conversations",
        time: "6:30 PM Onwards",
        venue: "The Ocean's Deck",
        dressCode: "Breezy Resort Chic",
        dressNote: "Flowing silhouettes, linen shirts, coastal sand & coral tones.",
        palette: ["#F5E6D3", "#E8B4A0", "#7EA8A6", "#D98A6C"],
        startISO: "2027-02-16T18:30:00+05:30",
        startUTC: "20270216T130000Z",
        endUTC: "20270216T170000Z"
      },
      {
        dayKey: "17",
        dayLabel: "Day 2 · 17 Feb",
        day: "17",
        monthYear: "FEB 2027",
        icon: "mehendi",
        title: "MEHENDI",
        tagline: "Colours of Love",
        time: "12:00 PM Onwards",
        venue: "Garden Pavilion",
        dressCode: "Pastels & Florals",
        dressNote: "Playful prints, sunlit marigold, mint sage, and soft blush.",
        palette: ["#F3C969", "#A8C3A4", "#F2C6C2", "#FAF1DF"],
        startISO: "2027-02-17T12:00:00+05:30",
        startUTC: "20270217T063000Z",
        endUTC: "20270217T103000Z"
      },
      {
        dayKey: "17",
        dayLabel: "Day 2 · 17 Feb",
        day: "17",
        monthYear: "FEB 2027",
        icon: "sangeet",
        title: "SANGEET",
        tagline: "Music Brings Us Closer",
        time: "7:30 PM Onwards",
        venue: "Ocean Pavilion",
        dressCode: "Indo-Western Glam",
        dressNote: "Jewel tones, metallic shimmer, and dancing shoes ready.",
        palette: ["#7B2D3B", "#C8A055", "#243B4A", "#E6C9A8"],
        startISO: "2027-02-17T19:30:00+05:30",
        startUTC: "20270217T140000Z",
        endUTC: "20270217T180000Z"
      },
      {
        dayKey: "18",
        dayLabel: "Day 3 · 18 Feb",
        day: "18",
        monthYear: "FEB 2027",
        icon: "rings",
        title: "THE WEDDING",
        tagline: "Two Souls, One Horizon",
        time: "5:30 PM Onwards",
        venue: "Beachfront Mandap",
        dressCode: "Traditional Indian Elegance",
        dressNote: "Rich silks, warm ivories, soft blush, crimson, and antique gold.",
        palette: ["#9A3F4B", "#D9B372", "#F7E7DA", "#E3B8B0"],
        startISO: "2027-02-18T17:30:00+05:30",
        startUTC: "20270218T120000Z",
        endUTC: "20270218T163000Z"
      },
      {
        dayKey: "19",
        dayLabel: "Day 4 · 19 Feb",
        day: "19",
        monthYear: "FEB 2027",
        icon: "brunch",
        title: "FAREWELL BRUNCH",
        tagline: "Until the Next Adventure",
        time: "11:00 AM Onwards",
        venue: "The Veranda",
        dressCode: "Whites & Coastal Linen",
        dressNote: "Crisp whites, warm beige, sunglasses, and relaxed seaside ease.",
        palette: ["#FFFFFF", "#F4EAD9", "#D7C3A8", "#89A7A7"],
        startISO: "2027-02-19T11:00:00+05:30",
        startUTC: "20270219T053000Z",
        endUTC: "20270219T090000Z"
      }
    ]
  },

  // 5. DESTINATION BANNER & LOGISTICS
  banner: {
    image: "assets/coastal/beach-dinner.jpg",
    caption: "Good People Make the Best Destination",
    subTag: "BENAULIM BEACHFRONT · SOUTH GOA"
  },

  logistics: {
    venueName: "Sea Breeze Beachfront Resort, South Goa",
    venueAddress: "Benaulim Coastal Road, Salcete, South Goa 403716, India",
    mapsUrl: "https://maps.google.com/?q=Benaulim+Beach+South+Goa",
    mapsEmbedUrl: "https://www.google.com/maps?q=Benaulim+Beach,+South+Goa&output=embed",

    stay: [
      {
        name: "Sea Breeze Beachfront Resort (Main Venue)",
        note: "Ocean-view suites and garden villas reserved under our wedding block. Check-in begins 16 Feb at 2:00 PM.",
        tag: "Host Property"
      },
      {
        name: "Palm Cove Boutique Suites",
        note: "5 minutes from the beachfront mandap with complimentary shuttle transfers before every celebration.",
        tag: "Partner Stay"
      }
    ],

    travel: [
      {
        mode: "By Air — Dabolim Airport (GOI)",
        detail: "Approx. 45 minutes by car to South Goa. Our hospitality desk will greet arriving guests."
      },
      {
        mode: "By Air — Manohar International (GOX)",
        detail: "Approx. 90 minutes via coastal highway. Pre-arranged wedding cabs available upon RSVP."
      },
      {
        mode: "By Rail — Madgaon Junction (MAO)",
        detail: "20 minutes from the resort with direct taxi connectivity."
      }
    ],

    gallery: [
      { image: "assets/coastal/hero-mandap-couple.jpg", caption: "Beachfront Mandap — Where Forever Begins" },
      { image: "assets/canva-pro/pro-canopy-sunset.jpg", caption: "Jasmine & Rose Sunset Mandap Canopy" },
      { image: "assets/coastal/polaroid-bonfire.jpg", caption: "Good Food, Good People — Twilight Bonfire" },
      { image: "assets/coastal/polaroid-coconut.jpg", caption: "Sun, Sea & Celebration" },
      { image: "assets/coastal/beach-dinner.jpg", caption: "Good People Make the Best Destination" },
      { image: "assets/canva-pro/pro-scrapbook-panel.jpg", caption: "Celebrations Scrapbook Moments" }
    ]
  },

  // 6. INITIAL WARM WISHES
  initialWishes: [
    {
      name: "Aarav & Priya",
      relation: "Friends from Pune",
      message: "Counting down the days to Goa! Wishing you both a lifetime of ocean sunsets and laughter."
    },
    {
      name: "Kaka & Kaku",
      relation: "Family Blessings",
      message: "May your new journey together always be filled with warmth, joy, and togetherness."
    },
    {
      name: "Rohan & Sneha",
      relation: "College Squad",
      message: "Sangeet dance steps are ready — cannot wait to celebrate with you two by the sea!"
    }
  ],

  // 7. RSVP & FOOTER
  rsvp: {
    polaroidImage: "assets/canva-pro/pro-story-umbrella.jpg",
    polaroidCaption: "Grateful for the people who make life beautiful",
    thankYouLine: "THANK YOU FOR BEING A PART OF OUR STORY",
    heading: "PLEASE RSVP",
    subline: "YOUR PRESENCE MAKES OUR CELEBRATION EVEN MORE SPECIAL",
    deadline: "Kindly respond by 15 January 2027",

    whatsappNumber: "919876543210",
    defaultWhatsAppGreeting: "Warmest congratulations on your wedding!",

    calendarTitle: "Sanket & Meera's Wedding — Goa",
    calendarDescription: "Join us by the sea to celebrate the wedding of Sanket & Meera! Four days of love, music, and coastal magic in South Goa.",
    calendarStartUTC: "20270216T130000Z",
    calendarEndUTC: "20270219T090000Z"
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
