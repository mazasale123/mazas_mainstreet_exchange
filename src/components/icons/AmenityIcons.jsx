/* eslint-disable react-refresh/only-export-components */
/* Custom line icons for amenities. Exported together as an icon map. */

const base = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const Parking = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M9 17V8h3.5a2.5 2.5 0 0 1 0 5H9" />
  </svg>
);

const Hotel = (p) => (
  <svg {...base} {...p}>
    <path d="M3 21h18" />
    <path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" />
    <path d="M15 21V9h2a2 2 0 0 1 2 2v10" />
    <path d="M8 7h0M11 7h0M8 11h0M11 11h0M8 15h0M11 15h0" />
  </svg>
);

const Food = (p) => (
  <svg {...base} {...p}>
    <path d="M5 3v7a3 3 0 0 0 6 0V3" />
    <path d="M8 3v18" />
    <path d="M16 3c-1.5 1-2 3-2 5s.5 3 2 3v10" />
  </svg>
);

const Theater = (p) => (
  <svg {...base} {...p}>
    <path d="M2 5c4 1.5 6 1.5 10 0M2 5v6c0 4 3 7 5 7s5-3 5-7V5" />
    <path d="M5 9h0M9 9h0M6 13c1 1 2 1 3 0" />
    <path d="M14 8c3 1 4 1 8 0v5c0 3-2.5 5-4 5" />
  </svg>
);

const Speakeasy = (p) => (
  <svg {...base} {...p}>
    <path d="M6 3h12l-5 7v7" />
    <path d="M9 21h6" />
    <path d="M8 6h8" />
  </svg>
);

const Restaurant = (p) => (
  <svg {...base} {...p}>
    <path d="M5 3v7a2 2 0 0 0 2 2 2 2 0 0 0 2-2V3" />
    <path d="M7 12v9M7 3v4" />
    <path d="M15 3c-1.2 1.2-2 3-2 5a3 3 0 0 0 2 3v10" />
  </svg>
);

const Retail = (p) => (
  <svg {...base} {...p}>
    <path d="M4 8h16l-1 12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1L4 8Z" />
    <path d="M8 8V6a4 4 0 0 1 8 0v2" />
  </svg>
);

const Green = (p) => (
  <svg {...base} {...p}>
    <path d="M12 22V11" />
    <path d="M12 11c0-4 3-7 8-7 0 4-3 7-8 7Z" />
    <path d="M12 15c0-3-2.5-5-7-5 0 3 2.5 5 7 5Z" />
  </svg>
);

export const amenityIcons = {
  parking: Parking,
  hotel: Hotel,
  food: Food,
  theater: Theater,
  speakeasy: Speakeasy,
  restaurant: Restaurant,
  retail: Retail,
  green: Green,
};
