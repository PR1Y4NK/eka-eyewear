export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR";

export const CURRENCIES: Record<
  CurrencyCode,
  { symbol: string; rate: number; label: string }
> = {
  USD: { symbol: "$", rate: 1, label: "USD ($)" },
  EUR: { symbol: "€", rate: 0.92, label: "EUR (€)" },
  GBP: { symbol: "£", rate: 0.79, label: "GBP (£)" },
  INR: { symbol: "₹", rate: 84, label: "INR (₹)" },
};

export interface FrameSKU {
  sku: string;
  name: string;
  collectionId: "fusion" | "matt" | "basics";
  collectionName: string;
  finish: "Glossy" | "Matte" | "Semi-matte";
  priceUsd: number;
  moq: number;
  lensWidth: number;
  bridge: number;
  temple: number;
  hinge: string;
  material: string;
  colorways: { name: string; hex: string; secondaryHex?: string }[];
  image: string;
  description: string;
}

export interface CollectionInfo {
  id: "fusion" | "matt" | "basics";
  name: string;
  tagline: string;
  description: string;
  image: string;
  badge: string;
}

export const COLLECTIONS: CollectionInfo[] = [
  {
    id: "fusion",
    name: "Fusion of Two Colors",
    tagline: "Dual-Tone Laminated Cellulose Acetate",
    description:
      "Seamless bi-color acetate laminations milled with multi-axis CNC precision, uniting Italian architectural depth with luminous crystal gradients.",
    image: "/images/collection-fusion.jpg",
    badge: "Signature Series",
  },
  {
    id: "matt",
    name: "Matt Finish Collection",
    tagline: "Anti-Glare Tactile Surface Engineering",
    description:
      "Micro-textured, fingerprint-resistant matte cellulose acetate engineered for ergonomic grip and understated European minimalism.",
    image: "/images/collection-matt.jpg",
    badge: "Tactile Precision",
  },
  {
    id: "basics",
    name: "Basics Collection",
    tagline: "Ergonomic Everyday Classics",
    description:
      "Timeless silhouettes calibrated by clinical optometrists with reinforced stress points, balanced nose bridges, and 5-barrel hinges.",
    image: "/images/collection-basics.jpg",
    badge: "Core Optical",
  },
];

