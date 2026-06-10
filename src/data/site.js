/* =============================================================
   SITE CONTENT — single source of truth
   All copy mirrors mazasdevelopment.com/mse. Edit here.
   ============================================================= */

export const brand = {
  name: "Main Street Exchange",
  short: "MSE",
  developer: "Mazas Development",
  location: "Dunedin, Florida",
  surveyUrl: "https://www.surveymonkey.com/r/QMJ3SH8",
};

export const nav = [
  { id: "phase-1", label: "Phase 1 · Douglas Parking" },
  { id: "phase-2", label: "Phase 2 · Main Street Exchange" },
  { id: "timelines", label: "Timelines" },
  { id: "faqs", label: "FAQs" },
];

export const hero = {
  tagline: ["Meet", "Stay", "Explore"],
  headline: "A New Culinary, Cultural and Community Destination for Dunedin",
  intro:
    "Designed by Mazas Development — an independent Pinellas County family business — focused on preserving local charm while creating community value.",
  ctas: [
    { label: "View Animated Walkaround", kind: "primary", href: "#phase-2" },
    { label: "View Aerial 360", kind: "ghost", href: "#overview" },
  ],
};

export const overview = {
  eyebrow: "The Vision",
  title: "A multi-year investment in Dunedin",
  body: "Main Street Exchange is a multi-year investment in Dunedin — creating a vibrant, walkable destination that enhances Main Street, improves parking, supports local businesses and provides new, shared experiences for residents and visitors alike.",
};

export const philosophy = {
  eyebrow: "Our Philosophy",
  title: "Championing Dunedin — Not Changing It",
  statement:
    "This isn’t about building bigger — it’s about building better — for the Dunedin we all love.",
  benefits: [
    "455 parking spaces",
    "New restaurants & local eateries",
    "Family-friendly gathering places",
    "Artistic & cultural programming",
    "Increased foot traffic for businesses",
    "Greater tax revenue",
    "Safe, walkable pathways near Pinellas Trail",
  ],
};

/* Headline stats used in the marquee / counters */
export const stats = [
  { value: 455, label: "Combined parking spaces", suffix: "" },
  { value: 89, label: "Boutique hotel rooms", suffix: "" },
  { value: 280, label: "Theater seat capacity", suffix: "" },
  { value: 15, label: "Food hall vendor stalls", suffix: "" },
];

/* Hero amenity icons */
export const amenities = [
  { key: "parking", title: "New Public Parking" },
  { key: "hotel", title: "Boutique Hotel & Rooftop Bar" },
  { key: "food", title: "Food Hall & Marketplace" },
  { key: "theater", title: "Theater & Event Venue" },
  { key: "speakeasy", title: "Speakeasy" },
  { key: "restaurant", title: "Signature Restaurant" },
  { key: "retail", title: "Premium Retail" },
  { key: "green", title: "Public Green Spaces" },
];

/* ---------------- PHASE 1 ---------------- */
export const phase1 = {
  tag: "Phase 1",
  title: "Douglas Parking Center",
  lede: "A standalone, complementary project that directly addresses downtown Dunedin’s parking needs.",
  garageTotal: 318,
  allocation: [
    { label: "Main Street Exchange uses", note: "Approx. 125 spaces", value: 125 },
    { label: "Employee peak usage", note: "Approx. 65–85 spaces", value: 75 },
    {
      label: "Future retail (pending rezoning)",
      note: "Approx. 80 spaces",
      value: 80,
    },
    {
      label: "Public parking at peak periods",
      note: "Approx. 28–48 spaces",
      value: 38,
    },
  ],
  features: [
    "20,000 sq. ft. of future retail space (pending rezoning & approval)",
    "Gaming & entertainment hub with family attractions",
    "Thoughtful design matching local architecture",
    "Street-level retail for local businesses",
    "Recreation and green spaces",
    "Walking access to the Pinellas Trail",
  ],
};

