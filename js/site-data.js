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
    youtube: "https://www.youtube.com/@gracedesigner-401",
    youtubeHandle: "@gracedesigner-401"
  },

  // Review Links (Buttons stay hidden while URLs are empty)
  reviewLinks: {
    googleReviewUrl: "",
    justdialReviewUrl: ""
  },

  // Customer Testimonials (Empty for now — hidden while empty)
  // Entry format: { name: "FirstName I.", message: "Short feedback", service: "Optional service name" }
  testimonials: [],

  // Enquiry Form Configuration (e.g., Web3Forms)
  // Replace "TO_CONFIRM_FORM_KEY" with your Web3Forms access key when ready.
  formEndpoint: "https://api.web3forms.com/submit",
  formAccessKey: "TO_CONFIRM_FORM_KEY",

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
      photo: "images/services/blouse-stitching.jpg?v=2",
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
      photo: "images/services/bridal-blouse.jpg?v=2",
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
      photo: "images/services/aari-maggam-handwork.jpg?v=2",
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
      photo: "images/services/chudidhar-salwar-kurti.jpg?v=2",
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
      photo: "images/services/lehenga-half-saree.jpg?v=2",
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
      photo: "images/services/gowns-western-dresses.jpg?v=2",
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
      photo: "images/services/saree-fall-pico.jpg?v=2",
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
      photo: "images/services/alterations.jpg?v=2",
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
      photo: "images/services/embroidery-handwork.jpg?v=2",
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
      photo: "images/services/kidswear.jpg?v=2",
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
      photo: "images/services/custom-dress-designing.jpg?v=2",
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
      photo: "images/services/ready-made-clothing.jpg?v=2",
      description:
        "Ready-to-wear boutique selections available directly at our Pollachi studio."
    }
  ],

  // Shop Collection (Sold in the shop)
  shopCollection: [
    {
      id: "silk-sarees",
      name: "Silk sarees",
      startingPrice: 0,
      priceDisplay: "",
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

  // Lookbook Gallery (25 photo slots across 7 categories; fill "file" when photos are ready)
  gallery: [
    // Bridal blouse (4)
    {
      file: "",
      plannedFile: "images/gallery/bridal-blouse-01.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 01",
      alt: "Custom bridal blouse work by Grace Designer Pollachi",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/bridal-blouse-02.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 02",
      alt: "Bridal blouse sleeve and neckline detailing",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/bridal-blouse-03.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 03",
      alt: "Traditional wedding blouse back design",
      aspect: "landscape",
      width: 1000,
      height: 750
    },
    {
      file: "",
      plannedFile: "images/gallery/bridal-blouse-04.webp",
      category: "Bridal blouse",
      title: "Bridal Blouse Design 04",
      alt: "Finished bridal blouse crafted at Grace Designer Pollachi",
      aspect: "portrait",
      width: 800,
      height: 1000
    },

    // Aari work (4)
    {
      file: "",
      plannedFile: "images/gallery/aari-work-01.webp",
      category: "Aari work",
      title: "Aari Handwork 01",
      alt: "Intricate Aari embroidery handwork by Grace Designer Pollachi",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/aari-work-02.webp",
      category: "Aari work",
      title: "Aari Handwork 02",
      alt: "Close-up of maggam and Aari embroidery motif",
      aspect: "landscape",
      width: 1000,
      height: 750
    },
    {
      file: "",
      plannedFile: "images/gallery/aari-work-03.webp",
      category: "Aari work",
      title: "Aari Handwork 03",
      alt: "Aari handwork sleeve border finishing",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/aari-work-04.webp",
      category: "Aari work",
      title: "Aari Handwork 04",
      alt: "Custom bridal Aari work pattern on frame",
      aspect: "portrait",
      width: 800,
      height: 1000
    },

    // Blouses (4)
    {
      file: "",
      plannedFile: "images/gallery/blouses-01.webp",
      category: "Blouses",
      title: "Designer Blouse 01",
      alt: "Tailored women's saree blouse stitched at Grace Designer Pollachi",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/blouses-02.webp",
      category: "Blouses",
      title: "Designer Blouse 02",
      alt: "Machine embroidery blouse pattern",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/blouses-03.webp",
      category: "Blouses",
      title: "Designer Blouse 03",
      alt: "Everyday and festive saree blouse tailoring",
      aspect: "landscape",
      width: 1000,
      height: 750
    },
    {
      file: "",
      plannedFile: "images/gallery/blouses-04.webp",
      category: "Blouses",
      title: "Designer Blouse 04",
      alt: "Custom neckline designer blouse",
      aspect: "portrait",
      width: 800,
      height: 1000
    },

    // Kurti and chudidhar (4)
    {
      file: "",
      plannedFile: "images/gallery/kurti-chudidhar-01.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 01",
      alt: "Custom stitched chudidhar set at Grace Designer Pollachi",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/kurti-chudidhar-02.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 02",
      alt: "Tailored office and college wear kurti",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/kurti-chudidhar-03.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 03",
      alt: "Salwar kameez with custom neckline stitching",
      aspect: "landscape",
      width: 1000,
      height: 750
    },
    {
      file: "",
      plannedFile: "images/gallery/kurti-chudidhar-04.webp",
      category: "Kurti and chudidhar",
      title: "Chudidhar & Kurti 04",
      alt: "Boutique tailored kurti with finishing details",
      aspect: "portrait",
      width: 800,
      height: 1000
    },

    // Lehenga and half saree (3)
    {
      file: "",
      plannedFile: "images/gallery/lehenga-half-saree-01.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 01",
      alt: "Custom stitched lehenga and blouse set",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/lehenga-half-saree-02.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 02",
      alt: "Traditional half saree and blouse stitching",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/lehenga-half-saree-03.webp",
      category: "Lehenga and half saree",
      title: "Lehenga & Half Saree 03",
      alt: "Occasion wear gown and lehenga tailoring",
      aspect: "landscape",
      width: 1000,
      height: 750
    },

    // Kidswear (3)
    {
      file: "",
      plannedFile: "images/gallery/kidswear-01.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 01",
      alt: "Custom stitched festive kidswear outfit",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/kidswear-02.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 02",
      alt: "Traditional children's silk skirt and blouse stitching",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/kidswear-03.webp",
      category: "Kidswear",
      title: "Kidswear Tailoring 03",
      alt: "Custom kids frock and dress tailoring",
      aspect: "landscape",
      width: 1000,
      height: 750
    },

    // Classes (3)
    {
      file: "",
      plannedFile: "images/gallery/classes-01.webp",
      category: "Classes",
      title: "Tailoring Class 01",
      alt: "Hands-on tailoring class guided by Mrs. Mariya B",
      aspect: "landscape",
      width: 1000,
      height: 750
    },
    {
      file: "",
      plannedFile: "images/gallery/classes-02.webp",
      category: "Classes",
      title: "Tailoring Class 02",
      alt: "Blouse and chudidhar pattern learning session",
      aspect: "portrait",
      width: 800,
      height: 1000
    },
    {
      file: "",
      plannedFile: "images/gallery/classes-03.webp",
      category: "Classes",
      title: "Tailoring Class 03",
      alt: "In-person sewing practice at Grace Designer Pollachi",
      aspect: "portrait",
      width: 800,
      height: 1000
    }
  ],

  // Attribution
  credit: "Website by Deepa Kumar M"
};
