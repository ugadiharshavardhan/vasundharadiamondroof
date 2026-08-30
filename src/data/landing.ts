import {
  archiveAssets,
  craftAssets,
  galleryAssets,
  heritageCollectionAssets,
  houseAssets,
  lifestyleAssets,
  masterpieceAssets,
  img,
  type AssetRef,
} from "./assets";

export const HOUSE_INTRO = {
  eyebrow: "The House of Vasundhara",
  title: "A legacy is not bought. It is kept.",
  body: [
    "A house whose pieces are worn at weddings, handed down, and worn again.",
    "We recreate forgotten art — the motifs, proportions and hand-skills of India's courts — making them wearable for generations.",
  ],
  heritageMedia: img("/images/drive/VD 12.03.25_96666 copy.jpg", "The House of Vasundhara"),
  archivalMedia: img("/images/drive/VD 12.03.25_96953 copy.jpg", "From the family archive"),
  archivalCaption: "From the family archive",
  cta: { label: "Our Story", href: "/about" },
} as const;

export type SignatureCollection = {
  slug: string;
  name: string;
  period: string;
  description: string;
  media: AssetRef;
  href: string;
};

export const SIGNATURE_COLLECTIONS: SignatureCollection[] = [
  {
    slug: "rajputana",
    name: "Rajputana Collection",
    period: "Courts of Rajasthan",
    description: "Kundan set in uncut gold, weighted the way the Rajput courts wore it.",
    media: heritageCollectionAssets.rajputana,
    href: "/collections#rajputana",
  },
  {
    slug: "mughal",
    name: "Mughal Collection",
    period: "The imperial workshops",
    description: "Meenakari enamel on the reverse, emeralds and pearls on the face.",
    media: heritageCollectionAssets.mughal,
    href: "/collections#mughal",
  },
  {
    slug: "heirloom",
    name: "Heirloom Collection",
    period: "Made to be handed down",
    description: "Commissions designed around a family, sized to be worn without alteration.",
    media: heritageCollectionAssets.heirloom,
    href: "/collections#heirloom",
  },
  {
    slug: "contemporary-heritage",
    name: "Contemporary Heritage",
    period: "The vocabulary, worn now",
    description: "The same jaali, drawn at a weight you can wear to work.",
    media: heritageCollectionAssets.contemporary,
    href: "/collections#contemporary-heritage",
  },
];

export type TaleChapter = {
  numeral: string;
  title: string;
  subtitle: string;
  excerpt: string;
  media: AssetRef;
  href: string;
};

export const TALE_CHAPTERS: TaleChapter[] = [
  {
    numeral: "I",
    title: "Our Tale",
    subtitle: "Who we are",
    excerpt: "Curated to draw out your eternal magnificence.",
    media: img("/images/drive/VD 12.03.25_96736 copy.jpg", "Our Tale - Who we are"),
    href: "/about",
  },
  {
    numeral: "II",
    title: "Our Promise",
    subtitle: "What we stand for",
    excerpt: "Riveted to quality and the spirit of true design, whilst staying authentic.",
    media: craftAssets.finishing,
    href: "/about#promise",
  },
  {
    numeral: "III",
    title: "Our Journey",
    subtitle: "How we came to be",
    excerpt: "A whole new world came about, borne from the spirited dream of our founder.",
    media: img("/images/drive/VD 12.03.25_97059 copy.jpg", "Our Journey - How we came to be"),
    href: "/about#journey",
  },
  {
    numeral: "IV",
    title: "The Unseen",
    subtitle: "What happens behind it",
    excerpt: "A world of forever tales, known for its unique arts and craftsmanship.",
    media: craftAssets.setting,
    href: "/about#unseen",
  },
];

export type CraftStep = {
  step: string;
  title: string;
  description: string;
  media: AssetRef;
};

export const CRAFT_PROCESS: CraftStep[] = [
  {
    step: "01",
    title: "Design",
    description: "A forgotten motif is redrawn by hand before a single stone is chosen.",
    media: craftAssets.design,
  },
  {
    step: "02",
    title: "Stone Selection",
    description: "Diamonds are graded by hand against strict cut and clarity standards.",
    media: craftAssets.sourcing,
  },
  {
    step: "03",
    title: "Handcrafting",
    description: "Master setters place every stone under magnification by hand.",
    media: craftAssets.setting,
  },
  {
    step: "04",
    title: "The Masterpiece",
    description: "Polished, hallmarked and inspected by hand at the bench.",
    media: craftAssets.finishing,
  },
];