export const FRAMES: FrameSKU[] = [
  {
    sku: "FC001",
    name: "Fusion Classic",
    collectionId: "fusion",
    collectionName: "Fusion of Two Colors",
    finish: "Glossy",
    priceUsd: 42,
    moq: 50,
    lensWidth: 50,
    bridge: 19,
    temple: 142,
    hinge: "5-Barrel German Silver",
    material: "8mm Laminated Cellulose Acetate",
    colorways: [
      { name: "Black / Amber", hex: "#14100E", secondaryHex: "#C87D32" },
      { name: "Indigo / Clear", hex: "#1B263B", secondaryHex: "#EAE6DF" },
      { name: "Tortoise / Crystal", hex: "#5C3A21", secondaryHex: "#F7F3EC" },
    ],
    image: "/images/collection-fusion.jpg",
    description:
      "Balanced rectangular-panto silhouette featuring seamless dual-layer lamination and hand-tumbled bevels.",
  },
  {
    sku: "FC002",
    name: "Fusion Bold",
    collectionId: "fusion",
    collectionName: "Fusion of Two Colors",
    finish: "Glossy",
    priceUsd: 46,
    moq: 50,
    lensWidth: 52,
    bridge: 20,
    temple: 145,
    hinge: "5-Barrel Titanium Core",
    material: "8mm Laminated Cellulose Acetate",
    colorways: [
      { name: "Terracotta / Espresso", hex: "#B85D3B", secondaryHex: "#14100E" },
      { name: "Olive / Havana", hex: "#354A3E", secondaryHex: "#6D4C3D" },
      { name: "Plum / Crystal", hex: "#4A274F", secondaryHex: "#EFEAE2" },
    ],
    image: "/images/collection-fusion.jpg",
    description:
      "Sculpted architectural browline with bold temple volume and precision-set auto-screwed hinges.",
  },
  {
    sku: "FC003",
    name: "Fusion Elite",
    collectionId: "fusion",
    collectionName: "Fusion of Two Colors",
    finish: "Semi-matte",
    priceUsd: 52,
    moq: 30,
    lensWidth: 54,
    bridge: 18,
    temple: 145,
    hinge: "5-Barrel Antique Brass",
    material: "10mm High-Density Acetate",
    colorways: [
      { name: "Indigo / Brass", hex: "#162447", secondaryHex: "#C59B5F" },
      { name: "Burgundy / Silver", hex: "#5E1B28", secondaryHex: "#C2C5CC" },
      { name: "Espresso / Alabaster", hex: "#261E1B", secondaryHex: "#F7F3EC" },
    ],
    image: "/images/hero-acetate.jpg",
    description:
      "Flagship executive frame combining Italian design proportions with clinical weight distribution.",
  },
  {
    sku: "MF001",
    name: "Matt Professional",
    collectionId: "matt",
    collectionName: "Matt Finish Collection",
    finish: "Matte",
    priceUsd: 38,
    moq: 50,
    lensWidth: 53,
    bridge: 17,
    temple: 140,
    hinge: "5-Barrel Gunmetal",
    material: "Matte Cellulose Acetate",
    colorways: [
      { name: "Obsidian Matte", hex: "#161413" },
      { name: "Slate Graphite", hex: "#3F3D3B" },
      { name: "Deep Espresso", hex: "#3B2820" },
    ],
    image: "/images/collection-matt.jpg",
    description:
      "Anti-glare, fingerprint-resistant architectural rectangular frame built for all-day clinical comfort.",
  },
  {
    sku: "MF002",
    name: "Matt Casual",
    collectionId: "matt",
    collectionName: "Matt Finish Collection",
    finish: "Matte",
    priceUsd: 36,
    moq: 50,
    lensWidth: 50,
    bridge: 19,
    temple: 142,
    hinge: "5-Barrel Brushed Steel",
    material: "Matte Cellulose Acetate",
    colorways: [
      { name: "Olive Basalt", hex: "#3A4437" },
      { name: "Sandstone", hex: "#A89984" },
      { name: "Midnight Ink", hex: "#1B263B" },
    ],
    image: "/images/collection-matt.jpg",
    description:
      "Soft-edged keyhole bridge frame with micro-textured temples for effortless everyday wear.",
  },
  {
    sku: "MF003",
    name: "Matt Premium",
    collectionId: "matt",
    collectionName: "Matt Finish Collection",
    finish: "Semi-matte",
    priceUsd: 44,
    moq: 40,
    lensWidth: 55,
    bridge: 18,
    temple: 145,
    hinge: "5-Barrel Reinforced",
    material: "High-Density Matte Acetate",
    colorways: [
      { name: "Carbon Espresso", hex: "#14100E" },
      { name: "Smoked Amber", hex: "#6F4E37" },
      { name: "Terracotta Clay", hex: "#9E4E33" },
    ],
    image: "/images/collection-matt.jpg",
    description:
      "Wide-fit statement frame with hand-finished satin bevels and stress-tested temple alignment.",
  },
  {
    sku: "BC001",
    name: "Basic Round",
    collectionId: "basics",
    collectionName: "Basics Collection",
    finish: "Glossy",
    priceUsd: 32,
    moq: 100,
    lensWidth: 48,
    bridge: 21,
    temple: 140,
    hinge: "5-Barrel Standard",
    material: "Cellulose Acetate",
    colorways: [
      { name: "Havana Tortoise", hex: "#653E22" },
      { name: "Champagne Clear", hex: "#D6C5A9" },
      { name: "Jet Espresso", hex: "#14100E" },
    ],
    image: "/images/collection-basics.jpg",
    description:
      "Optometrist-calibrated panto round frame with reinforced bridge geometry for high-index lenses.",
  },
  {
    sku: "BC002",
    name: "Basic Rectangle",
    collectionId: "basics",
    collectionName: "Basics Collection",
    finish: "Glossy",
    priceUsd: 32,
    moq: 100,
    lensWidth: 54,
    bridge: 17,
    temple: 142,
    hinge: "5-Barrel Standard",
    material: "Cellulose Acetate",
    colorways: [
      { name: "Classic Espresso", hex: "#181412" },
      { name: "Warm Amber", hex: "#B87333" },
      { name: "Deep Indigo", hex: "#1B263B" },
    ],
    image: "/images/collection-basics.jpg",
    description:
      "Versatile optical staple engineered for progressive lenses and global retail programs.",
  },
  {
    sku: "BC003",
    name: "Basic Aviator",
    collectionId: "basics",
    collectionName: "Basics Collection",
    finish: "Semi-matte",
    priceUsd: 35,
    moq: 75,
    lensWidth: 56,
    bridge: 16,
    temple: 145,
    hinge: "5-Barrel Reinforced",
    material: "Cellulose Acetate",
    colorways: [
      { name: "Double-Bridge Tortoise", hex: "#59341B" },
      { name: "Smoked Crystal", hex: "#78716C" },
      { name: "Matte Charcoal", hex: "#272422" },
    ],
    image: "/images/collection-basics.jpg",
    description:
      "Sculpted acetate aviator with ergonomic nose support and custom private-label temple branding.",
  },
];