/* ---------------- PHASE 2 ---------------- */
export const phase2 = {
  tag: "Phase 2",
  title: "Main Street Exchange",
  lede: "Seven shared experiences woven into one walkable, culture-first destination.",
  spaces: [
    {
      key: "hotel",
      name: "Boutique Hotel & Rooftop Bar",
      stat: "89 rooms",
      points: [
        "Rooftop terrace with a central bar",
        "Outdoor gathering areas",
        "Sunset views over Dunedin",
        "Public venue with noise & privacy buffers",
      ],
    },
    {
      key: "food",
      name: "Food Hall & Marketplace",
      stat: "15 stalls",
      points: [
        "Local operators & fast-casual offerings",
        "Central bar",
        "Open seating",
        "Corner market",
      ],
    },
    {
      key: "theater",
      name: "Theater & Event Venue",
      stat: "280 seats",
      points: [
        "Performances & comedy",
        "Workshops & film nights",
        "Community programming",
        "Private events — fundraisers & weddings",
      ],
    },
    {
      key: "speakeasy",
      name: "Speakeasy",
      stat: "45 seats",
      points: ["Hidden entry", "Intimate, immersive atmosphere"],
    },
    {
      key: "restaurant",
      name: "Signature Restaurant",
      stat: "198 seats",
      points: ["Indoor / outdoor dining", "Day-to-night service"],
    },
    {
      key: "retail",
      name: "Premium Retail",
      stat: "Street-level",
      points: [
        "Small-format spaces for entrepreneurs & artisans",
        "Direct street-level access",
      ],
    },
    {
      key: "green",
      name: "Public Green Spaces",
      stat: "Open air",
      points: [
        "Outdoor seating & walkways",
        "Gathering spaces near the Pinellas Trail",
      ],
    },
  ],
};

/* ---------------- TIMELINES ---------------- */
export const timelines = [
  {
    project: "Douglas Parking Center",
    milestones: [
      { label: "ARC Review", when: "Completed Nov 3, 2025", done: true },
      { label: "Demolition", when: "Completed Dec 10–19, 2025", done: true },
      { label: "Site & Building Permits", when: "January 2026", done: false },
      { label: "Completion", when: "1st Quarter 2027", done: false },
    ],
  },
  {
    project: "Main Street Exchange",
    milestones: [
      { label: "ARC Review", when: "Completed December 2025", done: true },
      { label: "LPA Review", when: "Completed January 2026", done: true },
      { label: "Dunedin Commission Review", when: "February 2026", done: false },
      {
        label: "Final Design & Construction Drawings",
        when: "Summer 2026",
        done: false,
      },
      { label: "Projected Opening", when: "October 2028*", done: false },
    ],
  },
];

export const timelineNote =
  "*All dates are projections and may vary depending on approvals.";

/* ---------------- FAQ ---------------- */
export const faqs = [
  {
    q: "Will this project improve parking and traffic flow?",
    a: "Yes. A combined 455 parking spaces are anticipated to reduce congestion and improve traffic flow throughout downtown.",
  },
  {
    q: "Does the project meet Dunedin height allowances?",
    a: "Yes. Main Street Exchange replaces a 41-foot, 4-story building. The new building has a 36-foot primary height with a small 46-foot section, plus a 10-foot step back incorporated into the design.",
  },
  {
    q: "Will local businesses benefit?",
    a: "Yes — through increased foot traffic, additional parking, and year-round visitors drawn to the destination.",
  },
  {
    q: "Is this a corporate development?",
    a: "No. This is an independent, locally owned, family-led project with no affiliation with any other corporate or national developers, or religious organizations.",
  },
  {
    q: "How will noise be managed?",
    a: "Outdoor areas use noise-buffering strategies, limited amplification, and careful building orientation to protect neighbors.",
  },
  {
    q: "Will the theater be open to the public?",
    a: "Yes — it will host a wide variety of community events and programming open to the public.",
  },
];

export const contact = {
  eyebrow: "Stay in the loop",
  title: "Be part of the conversation",
  body: "Sign up for updates as Main Street Exchange takes shape — and share your thoughts in our community survey.",
};

export const footer = {
  statement:
    "A long-term commitment to local stewardship — built with community pride, for the Dunedin we all love.",
  socials: [
    { label: "Facebook", href: "#" },
    { label: "X", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "TikTok", href: "#" },
  ],
};
