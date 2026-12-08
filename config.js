/**
 * ============================================================================
 * COASTAL WEDDING E-INVITATION — SINGLE CONFIGURATION FILE
 * ============================================================================
 * Edit ANY placeholder text, date, venue, event, WhatsApp number, or photo
 * below. Every section on the website updates automatically!
 */

window.WEDDING_CONFIG = {
  // 1. COUPLE & COVER DETAILS (Placeholders — replace with your details)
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

  // 2. MAIN WEDDING DATE & TIME (Drives the Live Countdown Timer)
  // Format: YYYY-MM-DDTHH:MM:SS+05:30 (IST)
  weddingDateISO: "2027-02-18T17:30:00+05:30",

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

  // 4. THE CELEBRATIONS (Scrapbook Polaroids + 5-Event Timeline)
  celebrations: {
    kicker: "A FEW DAYS · A LIFETIME OF MEMORIES",
    headingPrefix: "THE",
    headingScript: "Celebrations",
    subline: "LOVE • LAUGHTER • GOOD COMPANY",

    // Left-column tilted scrapbook Polaroids (swap with your own photos anytime!)
    polaroids: [
      {
        image: "assets/coastal/polaroid-magic.jpg",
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

    // Right-column vertical event itinerary
    // Icons: "cocktail", "mehendi", "sangeet", "rings", "brunch"
    events: [
      {
        day: "16",
        monthYear: "FEB 2027",
        icon: "cocktail",
        title: "WELCOME DINNER",
        tagline: "Sunset sips & coastal conversations",
        time: "6:30 PM Onwards",
        venue: "The Ocean's Deck",
        dressCode: "Breezy Resort Chic",
        startUTC: "20270216T130000Z",
        endUTC: "20270216T170000Z"
      },
      {
        day: "17",
        monthYear: "FEB 2027",
        icon: "mehendi",
        title: "MEHENDI",
        tagline: "Colours of Love",
        time: "12:00 PM Onwards",
        venue: "Garden Pavilion",
        dressCode: "Pastels & Florals",
        startUTC: "20270217T063000Z",
        endUTC: "20270217T103000Z"
      },
      {
        day: "17",
        monthYear: "FEB 2027",
        icon: "sangeet",
        title: "SANGEET",
        tagline: "Music Brings Us Closer",
        time: "7:30 PM Onwards",
        venue: "Ocean Pavilion",
        dressCode: "Indo-Western Glam",
        startUTC: "20270217T140000Z",
        endUTC: "20270217T180000Z"
      },
      {
        day: "18",
        monthYear: "FEB 2027",
        icon: "rings",
        title: "THE WEDDING",
        tagline: "Two Souls, One Horizon",
        time: "5:30 PM Onwards",
        venue: "Beachfront Mandap",
        dressCode: "Traditional Elegance",
        startUTC: "20270218T120000Z",
        endUTC: "20270218T163000Z"
      },
      {
        day: "19",
        monthYear: "FEB 2027",
        icon: "brunch",
        title: "FAREWELL BRUNCH",
        tagline: "Until the Next Adventure",
        time: "11:00 AM Onwards",
        venue: "The Veranda",
        dressCode: "Whites & Coastal Linen",
        startUTC: "20270219T053000Z",
        endUTC: "20270219T090000Z"
      }
    ]
  },

  // 5. DESTINATION BANNER & LOGISTICS (MAP • STAY • TRAVEL • GALLERY)
  banner: {
    image: "assets/coastal/beach-dinner.jpg",
    caption: "Good People Make the Best Destination"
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
      { image: "assets/coastal/polaroid-magic.jpg", caption: "More than a Wedding, A Week of Magic" },
      { image: "assets/coastal/polaroid-bonfire.jpg", caption: "Good Food, Good People" },
      { image: "assets/coastal/polaroid-coconut.jpg", caption: "Sun, Sea & Celebration" },
      { image: "assets/coastal/beach-dinner.jpg", caption: "Good People Make the Best Destination" },
      { image: "assets/coastal/wedding-celebration.jpg", caption: "Grateful for the people who make life beautiful" }
    ]
  },

  // 6. RSVP & INTERACTIVE FOOTER
  rsvp: {
    polaroidImage: "assets/coastal/wedding-celebration.jpg",
    polaroidCaption: "Grateful for the people who make life beautiful",
    thankYouLine: "THANK YOU FOR BEING A PART OF OUR STORY",
    heading: "PLEASE RSVP",
    subline: "YOUR PRESENCE MAKES OUR CELEBRATION EVEN MORE SPECIAL",
    deadline: "Kindly respond by 15 January 2027",

    // Replace with your real WhatsApp number (country code + digits, no + or spaces)
    whatsappNumber: "919876543210",
    defaultWhatsAppGreeting: "Warmest congratulations on your wedding!",

    // Main Wedding Calendar Event details
    calendarTitle: "Sanket & Meera's Wedding — Goa",
    calendarDescription: "Join us by the sea to celebrate the wedding of Sanket & Meera! Three days of love, music, and coastal magic in South Goa.",
    calendarStartUTC: "20270216T130000Z",
    calendarEndUTC: "20270219T090000Z"
  },

  // 7. BACKGROUND MUSIC (Reuses assets/bg-music.mp4 already in this repo)
  music: {
    src: "assets/bg-music.mp4",
    volume: 0.42
  },

  // 8. FULL-BLEED WIDESCREEN BACKDROP ARTWORK
  assets: {
    heroMandapCouple: "assets/coastal/hero-mandap-couple.jpg",
    storyBg: "assets/coastal/story-bg.jpg",
    celebrationsBg: "assets/coastal/celebrations-bg.jpg",
    rsvpBg: "assets/coastal/rsvp-bg.jpg"
  }
};