export const ACETATE_SWATCHES = [
  {
    id: "amber-tortoise",
    name: "Raw Amber Tortoise",
    origin: "Italian Lamination · Translucent",
    finish: "Hand-Tumbled Gloss",
    hex: "#B87333",
    secondary: "#3A2212",
    lightPass: "68% Warm Transmission",
    note: "Warm honey-amber mottling that catches directional sunlight along beveled edges.",
  },
  {
    id: "gujarat-terracotta",
    name: "Gujarat Terracotta",
    origin: "Indian Earth Palette · Satin",
    finish: "Semi-Matte Velvet",
    hex: "#B85D3B",
    secondary: "#6E2E1A",
    lightPass: "34% Earth Diffusion",
    note: "Inspired by Western Indian architectural sandstone, softened for contemporary European wear.",
  },
  {
    id: "midnight-indigo",
    name: "Midnight Indigo",
    origin: "Dual-Layer Fusion · Gloss",
    finish: "Mirror Polish",
    hex: "#162038",
    secondary: "#C59B5F",
    lightPass: "22% Deep Refraction",
    note: "Rich indigo browline paired with crystal or antique brass core wire visibility.",
  },
  {
    id: "espresso-matte",
    name: "Espresso Obsidian",
    origin: "Micro-Blasted · Anti-Glare",
    finish: "Tactile Matte",
    hex: "#1C1613",
    secondary: "#3E342F",
    lightPass: "0% Opaque Satin",
    note: "Fingerprint-resistant micro-blasted acetate offering clinical grip and zero reflection.",
  },
];

export const FIT_PRINCIPLES = [
  {
    code: "01 / BRIDGE",
    title: "Anatomical Bridge Balance",
    metric: "16mm – 22mm",
    detail:
      "Designed by practicing optometrists to distribute lens weight evenly across diverse global nose bridges without pressure points.",
  },
  {
    code: "02 / TILT",
    title: "Calibrated Pantoscopic Tilt",
    metric: "8° – 10° Optical Angle",
    detail:
      "Front-to-temple inclination tuned for high-index and progressive prescriptions, minimizing peripheral distortion.",
  },
  {
    code: "03 / HINGE",
    title: "5-Barrel Precision Torque",
    metric: "Auto-Screwed Alignment",
    detail:
      "Stress-tested 5-barrel metal hinges seated thermally into seasoned acetate for smooth, long-lasting temple tension.",
  },
  {
    code: "04 / WEIGHT",
    title: "Counterbalanced Temple Geometry",
    metric: "135mm – 145mm",
    detail:
      "Tapered core-wired temples offset front-heavy prescription lenses so frames stay anchored throughout a 14-hour day.",
  },
];

export const MANUFACTURING_STEPS = [
  {
    step: "01",
    title: "Client Brief & Market Research",
    detail: "Aligning target demographics, regional fit ergonomics, and private-label positioning.",
  },
  {
    step: "02",
    title: "Italian-Trained Concept & Design",
    detail: "Proportion studies and trend curation led by our Italy-trained Design Director.",
  },
  {
    step: "03",
    title: "Global Acetate & Hardware Sourcing",
    detail: "Seasoned plant-based cellulose acetate sheets and 5-barrel precision hinges.",
  },
  {
    step: "04",
    title: "3D CAD & Rapid Prototyping",
    detail: "Optical bridge geometry, pantoscopic tilt, and wrap angles validated before tooling.",
  },
  {
    step: "05",
    title: "Multi-Axis CNC Machining",
    detail: "High-precision milling of frame fronts and temples to micron-level tolerances.",
  },
  {
    step: "06",
    title: "Hinge Insertion & Curvature Bending",
    detail: "Auto-screwing 5-barrel hinge seating and thermal temple curvature calibration.",
  },
  {
    step: "07",
    title: "Demo Lens Cutting & Laser Marking",
    detail: "Custom SKU engraving, compliance markings, and private-label logo laser etching.",
  },
  {
    step: "08",
    title: "Drumming & Hand Polishing",
    detail: "Multi-stage wood-chip barrel tumbling and artisanal buffing for mirror or matte finishes.",
  },
  {
    step: "09",
    title: "Clinical Quality Control (99.8%)",
    detail: "Optometrist-led alignment, hinge torque, and surface inspection before release.",
  },
  {
    step: "10",
    title: "Global Branding & Export Packaging",
    detail: "Custom cases, private-label sleeves, and export-ready international dispatch.",
  },
];

