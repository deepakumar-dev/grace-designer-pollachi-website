/* ==========================================================================
   Grace Designer Pollachi — Single Source of Business Data
   --------------------------------------------------------------------------
   Edit this file to update phone numbers, prices, hours, branches, forms,
   photos, and gallery items across every page of the website at once.
   ========================================================================== */

window.SITE_DATA = {
  // Core Brand Identity
  businessName: "Grace Designer Pollachi",
  tagline: "Elegance Tailored for You.",
  establishedYear: "2026",
  branchStatusNote: "New branch established in 2026",
  ownerName: "Mrs. Mariya B",
  ownerRole: "Owner and Lead Designer",
  // Leave empty until ready to display; hidden automatically while empty.
  ownerExperienceYears: "",
  speciality: "Aari work and machine embroidery with professional finishing.",
  customersServed:
    "Women of all ages, including brides, working women and college girls, and anyone who loves designer wear and fancy collections.",

  // Site URL (used for canonical tags, Open Graph, JSON-LD, and sitemap)
  siteUrl: "https://ais-pre-ocnoq74bapp73l2asmpvx6-716016613484.asia-northeast1.run.app",

  // Phone & WhatsApp Numbers (Main number always shown first)
  phones: {
    main: {
      label: "Main",
      display: "9025637652",
      tel: "+919025637652",
      wa: "919025637652"
    },
    secondary: {
      label: "Secondary",
      display: "6383499219",
      tel: "+916383499219",
      wa: "916383499219"
    }
  },
  email: "gracedesignerpollachi401@gmail.com",
  defaultWhatsAppMessage:
    "Hello Grace Designer Pollachi, I am interested in your tailoring services. Could you please share the details?",

  // Social Profiles
  social: {
    instagram: "https://www.instagram.com/grace_designer_pollachi",
    instagramHandle: "@grace_designer_pollachi",
    youtube: "https://youtube.com/@gracedesignerpollachi?si=iOodMQ8wDlI5KMEd",
    youtubeHandle: "@gracedesignerpollachi"
  },

  // Review Links (Buttons stay hidden while URLs are empty)
  reviewLinks: {
    googleReviewUrl: "",
    justdialReviewUrl: ""
  },

  // Customer Testimonials (Empty for now — hidden while empty)
  // Entry format: { name: "FirstName I.", message: "Short feedback", service: "Optional service name" }
  testimonials: [],

  // Enquiry Form Configuration (Web3Forms)
  formEndpoint: "https://api.web3forms.com/submit",
  formAccessKey: "39e6e1d5-a1be-4ac1-b06f-da06dc412323",

  // Shop Address & Map
  showAddress: true,
  address: {
    lines: [
      "No. 5, Mahalakshmi Nagar, Kovai Road, Jeeva Nagar, NH 83,",
      "KTM Bike Showroom Backside, Vadakkipalayam Pirivu,",
      "Pollachi, Coimbatore District, Tamil Nadu – 642002."
    ],
    shortLine:
      "No. 5, Mahalakshmi Nagar, Kovai Road, Jeeva Nagar, NH 83, KTM Bike Showroom Backside, Vadakkipalayam Pirivu, Pollachi – 642002",
    street:
      "No. 5, Mahalakshmi Nagar, Kovai Road, Jeeva Nagar, NH 83, KTM Bike Showroom Backside, Vadakkipalayam Pirivu",
    locality: "Vadakkipalayam Pirivu",
    landmark: "KTM Bike Showroom Backside",
    city: "Pollachi",
    state: "Tamil Nadu",
    postalCode: "642002",
    country: "IN"
  },
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=No.+5+Mahalakshmi+Nagar+Kovai+Road+Jeeva+Nagar+NH+83+Vadakkipalayam+Pirivu+Pollachi+642002",

  // Photo Placeholder Behaviour
  // Set to false once you no longer want "Photo to be added" labels on empty slots.
  showPlaceholderLabels: true,

  // Logo Paths (Gracefully falls back to typographic wordmark if image is missing)
  logo: {
    header: "images/logo-192.png",
    full: "images/logo-512.webp",
    alt: "Grace Designer Pollachi logo"
  },

  // Hero & Page Background Photos + Video Bands
  heroBackgroundImage: "images/hero/hero-bg.jpeg",
  servicesBackgroundImage: "images/shop/services-bg.jpeg",
  reviewsBackgroundImage: "images/shop/reviews-bg.jpeg",
  shopBackgroundImage: "images/shop/shop-bg.jpeg",
  classesBackgroundImage: "images/shop/classes-bg.jpeg",
  customOrdersBackgroundImage: "images/shop/custom-orders-bg.jpeg?v=2",
  galleryBackgroundImage: "images/shop/gallery-bg.jpeg",
  aboutBackgroundImage: "images/shop/about-bg.jpeg?v=2",
  heroVideo: "videos/hero-stitching.mp4",
  heroVideoPoster: "videos/hero-poster.webp",
  craftVideo: "videos/craft-cutting.mp4",
  craftPoster: "videos/craft-poster.webp",
  classesVideo: "videos/classes-hands.mp4",
  classesPoster: "videos/classes-poster.webp",
  ctaVideo: "videos/cta-tape.mp4",
  ctaPoster: "videos/cta-poster.webp",

  // Hero Photo Slot (4:3 aspect ratio)
  // Copy image to images/hero/hero-01.webp and set file: "images/hero/hero-01.webp"
  heroPhoto: {
    file: "",
    plannedFile: "images/hero/hero-01.webp",
    alt: "Custom bridal blouse and Aari embroidery work at Grace Designer Pollachi",
    width: 1200,
    height: 900
  },

  // Owner Photo Slot (4:5 aspect ratio)
  ownerPhoto: {
    file: "images/owner/owner-at-machine.jpeg",
    plannedFile: "images/owner/owner-at-machine.webp",
    caption: "Mrs. Mariya B, Owner and Lead Designer",
    alt: "Mrs. Mariya B, Owner and Lead Designer at Grace Designer Pollachi",
    width: 800,
    height: 1000
  },

  // Shop Photos Strip (5 slots, 3:2 aspect ratio — strip hidden while all files are empty)
  shopPhotos: [
    {
      file: "",
      plannedFile: "images/shop/shop-01.webp",
      title: "Grace Designer Pollachi studio exterior",
      alt: "Front view of Grace Designer Pollachi tailoring studio",
      width: 900,
      height: 600
    },
    {
      file: "",
      plannedFile: "images/shop/shop-02.webp",
      title: "Aari work frame station",
      alt: "Aari embroidery stand and craft workspace inside the studio",
      width: 900,
      height: 600
    },
    {
      file: "",
      plannedFile: "images/shop/shop-03.webp",
      title: "Stitching and finishing studio",
      alt: "Tailoring and machine embroidery workspace at Grace Designer Pollachi",
      width: 900,
      height: 600
    },
    {
      file: "",
      plannedFile: "images/shop/shop-04.webp",
      title: "Boutique sarees and dress collection",
      alt: "Silk sarees, cotton sarees and chudidhar display inside the shop",
      width: 900,
      height: 600
    },
    {
      file: "",
      plannedFile: "images/shop/shop-05.webp",
      title: "Consultation and measurement area",
      alt: "Customer design consultation and measurement desk at Grace Designer Pollachi",
      width: 900,
      height: 600
    }
  ],

  // Optional Classes Photo Slot (3:2 aspect ratio — hidden while file is empty)
  classesPhoto: {
    file: "",
    plannedFile: "images/shop/classes-01.webp",
    alt: "Hands-on women's tailoring class session at Grace Designer Pollachi",
    width: 900,
    height: 600
  },

  // Shared Price Note
  priceNote: "Starting prices per piece. Final price depends on design, cloth and products.",

  // Tailoring & Design Services (12 services with exact starting prices)
  services: [
    {
      id: "blouse-stitching",
      name: "Blouse stitching",
      startingPrice: 130,
      priceDisplay: "₹130",
      featured: true,
      icon: "needle",
      photo: "images/services/blouse-stitching.jpg?v=4",
      description:
        "Well-fitted everyday and occasion blouses tailored to your measurements and preferred neckline."
    },
    {
      id: "bridal-blouse",
      name: "Bridal blouse",
      startingPrice: 2000,
      priceDisplay: "₹2,000",
      featured: true,
      icon: "dress",
      photo: "images/services/bridal-blouse.jpg?v=3",
      description:
        "Custom bridal blouses thoughtfully shaped and finished for weddings and festive ceremonies."
    },
    {
      id: "aari-maggam-handwork",
      name: "Aari / maggam handwork",
      startingPrice: 2000,
      priceDisplay: "₹2,000",
      featured: true,
      icon: "needle",
      photo: "images/services/aari-maggam-handwork.jpg?v=3",
      description:
        "Detailed Aari and maggam handwork crafted with neat, professional finishing for bridal and festive wear."
    },
    {
      id: "chudidhar-salwar-kurti",
      name: "Chudidhar / salwar / kurti stitching",
      startingPrice: 450,
      priceDisplay: "₹450",
      featured: true,
      icon: "scissors",
      photo: "images/services/chudidhar-salwar-kurti.jpg?v=3",
      description:
        "Comfortable, tailored fits for daily wear, office wear, college outfits, and special occasions."
    },
    {
      id: "lehenga-half-saree",
      name: "Lehenga / half saree",
      startingPrice: 700,
      priceDisplay: "₹700",
      featured: false,
      icon: "dress",
      photo: "images/services/lehenga-half-saree.jpg?v=3",
      description:
        "Custom-stitched lehengas and traditional half sarees proportioned neatly for graceful drape and comfort."
    },
    {
      id: "gowns-western-dresses",
      name: "Gowns / western dresses",
      startingPrice: 900,
      priceDisplay: "₹900",
      featured: false,
      icon: "dress",
      photo: "images/services/gowns-western-dresses.jpg?v=3",
      description:
        "Tailored gowns and western silhouettes made to suit your measurements and occasion."
    },
    {
      id: "saree-fall-pico",
      name: "Saree fall and pico",
      startingPrice: 100,
      priceDisplay: "₹100",
      featured: false,
      icon: "needle",
      photo: "images/services/saree-fall-pico.jpg?v=3",
      description:
        "Neat saree fall attachment and edge pico finishing so your sarees are ready to drape."
    },
    {
      id: "alterations",
      name: "Alterations",
      startingPrice: 30,
      priceDisplay: "₹30",
      featured: false,
      icon: "tape",
      photo: "images/services/alterations.jpg?v=3",
      description:
        "All types of garment alterations, resizing, and rework for a comfortable, clean fit."
    },
    {
      id: "embroidery-handwork",
      name: "Embroidery / handwork",
      startingPrice: 350,
      priceDisplay: "₹350",
      featured: false,
      icon: "needle",
      photo: "images/services/embroidery-handwork.jpg?v=3",
      description:
        "Machine embroidery and decorative handwork accents tailored to complement your outfit."
    },
    {
      id: "kidswear",
      name: "Kidswear",
      startingPrice: 450,
      priceDisplay: "₹450",
      featured: false,
      icon: "dress",
      photo: "images/services/kidswear.jpg?v=3",
      description:
        "Custom-stitched festive and everyday outfits designed carefully for children."
    },
    {
      id: "custom-dress-designing",
      name: "Custom dress designing",
      startingPrice: 300,
      priceDisplay: "₹300",
      featured: false,
      icon: "tape",
      photo: "images/services/custom-dress-designing.jpg?v=3",
      description:
        "Personal design planning and pattern guidance from your reference idea to finished piece."
    },
    {
      id: "ready-made-clothing",
      name: "Ready-made clothing",
      startingPrice: 500,
      priceDisplay: "₹500",
      featured: false,
      icon: "dress",
      photo: "images/services/ready-made-clothing.jpg?v=3",
      description:
        "Ready-to-wear boutique selections available directly at our Pollachi studio."
    }
  ],

  // Shop Collection (Sold in the shop)
  shopCollection: [
    {
      id: "silk-sarees",
      name: "Silk sarees",
      startingPrice: 450,
      priceDisplay: "₹450",
      photo: "images/shop/silk-sarees.jpeg",
      description: "Curated silk and festive sarees with matching blouse pieces available in store."
    },
    {
      id: "cotton-sarees",
      name: "Cotton sarees",
      startingPrice: 350,
      priceDisplay: "₹350",
      photo: "images/shop/cotton-sarees.jpeg",
      description: "Breathable cotton sarees with blouse in classic and everyday prints stocked in store."
    },
    {
      id: "shop-chudidhar",
      name: "Chudidhar",
      startingPrice: 750,
      priceDisplay: "₹750",
      photo: "images/shop/chudidhar.jpeg",
      description: "Ready-to-choose chudidhar sets and embroidered suit materials available at the boutique."
    },
    {
      id: "nighties",
      name: "Nighties",
      startingPrice: 400,
      priceDisplay: "₹400",
      photo: "images/shop/nighties.jpeg",
      description: "Comfortable 100% cotton everyday nighties stocked in store across classic patterns."
    },
    {
      id: "inskirts",
      name: "Inskirts",
      startingPrice: 200,
      priceDisplay: "₹200",
      photo: "images/shop/inskirts.jpeg",
      description: "Neatly stitched embroidered and plain inskirts available in store to pair with your sarees."
    }
  ],

  // Tailoring Classes
  classes: {
    title: "Tailoring Classes in Pollachi",
    intro:
      "Learn practical women's tailoring in person at our Pollachi studio. Taught personally by owner and lead designer Mrs. Mariya B, our hands-on sessions welcome beginners and advanced learners alike.",
    contactMessage: "Contact us for class details, fees and batch timings.",
    highlights: [
      "Beginners tailoring foundations",
      "Advanced garment stitching",
      "Special Chudidhar stitching class",
      "Special blouse stitching class"
    ],
    facts: [
      { label: "Format", value: "In-person only at the shop, hands-on teaching" },
      { label: "Instructor", value: "Taught by the owner, Mrs. Mariya B" },
      { label: "Eligibility", value: "Open to everyone — beginners and advanced learners" },
      { label: "Focus", value: "Tailoring essentials, Chudidhar, and blouse stitching" }
    ],
    // Leave empty until ready to publish; hidden automatically while empty.
    classFee: "",
    classDuration: "",
    classTimings: "",
    certificateNote: ""
  },

  // Tape-Measure Order Steps (4 Steps)
  processSteps: [
    {
      number: "01",
      title: "Enquire",
      description:
        "Message us on WhatsApp, call either studio number, or walk right into the shop — no appointment needed."
    },
    {
      number: "02",
      title: "Share your design & visit for measurements",
      description:
        "Bring a reference photo and your fabric, or let us arrange the materials. Measurements are taken at the shop."
    },
    {
      number: "03",
      title: "Stitching",
      description:
        "Normal orders are usually ready within 2 days and bridal or heavy work usually within one week, depending on design and workload."
    },
    {
      number: "04",
      title: "Pick-up or courier",
      description:
        "Collect from the shop, request nearby courier, or receive delivery anywhere across Tamil Nadu by courier."
    }
  ],

  // Order Policies & What to Bring
  policies: [
    {
      title: "Walk-ins & Measurements",
      text: "Walk-ins are welcome with no appointment needed for now. Measurements are taken in person at the shop."
    },
    {
      title: "Turnaround & Urgent Orders",
      text: "Normal orders are usually completed within 2 days. Bridal and heavy Aari or embroidery work is usually completed within one week. Timelines always depend on design and workload. Urgent orders are accepted."
    },
    {
      title: "Cloth & Materials",
      text: "You can bring your own cloth, or we can arrange the required materials for your order."
    },
    {
      title: "Payments & Advance",
      text: "Advance payment is optional — pay an advance or pay after the work is completed. Cash and UPI only. No card payments."
    },
    {
      title: "Alterations & Cancellations",
      text: "We handle all types of alterations and rework. Cancellations are accepted; please contact us for any change or cancellation."
    },
    {
      title: "Pickup & Tamil Nadu Courier",
      text: "Collect directly from the shop. Home pickup is available within about 5 km of the shop, and courier service is available for nearby requests as well as across Tamil Nadu."
    }
  ],

  // Frequently Asked Questions (Grounded strictly in verified facts)
  faq: [
    {
      question: "Do I need an appointment before visiting the shop?",
      answer:
        "No appointment is needed for now. Walk-ins are welcome during opening hours, or you can message us on WhatsApp before coming."
    },
    {
      question: "How long does stitching usually take?",
      answer:
        "A normal order is usually ready within 2 days, and bridal or heavy work is usually ready within one week, depending on design and workload. Urgent orders are also accepted — please call or message us to check."
    },
    {
      question: "Should I bring my own cloth, or do you provide materials?",
      answer:
        "Both options are available. You may bring your own cloth, or we can arrange the materials for your garment."
    },
    {
      question: "What payment methods do you accept, and is advance required?",
      answer:
        "Advance payment is optional — you can pay an advance or pay after the work is completed. We accept Cash and UPI only (no card payments)."
    },
    {
      question: "Do you offer home pickup or courier delivery across Tamil Nadu?",
      answer:
        "Yes. We offer home pickup within about 5 km of the shop, courier for nearby locations on request, and courier delivery for customers outside the 5 km radius across Tamil Nadu."
    },
    {
      question: "Can I request alterations, rework, or changes after placing an order?",
      answer:
        "Yes. We do all types of alterations and rework, and cancellations are accepted. Please contact us as soon as possible for any change or cancellation."
    },
    {
      question: "Who teaches the tailoring classes, and how do I get batch details?",
      answer:
        "Classes are taught in person by owner Mrs. Mariya B with hands-on guidance at the shop. Contact us on WhatsApp or call us for class details, fees and batch timings."
    }
  ],

  // Opening Hours
  hours: {
    rows: [
      { days: [1, 2, 3, 4, 5, 6], label: "Monday – Saturday", time: "8:30 AM – 8:00 PM" },
      { days: [0], label: "Sunday", time: "2:00 PM – 7:00 PM" }
    ],
    schema: ["Mo-Sa 08:30-20:00", "Su 14:00-19:00"],
    holidayPolicy: "No fixed weekly holiday and no lunch break.",
    festivalNote: "The shop may close on some festival days. Please call to confirm."
  },

  // Studio Locations
  branches: [
    { name: "Vadakkipalayam Pirivu, Pollachi", note: "Main studio" },
    { name: "Mahalingapuram, Pollachi", note: "Branch" },
    { name: "Near A.M.S. School, Pollachi", note: "Branch" }
  ],
  otherBranchesLine: "Other branches: Mahalingapuram, Pollachi | Near A.M.S. School, Pollachi",
  serviceArea:
    "Home pickup within about 5 km of the shop; courier for customers outside that radius; service across Tamil Nadu by courier.",

  // Lookbook Gallery (36 photo slots across 6 categories)
  gallery: [
    // Bridal blouse (6)
    {
      file: "images/gallery/bridal-blouse-01.jpeg",
      plannedFile: "images/gallery/bridal-blouse-01.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 01",
      alt: "Magenta silk bridal blouse with lotus cutout back and diagonal gold bead sleeve work at Grace Designer Pollachi",
      aspect: "landscape",
      width: 1200,
      height: 800
    },
    {
      file: "images/gallery/bridal-blouse-02.jpeg",
      plannedFile: "images/gallery/bridal-blouse-02.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 02",
      alt: "Deep maroon silk bridal blouse with gold jhumka Aari sleeve detailing and bell tassels",
      aspect: "landscape",
      width: 1200,
      height: 800
    },
    {
      file: "images/gallery/bridal-blouse-03.jpeg?v=2",
      plannedFile: "images/gallery/bridal-blouse-03.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 03",
      alt: "Flat-lay rani pink silk bridal blouse featuring diamond grid stone Aari sleeves, paisley cuffs, pearl neckline, and silk ball tassels",
      aspect: "landscape",
      width: 1200,
      height: 805
    },
    {
      file: "images/gallery/bridal-blouse-04.jpeg",
      plannedFile: "images/gallery/bridal-blouse-04.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 04",
      alt: "Emerald green silk bridal blouse with beaded sweetheart neckline and gold zari sleeves",
      aspect: "landscape",
      width: 1200,
      height: 800
    },
    {
      file: "images/gallery/bridal-blouse-05.jpeg",
      plannedFile: "images/gallery/bridal-blouse-05.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 05",
      alt: "Royal crimson red silk bridal blouse with pearl-beaded sweetheart neckline and antique gold zari embroidered sleeves at Grace Designer Pollachi",
      aspect: "landscape",
      width: 1200,
      height: 805
    },
    {
      file: "images/gallery/bridal-blouse-06.jpeg?v=2",
      plannedFile: "images/gallery/bridal-blouse-06.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 06",
      alt: "Royal midnight navy-blue Kanchipuram silk bridal blouse with square pot-neck peacock zardosi back and gold kasu coin maggam sleeves",
      aspect: "landscape",
      width: 1200,
      height: 805
    },

    // Aari work (6)
    {
      file: "images/gallery/aari-work-01.jpeg",
      plannedFile: "images/gallery/aari-work-01.webp",
      category: "Aari work",
      title: "Aari Handwork 01",
      alt: "Peacock-teal silk blouse back piece with delicate gold bead and stone floral Aari neckline embroidery at Grace Designer Pollachi",
      aspect: "landscape",
      width: 1200,
      height: 918
    },
    {
      file: "images/gallery/aari-work-02.jpeg?v=2",
      plannedFile: "images/gallery/aari-work-02.webp",
      category: "Aari work",
      title: "Aari Handwork 02",
      alt: "Royal purple silk blouse sleeves featuring gold zari brocade border, scalloped bead edging, and kolam Aari motifs",
      aspect: "landscape",
      width: 1200,
      height: 805
    },
    {
      file: "images/gallery/aari-work-03.jpeg",
      plannedFile: "images/gallery/aari-work-03.webp",
      category: "Aari work",
      title: "Aari Handwork 03",
      alt: "Bright red silk fabric with gold floral sprig Aari border finishing and scattered four-bead buttis",
      aspect: "landscape",
      width: 1200,
      height: 800
    },
    {
      file: "images/gallery/aari-work-04.jpeg",
      plannedFile: "images/gallery/aari-work-04.webp",
      category: "Aari work",
      title: "Aari Handwork 04",
      alt: "Rich magenta silk blouse sleeve with ornate floral vine gold zari and stone Aari work above a paisley border",
      aspect: "landscape",
      width: 1200,
      height: 800
    },
    {
      file: "images/gallery/aari-work-05.jpeg?v=2",
      plannedFile: "images/gallery/aari-work-05.webp",
      category: "Aari work",
      title: "Aari Handwork 05",
      alt: "Pastel pista-green raw silk blouse piece with silver-gold cutdana, white pearl, and pink French-knot floral Aari V-neckline embroidery",
      aspect: "landscape",
      width: 1200,
      height: 805
    },
    {
      file: "images/gallery/aari-work-06.jpeg?v=3",
      plannedFile: "images/gallery/aari-work-06.webp",
      category: "Aari work",
      title: "Aari Handwork 06",
      alt: "Deep maroon silk Aari embroidery in wooden hoop on white backdrop showing antique gold 3D zardosi floral vines and pearl neckline work",
      aspect: "landscape",
      width: 1200,
      height: 805
    },

    // Blouses (6)
    {
      file: "images/gallery/blouses-01.jpeg",
      plannedFile: "images/gallery/blouses-01.webp",
      category: "Blouses",
      title: "Designer Blouse 01",
      alt: "Deep wine silk saree blouse featuring mustard-yellow scalloped neckline with pearl accents and silver brocade sleeves at Grace Designer Pollachi",
      aspect: "portrait",
      width: 688,
      height: 695
    },
    {
      file: "images/gallery/blouses-02.jpeg",
      plannedFile: "images/gallery/blouses-02.webp",
      category: "Blouses",
      title: "Designer Blouse 02",
      alt: "Royal blue silk sweetheart-neck blouse with puff sleeves, green floral zari borders, and scalloped shoulder trim",
      aspect: "landscape",
      width: 1200,
      height: 805
    },
    {
      file: "images/gallery/blouses-03.jpeg",
      plannedFile: "images/gallery/blouses-03.webp",
      category: "Blouses",
      title: "Designer Blouse 03",
      alt: "Peacock-teal gold brocade silk blouse accented with magenta zari waist and sleeve borders finished with potli buttons",
      aspect: "landscape",
      width: 1200,
      height: 800
    },
    {
      file: "images/gallery/blouses-04.jpeg",
      plannedFile: "images/gallery/blouses-04.webp",
      category: "Blouses",
      title: "Designer Blouse 04",
      alt: "Magenta striped silk saree blouse tailored with deep purple scalloped neckline and puff sleeve cuff contrast trim",
      aspect: "portrait",
      width: 688,
      height: 915
    },
    {
      file: "images/gallery/blouses-05.jpeg?v=2",
      plannedFile: "images/gallery/blouses-05.webp",
      category: "Blouses",
      title: "Designer Blouse 05",
      alt: "Lavender-lilac and antique copper-gold Kanchipuram silk blouse featuring high collar oval keyhole back with covered silk buttons",
      aspect: "landscape",
      width: 1200,
      height: 805
    },
    {
      file: "images/gallery/blouses-06.jpeg?v=2",
      plannedFile: "images/gallery/blouses-06.webp",
      category: "Blouses",
      title: "Designer Blouse 06",
      alt: "Temple-gold and coral-red silk saree blouse with matka back neckline, geometric gold tissue patchwork, green piping, and pleated sleeves",
      aspect: "landscape",
      width: 1200,
      height: 805
    },

    // Kurti and chudidhar (6)
    {
      file: "images/gallery/kurti-chudidhar-01.jpeg",
      plannedFile: "images/gallery/kurti-chudidhar-01.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 01",
      alt: "Royal blue woven-butti kurti with sweetheart neckline paired with mint-green pleated bottom and floral dupatta at Grace Designer Pollachi",
      aspect: "portrait",
      width: 1097,
      height: 1200
    },
    {
      file: "images/gallery/kurti-chudidhar-02.jpeg",
      plannedFile: "images/gallery/kurti-chudidhar-02.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 02",
      alt: "Crimson red custom stitched chudidhar with scalloped neckline and hem, beige contrast cuffs and pants, and tasseled beige dupatta",
      aspect: "portrait",
      width: 1097,
      height: 1200
    },
    {
      file: "images/gallery/kurti-chudidhar-03.jpeg",
      plannedFile: "images/gallery/kurti-chudidhar-03.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 03",
      alt: "Rani pink custom tailored chudidhar featuring deep scalloped neckline, emerald-teal contrast cuffs, and matching silk dupatta",
      aspect: "portrait",
      width: 1097,
      height: 1200
    },
    {
      file: "images/gallery/kurti-chudidhar-04.jpeg",
      plannedFile: "images/gallery/kurti-chudidhar-04.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 04",
      alt: "Deep forest green gold-leaf butti chudidhar with triple teardrop cutout neckline, beadwork accents, and champagne silk dupatta",
      aspect: "portrait",
      width: 1115,
      height: 1200
    },
    {
      file: "images/gallery/kurti-chudidhar-05.jpeg",
      plannedFile: "images/gallery/kurti-chudidhar-05.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 05",
      alt: "Mustard-gold woven-butti silk kurti with sweetheart neckline paired with deep maroon pleated skirt hem and Kalamkari floral dupatta",
      aspect: "portrait",
      width: 896,
      height: 1200
    },
    {
      file: "images/gallery/kurti-chudidhar-06.jpeg?v=4",
      plannedFile: "images/gallery/kurti-chudidhar-06.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 06",
      alt: "Pastel peach-pink Chanderi silk straight chudidhar suit with mirror-work yoke, lace cuffs, and floral organza dupatta against a warm cream and sage boutique wall",
      aspect: "portrait",
      width: 896,
      height: 1200
    },

    // Lehenga and half saree (6)
    {
      file: "images/gallery/lehenga-half-saree-01.jpeg",
      plannedFile: "images/gallery/lehenga-half-saree-01.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 01",
      alt: "Powder-blue tissue silk pleated half saree with gold zari sleeves and skirt border paired with charcoal scalloped embroidered voni at Grace Designer Pollachi",
      aspect: "portrait",
      width: 670,
      height: 1200
    },
    {
      file: "images/gallery/lehenga-half-saree-02.jpeg",
      plannedFile: "images/gallery/lehenga-half-saree-02.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 02",
      alt: "Lavender silk half saree with gold zari sleeves and skirt border, matching gold hip belt, and black sequined voni drape",
      aspect: "portrait",
      width: 670,
      height: 1200
    },
    {
      file: "images/gallery/lehenga-half-saree-03.jpeg",
      plannedFile: "images/gallery/lehenga-half-saree-03.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 03",
      alt: "Coral-orange floral brocade pleated lehenga with turquoise border paired with emerald-teal Aari blouse and scalloped orange voni",
      aspect: "portrait",
      width: 670,
      height: 1200
    },
    {
      file: "images/gallery/lehenga-half-saree-04.jpeg",
      plannedFile: "images/gallery/lehenga-half-saree-04.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 04",
      alt: "Rose-pink pleated tissue silk half saree with gold zari sleeves and skirt border paired with sage-green scalloped embroidered voni",
      aspect: "portrait",
      width: 630,
      height: 1150
    },
    {
      file: "images/gallery/lehenga-half-saree-05.jpeg",
      plannedFile: "images/gallery/lehenga-half-saree-05.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 05",
      alt: "Ivory-cream tissue silk pleated half saree with antique gold zari sleeves and border styled with ruby-red sequined voni drape",
      aspect: "portrait",
      width: 896,
      height: 1200
    },
    {
      file: "images/gallery/lehenga-half-saree-06.jpeg?v=2",
      plannedFile: "images/gallery/lehenga-half-saree-06.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 06",
      alt: "Canary-yellow pleated Kanchipuram silk half saree with bottle-green peacock zari temple border, brocade blouse, and gold-scalloped green voni",
      aspect: "portrait",
      width: 896,
      height: 1200
    },

    // Kidswear (6)
    {
      file: "images/gallery/kidswear-01.jpeg",
      plannedFile: "images/gallery/kidswear-01.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 01",
      alt: "Mustard yellow pleated silk pattu pavadai paired with purple gold-zari paisley border blouse and tassels at Grace Designer Pollachi",
      aspect: "landscape",
      width: 1200,
      height: 900
    },
    {
      file: "images/gallery/kidswear-02.jpeg",
      plannedFile: "images/gallery/kidswear-02.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 02",
      alt: "Royal blue and peacock-teal brocade silk kids pattu frock with beaded Aari sweetheart bodice and bow shoulder straps",
      aspect: "landscape",
      width: 1200,
      height: 1097
    },
    {
      file: "images/gallery/kidswear-03.jpeg",
      plannedFile: "images/gallery/kidswear-03.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 03",
      alt: "Red and deep maroon checkered silk kids pattu frock featuring scalloped neckline, gold floral motifs, and zari border",
      aspect: "landscape",
      width: 1200,
      height: 1097
    },
    {
      file: "images/gallery/kidswear-04.jpeg",
      plannedFile: "images/gallery/kidswear-04.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 04",
      alt: "Emerald green pleated silk pattu pavadai with mango paisley gold zari border paired with beaded coral-pink sleeveless blouse and silk tassels",
      aspect: "landscape",
      width: 1200,
      height: 896
    },
    {
      file: "images/gallery/kidswear-05.jpeg",
      plannedFile: "images/gallery/kidswear-05.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 05",
      alt: "Rani-pink silk bodice with gold bead Aari sweetheart neckline paired with lime-green gold brocade pleated kids frock and shoulder bows",
      aspect: "landscape",
      width: 1200,
      height: 896
    },
    {
      file: "images/gallery/kidswear-06.jpeg",
      plannedFile: "images/gallery/kidswear-06.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 06",
      alt: "Close-up stitching detail of purple gold-zari paisley kids blouse back, handmade tassels, and crisp pleated mustard silk pattu pavadai",
      aspect: "landscape",
      width: 1040,
      height: 780
    }
  ],

  // Attribution
  credit: "Website by Deepa Kumar M"
};