export type ArchiveEntry = {
  id: string;
  label: string;
  title: string;
  note: string;
  media: AssetRef;
};

export const ARCHIVE_INTRO = {
  eyebrow: "The Royal Archive",
  title: "Every piece we make is answerable to something older.",
  body: "The house keeps its drawings, commission ledgers and earliest pieces. They are the reference the bench still works against—a quotation rather than an invention.",
  cta: { label: "Enter the Archive", href: "/about#archive" },
} as const;

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: "sketchbook",
    label: "Design ledger",
    title: "The drawings",
    note: "Original sketches, redrawn by hand each time.",
    media: img("/images/drive/VD 12.03.25_97126 copy.jpg", "Original sketches and design studies"),
  },
  {
    id: "portrait",
    label: "Studio portrait",
    title: "The wearers",
    note: "Patrons photographed in their commissions.",
    media: img("/images/drive/VD 12.03.25_96762 copy.jpg", "Royal bridal patron wearing a Vasundhara suite with lotus"),
  },
  {
    id: "ledger",
    label: "Commission record",
    title: "The accounts",
    note: "Handwritten records of what was made and for whom.",
    media: img("/images/drive/VD 12.03.25_97222 copy.jpg", "Handwritten commission records"),
  },
  {
    id: "heirloom-piece",
    label: "Early work",
    title: "The pieces",
    note: "The house's own earliest work, kept and re-photographed.",
    media: img("/images/drive/VD 12.03.25_97147 copy.jpg", "Early archival diamond necklace"),
  },
];

export type Masterpiece = {
  id: string;
  name: string;
  category: string;
  description: string;
  media: AssetRef;
  href: string;
};

export const MASTERPIECES: Masterpiece[] = [
  {
    id: "kalyani-suite",
    name: "The Kalyani Suite",
    category: "Bridal",
    description: "A seven-piece suite in 18k gold built around one uncut centre stone.",
    media: masterpieceAssets.kalyani,
    href: "/collections#kalyani-suite",
  },
  {
    id: "jaali-choker",
    name: "The Jaali Choker",
    category: "Necklaces",
    description: "The pierced stone screens of Deccan architecture, rendered in pave diamond.",
    media: masterpieceAssets.jaali,
    href: "/collections#jaali-choker",
  },
  {
    id: "temple-jhumka",
    name: "Temple Jhumka",
    category: "Earrings",
    description: "A traditional dome silhouette lightened for daily wear.",
    media: masterpieceAssets.jhumka,
    href: "/collections#temple-jhumka",
  },
  {
    id: "navaratna-kada",
    name: "The Navaratna Kada",
    category: "Bangles",
    description: "Nine stones in their prescribed order, set into a single cuff.",
    media: masterpieceAssets.kada,
    href: "/collections#navaratna-kada",
  },
  {
    id: "polki-haar",
    name: "The Polki Haar",
    category: "Necklaces",
    description: "A long uncut-diamond haar finished with pearl drops.",
    media: masterpieceAssets.haar,
    href: "/collections#polki-haar",
  },
  {
    id: "meenakari-ring",
    name: "Meenakari Cocktail Ring",
    category: "Rings",
    description: "Enamelled on the reverse in the Mughal manner.",
    media: masterpieceAssets.ring,
    href: "/collections#meenakari-ring",
  },
];

export type GalleryItem = {
  id: string;
  caption: string;
  media: AssetRef;
  ratio: "portrait" | "landscape" | "square";
};

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "campaign", caption: "Campaign", media: galleryAssets.campaign, ratio: "portrait" },
  { id: "architecture", caption: "Reference", media: galleryAssets.architecture, ratio: "landscape" },
  { id: "artisan", caption: "At the bench", media: galleryAssets.artisan, ratio: "portrait" },
  { id: "closeup", caption: "Setting", media: galleryAssets.closeup, ratio: "square" },
  { id: "event", caption: "Private viewing", media: galleryAssets.event, ratio: "landscape" },
  { id: "showroom-detail", caption: "The house", media: galleryAssets.showroomDetail, ratio: "square" },
];

export const VISIT = {
  eyebrow: "Visit the House",
  title: "Some things have to be seen in the hand.",
  body: "The showroom is open six days a week. A private viewing room can be set aside for commissions, bridal suites and archive pieces. Tell us what you are looking for, and we will have it laid out.",
  media: lifestyleAssets.showroom,
  privateViewing: "Private viewings run outside counter hours, so the room is yours.",
} as const;