export const FOUNDERS = [
  {
    name: "Jignesh Ajmera",
    role: "Co-Founder & Board of Directors",
    credential: "B.Optom · Optical Heritage Since 1986",
    bio: "Carrying forward a family optical legacy dating back to 1986, Jignesh bridges decades of clinical optical retail insight with modern Indian eyewear manufacturing.",
  },
  {
    name: "Paras Shah",
    role: "Co-Founder & Board of Directors",
    credential: "M.Optom · Retail Pioneer Since 2002",
    bio: "An optical retail pioneer since 2002, Paras champions anatomical comfort, nose-bridge ergonomics, and clinical precision across every frame silhouette.",
  },
  {
    name: "Chirag Gajjar",
    role: "Co-Founder, Director & Design Lead",
    credential: "M.Optom · Eyewear Design Trained in Italy (2017)",
    bio: "Formally trained in eyewear design in Italy in 2017, Chirag infuses Italian proportion discipline, acetate lamination artistry, and CAD architecture into EKA's Indian atelier.",
  },
  {
    name: "Alpesh Patel",
    role: "Partner & Board of Directors",
    credential: "Joined 2024 · 20+ Years Optical Distribution",
    bio: "A veteran optical distribution leader with over two decades representing premier eyewear brands, guiding EKA's national and international B2B partnerships.",
  },
];

export const FACTORY_TIMELINE = [
  {
    year: "2021",
    title: "Foundation in Gujarat",
    detail:
      "Three college optometrist friends—Jignesh Ajmera, Paras Shah, and Chirag Gajjar—founded EKA Eyewear to unite clinical optometry with Italian-trained design and Indian manufacturing.",
  },
  {
    year: "2023",
    title: "CNC Atelier & Craftsmanship Expansion",
    detail:
      "Expanded our Gujarat manufacturing floor with multi-axis CNC machining, automated 5-barrel hinge insertion, and multi-stage barrel tumbling for export-grade cellulose acetate.",
  },
  {
    year: "2024",
    title: "Strategic Partnership & National Trade Debut",
    detail:
      "Welcomed optical distribution veteran Alpesh Patel to the Board of Directors and showcased EKA's signature acetate collections at INOPTICS and IIOO Expo.",
  },
  {
    year: "2025 – Present",
    title: "Global OEM & International Clientele",
    detail:
      "Scaling private-label OEM partnerships, dual-color acetate laminations, and export-ready optical programs for international optical chains and independent boutiques.",
  },
];

export const MATERIAL_ROADMAP = [
  {
    phase: "Active Production",
    title: "Seasoned Cellulose Acetate",
    detail: "8mm–10mm single & dual-laminated plant-based acetate with hypoallergenic polish.",
  },
  {
    phase: "Expanding Line",
    title: "Precision Metal & Titanium",
    detail: "Ultra-lightweight titanium and stainless steel frames with custom nose pad arms.",
  },
  {
    phase: "In Development",
    title: "Performance Bio-Polymers",
    detail: "High-impact memory polymers engineered for sport, activewear, and featherweight optics.",
  },
  {
    phase: "R&D Atelier",
    title: "3D-Printed Bespoke Optics",
    detail: "Additive manufacturing for zero-waste custom-fit frames and rapid private-label runs.",
  },
];

export const EXPORT_STANDARDS = [
  {
    label: "HYPOALLERGENIC",
    title: "Plant-Based Cellulose Acetate",
    detail: "Cotton & wood-pulp derived sheets seasoned to prevent warping across climates.",
  },
  {
    label: "QUALITY DISCIPLINE",
    title: "99.8% Clinical QC Standard",
    detail: "Multi-point optometrist inspection for temple balance, lens groove, and polish.",
  },
  {
    label: "PRIVATE LABEL",
    title: "Turnkey OEM & Packaging",
    detail: "Custom laser temple marking, branded demo lenses, and export-ready retail cases.",
  },
  {
    label: "GLOBAL DESPATCH",
    title: "Worldwide Export Readiness",
    detail: "Dedicated B2B trade desk supporting optical buyers across Europe, MENA, APAC & Americas.",
  },
];

// WhatsApp Business Trade Desk helper (uses clean prefilled message)
export const WHATSAPP_BASE_URL = "https://wa.me/919876543210";
