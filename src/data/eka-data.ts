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
      "Seamless bi-color acetate laminations milled with 5-axis CNC precision, uniting architectural depth with luminous crystal gradients.",
    image: "/images/collection-fusion.jpg",
    badge: "Signature Series",
  },
  {
    id: "matt",
    name: "Matt Finish Collection",
    tagline: "Anti-Glare Tactile Surface Engineering",
    description:
      "Micro-blasted, fingerprint-resistant matte cellulose acetate engineered for ergonomic grip and understated European minimalism.",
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
      { name: "Black / Amber", hex: "#141416", secondaryHex: "#C87D32" },
      { name: "Blue / Clear", hex: "#1D3557", secondaryHex: "#E5ECF4" },
      { name: "Tortoise / Crystal", hex: "#5C3A21", secondaryHex: "#EAE6DF" },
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
      { name: "Red / Black", hex: "#8B1E24", secondaryHex: "#111113" },
      { name: "Green / Brown", hex: "#1F4E3D", secondaryHex: "#6D4C3D" },
      { name: "Purple / Clear", hex: "#4C2A6A", secondaryHex: "#EFEFF2" },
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
    hinge: "5-Barrel Precision Gold",
    material: "10mm High-Density Acetate",
    colorways: [
      { name: "Navy / Gold", hex: "#162447", secondaryHex: "#C8A26A" },
      { name: "Burgundy / Silver", hex: "#5E1B28", secondaryHex: "#B8BCC4" },
      { name: "Charcoal / White", hex: "#2A2D34", secondaryHex: "#F5F5F7" },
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
      { name: "Obsidian Matte", hex: "#18181B" },
      { name: "Slate Graphite", hex: "#3F3F46" },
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
      { name: "Carbon Black", hex: "#0F0F12" },
      { name: "Smoked Amber", hex: "#6F4E37" },
      { name: "Nordic Grey", hex: "#646B73" },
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
      { name: "Jet Black", hex: "#121214" },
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
      { name: "Classic Black", hex: "#141416" },
      { name: "Warm Amber", hex: "#9E622B" },
      { name: "Deep Navy", hex: "#1E2D4A" },
    ],
    image: "/images/collection-basics.jpg",
    description:
      "Versatile optical staple engineered for progressive lenses and global retail volume programs.",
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
      { name: "Smoked Crystal", hex: "#71717A" },
      { name: "Matte Charcoal", hex: "#27272A" },
    ],
    image: "/images/collection-basics.jpg",
    description:
      "Sculpted acetate aviator with ergonomic nose support and custom private-label temple branding.",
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
    detail: "Seasoned cellulose acetate sheets and 5-barrel precision hinges selected for stability.",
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
    detail: "Custom SKU engraving, CE/ISO markings, and private-label logo laser etching.",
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
    detail: "Custom cases, barcodes, and export-ready logistics with 15-day average turnaround.",
  },
];

export const FOUNDERS = [
  {
    name: "Jignesh Ajmera",
    role: "Co-Founder · Optical Legacy",
    credential: "B.Optom",
    bio: "Carrying forward a family optical heritage since 1986, bridging clinical retail insight with scalable manufacturing.",
  },
  {
    name: "Paras Shah",
    role: "Co-Founder · Fit & Retail Innovation",
    credential: "M.Optom",
    bio: "Optical retail pioneer since 2002, dedicated to anatomical comfort, bridge ergonomics, and precision fit.",
  },
  {
    name: "Chirag Gajjar",
    role: "Co-Founder & Design Director",
    credential: "M.Optom · Italy Trained (2017)",
    bio: "Trained in eyewear design in Italy; directs EKA's global aesthetic language, material laminations, and CAD architecture.",
  },
  {
    name: "Alpesh Patel",
    role: "Partner · Global Distribution",
    credential: "20+ Years Optical Trade",
    bio: "Veteran optical distribution leader connecting EKA's Gujarat atelier with international retail chains and OEM partners.",
  },
];

export const MATERIAL_ROADMAP = [
  {
    phase: "Active Production",
    title: "Seasoned Cellulose Acetate",
    detail: "8mm–10mm single & dual-laminated plant-based acetate with hypoallergenic polish.",
  },
  {
    phase: "2025 Release",
    title: "Precision Metal & Titanium",
    detail: "Ultra-lightweight beta-titanium and stainless steel frames with custom nose pad arms.",
  },
  {
    phase: "In Development",
    title: "Performance Bio-Polymers",
    detail: "High-impact memory polymers engineered for sport, activewear, and featherweight optics.",
  },
  {
    phase: "R&D Lab",
    title: "3D-Printed Bespoke Optics",
    detail: "Additive manufacturing for zero-waste custom-fit frames and rapid private-label runs.",
  },
];
