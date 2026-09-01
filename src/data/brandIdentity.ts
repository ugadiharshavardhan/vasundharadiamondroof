/*  */export type LogoPart = {
  id: string;
  numeral: string;
  name: string;
  eyebrow: string;
  pdfPage: number;
  attributes: string[];
  imageSrc: string;
  svgSrc: string;
  shortSummary: string;
  whyChosen: string;
  craftConnection: string;
  symbolicMeaning: string;
  bgTint: string;
};

export const BRAND_MANIFESTO = {
  title: "Our Brand",
  eyebrow: "The Anatomy of a Sovereign Seal",
  tagline: "COUNTLESS TALES OF PRECIOUS",
  intro:
    "The Vasundhara emblem is not merely a decorative graphic — it is an intricately encoded seal of royal heritage, warrior courage, timeless Indian craftsmanship, and immovable core values. Every contour, line, and flourish originates from a sacred story.",
  brochureQuote:
    "A medley of gold, precious stones, and timeless inspirations — designed to empower you and make you feel every bit of the royalty that you are.",
};

export const LOGO_PARTS: LogoPart[] = [
  {
    id: "crest",
    numeral: "01",
    name: "The Crest",
    eyebrow: "Sovereign Shield & Heritage",
    pdfPage: 3,
    attributes: ["STRONG", "MAJESTIC", "AUTHORITY", "LEGACY"],
    imageSrc: "/brand/brand-part-1-crest.png",
    svgSrc: "/brand/brand-part-1-crest.svg",
    shortSummary: "The sovereign shield silhouette that anchors the brand's regal stature.",
    whyChosen:
      "The founders chose the heraldic crest silhouette as the foundational geometry to establish Vasundhara as a house of unyielding authority and supreme legacy in luxury jewellery. It acts as an imperial shield, protecting age-old artisanal traditions and standing strong across generations.",
    symbolicMeaning:
      "A testament to majestic presence and royal permanence. The downward-tapering shield silhouette echoes traditional princely seals and regal emblems across South India.",
    craftConnection:
      "Represents the enduring strength of 22k and 18k solid gold frameworks that house the most precious gemstones without compromising structural integrity.",
    bgTint: "from-[#3D4C38]/90 to-[#2A3626]/95",
  },
  {
    id: "cross-belt",
    numeral: "02",
    name: "The Cross Belt",
    eyebrow: "The Royal Warrior Sash",
    pdfPage: 4,
    attributes: ["COURAGEOUS", "PROTECTION", "ROYAL WARRIOR", "LEADERSHIP"],
    imageSrc: "/brand/brand-part-2-cross-belt.png",
    svgSrc: "/brand/brand-part-2-cross-belt.svg",
    shortSummary: "The diagonal warrior band signifying fearless leadership and guardian protection.",
    whyChosen:
      "The diagonal cross-belt is an homage to the courageous journey of founder Ms. Vasundhara Kasaraneni — the first woman entrepreneur in the South of India to pioneer a high-jewellery house of this caliber. She took a road seldom travelled, fearlessly leading the brand while safeguarding the authentic craft.",
    symbolicMeaning:
      "Inspired by the ceremonial cross-sash worn by royal warriors and sovereign commanders. It symbolizes visionary leadership, bold determination, and the fierce protection of artisanal truth.",
    craftConnection:
      "Mirrors the dynamic diagonal tension lines and structural cross-bracing required in master filigree and articulated bridal chokers.",
    bgTint: "from-[#485942]/90 to-[#354331]/95",
  },
  {
    id: "exclusive-craft",
    numeral: "03",
    name: "Exclusive Craft",
    eyebrow: "The Kalgi & Indian Plumes",
    pdfPage: 5,
    attributes: ["PRECIOUS", "TIMELESS", "INDIAN AESTHETIC", "EUPHORIA"],
    imageSrc: "/brand/brand-part-3-exclusive-craft.png",
    svgSrc: "/brand/brand-part-3-exclusive-craft.svg",
    shortSummary: "Crowning royal flourishes celebrating authentic Indian artistry and joyful euphoria.",
    whyChosen:
      "The curvilinear crowning finials were selected to capture the euphoria of Indian artistic celebration and the timeless grace of royal headwear ornaments (Kalgi and Sarpech). They proclaim that Vasundhara’s creations are not cold industrial products, but passionate expressions of classical Indian soul.",
    symbolicMeaning:
      "The outward blooming curls embody prosperity, joyous celebration, and the organic elegance of nature — lotus petals, curling peacock plumes, and temple jaali scrolls.",
    craftConnection:
      "Reflects the delicate nakshi carving, repoussé gold relief work, and intricate scrollwork executed entirely by hand at the bench.",
    bgTint: "from-[#55694E]/90 to-[#3F503A]/95",
  },
  {
    id: "pillars",
    numeral: "04",
    name: "Pillars of Brand Values",
    eyebrow: "The Four Foundations",
    pdfPage: 6,
    attributes: ["LUXURY", "LEGACY", "TRUST", "EXPERTISE"],
    imageSrc: "/brand/brand-part-4-pillars.png",
    svgSrc: "/brand/brand-part-4-pillars.svg",
    shortSummary: "Four architectural columns embodying the immovable principles of the house.",
    whyChosen:
      "Vasundhara was built upon four non-negotiable principles. The four vertical fluted columns stand tall at the core of the emblem to visually remind every patron and craftsman of the house’s four cornerstones: uncompromised Luxury, three generations of family Legacy, sacred patron Trust, and master diamond setting Expertise.",
    symbolicMeaning:
      "Echoes the majestic colonnades of ancient Indian royal durbars and temples that have stood unshaken for centuries.",
    craftConnection:
      "Signifies the 4 stages of our workshop discipline: Sourcing, Hand-Sketching, Precision Setting under magnification, and Final Hand-Finishing.",
    bgTint: "from-[#43543D]/90 to-[#2E3C2B]/95",
  },
  {
    id: "tally-assemble",
    numeral: "05",
    name: "The Form Assembles",
    eyebrow: "Ancient Counting & Countless Tales",
    pdfPage: 7,
    attributes: ["ANCIENT COUNTING SYSTEM", "&", "COUNTLESS TALES"],
    imageSrc: "/brand/brand-part-5-tally-assemble.png",
    svgSrc: "/brand/brand-part-5-tally-assemble.svg",
    shortSummary: "The tally mark geometry giving birth to 'Countless Tales of Precious'.",
    whyChosen:
      "The genius of the Vasundhara identity lies in its underlying geometric revelation: the 4 vertical pillars crossed by the diagonal belt form the ancient tally counting mark (<s>||||</s>). This archaic counting method represents the counting of milestones, gemstones, and memories — the genesis of our house tagline: 'Countless Tales of Precious'.",
    symbolicMeaning:
      "A visual metaphor for time, milestones, and infinity. It celebrates the uncountable stories whispered through family heirlooms as they pass from mother to daughter.",
    craftConnection:
      "Represents the thousands of hand-set pavé diamonds and hours of bench-work tallied in the creation of each single one-of-a-kind royal masterpiece.",
    bgTint: "from-[#3D4C38]/90 to-[#283424]/95",
  },
];

export const FULL_EMBLEM_DATA = {
  name: "The Sovereign Seal",
  tagline: "VASUNDHARA — COUNTLESS TALES OF PRECIOUS",
  fullLogoImage: "/brand/vasundhara-full-logo.png",
  fullLogoSvg: "/brand/vasundhara-full-logo.svg",
  crestSymbolImage: "/brand/crest-symbol.png",
  crestSymbolSvg: "/brand/crest-symbol.svg",
  explanation:
    "When all five elements converge, they form the sovereign seal of Vasundhara — a majestic emblem that synthesizes royal warrior courage, classical Indian ornamentation, architectural column integrity, and the ancient tally of countless precious moments.",
};
