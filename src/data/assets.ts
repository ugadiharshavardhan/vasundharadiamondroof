/**
 * ============================================================
 * BRAND ASSET CONTRACT — Vasundhara Diamond Roofs
 * ============================================================
 *
 * STATUS: no client assets have been supplied yet. Every `src` below is
 * `null`, which makes <Media> fall back to the brand placeholder plate.
 *
 * TO GO LIVE WITH A REAL ASSET:
 *   1. Drop the file at exactly the `path` noted in its comment.
 *   2. Change `src: null` to `src: "<that path>"`.
 *   3. Nothing else. Ratios, sizes and alt text are already wired.
 *
 * Do not hardcode asset paths anywhere else in the app — import from here.
 */

/**
 * The five brand tones a placeholder plate can be inked in. There is no
 * navy and no maroon — see the note in components/ui/PlaceholderArt.tsx for
 * why both were removed and why neither should come back.
 *
 * ONE RULE WHEN PICKING A TONE: never give a plate the same value as the
 * ground it will sit on. A `night` plate inside a `.world-jewel` band or a
 * `terracotta` plate inside `.world-earth` disappears into its own
 * background and the section renders as an empty rectangle. Check the
 * chapter table in globals.css for what ground a section is on before
 * assigning here. (This only matters while `src` is null; once real
 * photography lands the tone stops being rendered at all.)
 */
export type PlaceholderTone = "night" | "teal" | "terracotta" | "sand" | "ivory";

export type AssetRef = {
  /** Public path once supplied; null renders the placeholder plate. */
  src: string | null;
  /** Meaningful alternative text. Required whether or not src exists. */
  alt: string;
  /** Placeholder styling used only while src is null. */
  tone: PlaceholderTone;
  variant: number;
};

/** Narrow helper so every entry stays type-checked. */
const asset = (ref: AssetRef): AssetRef => ref;

/**
 * Wrap a bare public path in a full AssetRef. For real images pulled from a
 * generated manifest (driveAssets.json etc.) where there is never a
 * placeholder — tone/variant are inert because `src` is always set.
 */
export const img = (src: string, alt: string): AssetRef => ({
  src,
  alt,
  tone: "sand",
  variant: 0,
});

/* ------------------------------------------------------------
   LOGO & BRAND  →  /public/brand/
   Supply: SVG preferred (scales cleanly in the header at 1x–3x).
   ------------------------------------------------------------ */
export const brandAssets = {
  /** path: /brand/logo-primary.svg — full lockup, dark ink on light */
  logoPrimary: asset({
    src: null,
    alt: "Vasundhara Diamond Roofs",
    tone: "ivory",
    variant: 0,
  }),
  /** path: /brand/logo-inverse.svg — same lockup reversed for dark footers */
  logoInverse: asset({
    src: null,
    alt: "Vasundhara Diamond Roofs",
    tone: "night",
    variant: 0,
  }),
  /** path: /brand/monogram.svg — square mark, favicon & OG fallback */
  monogram: asset({
    src: null,
    alt: "Vasundhara monogram",
    tone: "teal",
    variant: 0,
  }),
} as const;

/* ------------------------------------------------------------
   HERO  →  /public/hero/
   Supply: 2560×1600 minimum, landscape. This is the LCP image —
   it is the one asset that must NOT be lazy-loaded.
   ------------------------------------------------------------ */
export const heroAssets = {
  /**
   * path: /hero/home-primary.jpg — homepage hero, 16:10
   */
  homePrimary: asset({
    src: "/images/drive/VD 12.03.25_96666 copy.jpg",
    alt: "A Vasundhara diamond necklace resting on raw silk",
    tone: "teal",
    variant: 0,
  }),
  /** path: /hero/wedding.jpg — bridal hero, 16:10 */
  wedding: asset({
    src: "/images/drive/VD 12.03.25_96696 copy.jpg",
    alt: "A bride wearing a complete Vasundhara bridal set",
    tone: "terracotta",
    variant: 3,
  }),
  /** path: /hero/about.jpg — workshop hero, 16:10 */
  about: asset({
    src: "/images/drive/VD 12.03.25_96736 copy.jpg",
    alt: "The Vasundhara workshop floor in morning light",
    tone: "night",
    variant: 1,
  }),
} as const;

/* ------------------------------------------------------------
   COLLECTIONS  →  /public/collections/
   Supply: 1200×1500 portrait (4:5). Consistent crop matters more
   than resolution — these sit in a five-across grid.
   ------------------------------------------------------------ */
export const collectionAssets = {
  /** path: /collections/necklaces.jpg */
  necklaces: asset({
    src: "/images/collections/Vasundara Juwel's opening Ceremony_24 SNAPS_AUG_037.jpg",
    alt: "Diamond necklaces from Vasundhara Diamond Roofs",
    tone: "night",
    variant: 1,
  }),
  /** path: /collections/earrings.jpg */
  earrings: asset({
    src: "/images/collections/Vasundara Juwel's opening Ceremony_24 SNAPS_AUG_070.jpg",
    alt: "Diamond earrings and temple-inspired jhumkas",
    tone: "sand",
    variant: 2,
  }),
  /** path: /collections/bangles-bracelets.jpg */
  banglesBracelets: asset({
    src: "/images/collections/Vasundara Juwel's opening Ceremony_24 SNAPS_AUG_073.jpg",
    alt: "Diamond kadas and tennis bracelets",
    tone: "teal",
    variant: 3,
  }),
  /** path: /collections/rings.jpg */
  rings: asset({
    src: "/images/collections/Vasundara Juwel's opening Ceremony_24 SNAPS_AUG_105.jpg",
    alt: "Solitaire and stacking diamond rings",
    tone: "sand",
    variant: 0,
  }),
  /** path: /collections/bridal-edit.jpg */
  bridalEdit: asset({
    src: "/images/collections/Vasundara Juwel's opening Ceremony_24 SNAPS_AUG_145.jpg",
    alt: "A complete Vasundhara bridal diamond set",
    tone: "night",
    variant: 1,
  }),

  /* ---- occasion-based collection covers, one composition each ---- */

  /** path: /collections/wedding.jpg — wide, 3:2 */
  wedding: asset({
    src: "/images/collections/Vasundara Juwel's opening Ceremony_24 SNAPS_AUG_177.jpg",
    alt: "A Vasundhara bridal suite laid out before a wedding",
    tone: "terracotta",
    variant: 2,
  }),
  /** path: /collections/occasion.jpg — portrait, 4:5 */
  occasion: asset({
    src: "/images/drive/VD 12.03.25_97102 copy.jpg",
    alt: "Diamond pieces for festival and celebration wear",
    tone: "teal",
    variant: 1,
  }),
  /** path: /collections/daily.jpg — wide, 3:2 */
  daily: asset({
    src: "/images/summer/VD 11.03.25_ 1088 copy.jpg",
    alt: "Lightweight diamond pieces made for everyday wear",
    tone: "teal",
    variant: 0,
  }),
  /** path: /collections/baby.jpg — square, 1:1 */
  baby: asset({
    src: "/images/summer/VD 11.03.25_ 1132 copy.jpg",
    alt: "A delicate first-jewellery set for a newborn",
    tone: "sand",
    variant: 3,
  }),
  /** path: /collections/cocktail.jpg — portrait, 4:5 */
  cocktail: asset({
    src: "/images/summer/VD 11.03.25_ 1142 copy.jpg",
    alt: "A statement diamond cocktail ring",
    tone: "teal",
    variant: 0,
  }),
} as const;

/* ------------------------------------------------------------
   CRAFTSMANSHIP  →  /public/craftsmanship/
   Supply: 1800×1200 landscape (3:2). Hands, benches, tools —
   process photography, not product shots.
   ------------------------------------------------------------ */
export const craftAssets = {
  /** path: /craftsmanship/sourcing.jpg */
  sourcing: asset({
    src: "/images/summer/VD 11.03.25_ 1088 copy.jpg",
    alt: "Loose diamonds being graded by hand",
    tone: "night",
    variant: 0,
  }),
  /** path: /craftsmanship/design.jpg */
  design: asset({
    src: "/images/summer/VD 11.03.25_ 1132 copy.jpg",
    alt: "A jewellery design being sketched at the bench",
    tone: "terracotta",
    variant: 1,
  }),
  /** path: /craftsmanship/setting.jpg */
  setting: asset({
    src: "/images/summer/VD 11.03.25_ 1142 copy.jpg",
    alt: "A master setter placing a diamond under magnification",
    tone: "sand",
    variant: 2,
  }),
  /** path: /craftsmanship/finishing.jpg */
  finishing: asset({
    src: "/images/summer/VD 11.03.25_ 1333 copy.jpg",
    alt: "A finished piece being polished before hallmarking",
    tone: "night",
    variant: 3,
  }),
} as const;

/* ------------------------------------------------------------
   WEDDING EXPERIENCE  →  /public/wedding/
   Supply: 2000×2500 portrait. Editorial, not product-on-white —
   these carry the Bride / Groom / Engagement story panels.
   ------------------------------------------------------------ */
export const weddingAssets = {
  /** path: /wedding/bride.jpg */
  bride: asset({
    src: "/images/drive/VD 12.03.25_96762 copy.jpg",
    alt: "A bride wearing her complete Vasundhara suite",
    tone: "terracotta",
    variant: 1,
  }),
  /** path: /wedding/groom.jpg */
  groom: asset({
    src: "/images/drive/VD 12.03.25_96819 copy.jpg",
    alt: "A groom's kada and buttons, laid out before the ceremony",
    tone: "sand",
    variant: 3,
  }),
  /** path: /wedding/engagement.jpg */
  engagement: asset({
    src: "/images/drive/VD 12.03.25_96842 copy.jpg",
    alt: "A close, quiet moment at the engagement ring counter",
    tone: "teal",
    variant: 0,
  }),
} as const;

/* ------------------------------------------------------------
   LIFESTYLE & SHOWROOM  →  /public/lifestyle/
   ------------------------------------------------------------ */
export const lifestyleAssets = {
  /** path: /lifestyle/showroom.jpg — 1200×1200 square */
  showroom: asset({
    src: "/images/collections/Vasundara Juwel's opening Ceremony_24 SNAPS_AUG_177.jpg",
    alt: "The Vasundhara Diamond Roofs flagship showroom in Hyderabad",
    tone: "teal",
    variant: 2,
  }),
  /** path: /lifestyle/founder.jpg — 1600×2000 portrait */
  founder: asset({
    src: "/images/drive/VD 12.03.25_96953 copy.jpg",
    alt: "The founder at the original goldsmithing bench",
    tone: "night",
    variant: 1,
  }),
  /** path: /lifestyle/heritage.jpg — 1600×2000 portrait */
  heritage: asset({
    src: "/images/drive/VD 12.03.25_97059 copy.jpg",
    alt: "Three generations of artisans at work",
    tone: "night",
    variant: 2,
  }),
} as const;

/* ------------------------------------------------------------
   VIDEO  →  /public/videos/
   Supply: H.264 MP4 + WebM, 1080p max, muted, under ~4 MB.
   Never autoplayed on mobile — see <Media> usage notes.
   ------------------------------------------------------------ */
export const videoAssets = {
  /** path: /videos/atelier.mp4 — optional ambient workshop loop */
  atelier: null as string | null,
} as const;

/** Flat convenience map for the few one-off references. */
export const brandAssetIndex = {
  ...brandAssets,
  ...heroAssets,
  ...collectionAssets,
  ...weddingAssets,
  ...craftAssets,
  ...lifestyleAssets,
} as const;

/* ============================================================
   LANDING PAGE ASSET GROUPS
   ============================================================
   Added for the heritage landing page. Same contract as everything
   above: drop the file at the noted path, flip src from null, done.
   ============================================================ */

/* ------------------------------------------------------------
   THE HOUSE  ->  /public/house/
   Supply: 1600x2000 portrait. One present-day heritage frame and one
   genuine archival scan - the pairing is the point of the section, so
   the archival image must actually look archival, not filtered.
   ------------------------------------------------------------ */
export const houseAssets = {
  /** path: /house/heritage.jpg - the house today, 4:5 */
  heritage: asset({
    src: "/images/drive/VD 12.03.25_96666 copy.jpg",
    alt: "The House of Vasundhara Royal Heritage Jewellery",
    tone: "night",
    variant: 1,
  }),
  /** path: /house/archival.jpg - an early photograph of the house, 4:5 */
  archival: asset({
    src: "/images/drive/VD 12.03.25_96953 copy.jpg",
    alt: "An early photograph from the Vasundhara family archive",
    tone: "sand",
    variant: 2,
  }),
} as const;

/* ------------------------------------------------------------
   SIGNATURE COLLECTIONS  ->  /public/collections/heritage/
   Supply: 1600x2000 portrait (4:5). Editorial, worn-on-body where
   possible - these are the four houses of the collection, not SKUs.
   ------------------------------------------------------------ */
export const heritageCollectionAssets = {
  /** path: /collections/heritage/rajputana.jpg */
  rajputana: asset({
    src: "/collections/heritage/rajputana.jpg",
    alt: "Rajputana collection - kundan and uncut diamond pieces",
    tone: "terracotta",
    variant: 1,
  }),
  /** path: /collections/heritage/mughal.jpg */
  mughal: asset({
    src: "/collections/heritage/mughal.jpg",
    alt: "Mughal collection - meenakari and emerald-set jewellery",
    tone: "teal",
    variant: 2,
  }),
  /** path: /collections/heritage/heirloom.jpg */
  heirloom: asset({
    src: "/collections/heritage/heirloom.jpg",
    alt: "Heirloom collection - pieces made to be handed down",
    tone: "night",
    variant: 3,
  }),
  /** path: /collections/heritage/contemporary.jpg */
  contemporary: asset({
    src: "/collections/heritage/contemporary.jpg",
    alt: "Contemporary Heritage - traditional motifs, modern silhouettes",
    tone: "sand",
    variant: 0,
  }),
} as const;

/* ------------------------------------------------------------
   THE ROYAL ARCHIVE  ->  /public/archive/
   Supply: scans, not photographs. Ledgers, sketches, letters and
   original prints - keep the paper edges and foxing in frame; the
   section's whole argument is that these are real documents.
   ------------------------------------------------------------ */
export const archiveAssets = {
  /** path: /archive/sketchbook.jpg - a page from the design ledger, 4:5 */
  sketchbook: asset({
    src: "/images/drive/VD 12.03.25_97126 copy.jpg",
    alt: "Original sketches and design studies",
    tone: "teal",
    variant: 0,
  }),
  /** path: /archive/portrait.jpg - an early studio portrait, 4:5 */
  portrait: asset({
    src: "/images/drive/VD 12.03.25_96762 copy.jpg",
    alt: "Royal bridal patron wearing a Vasundhara suite with lotus",
    tone: "night",
    variant: 2,
  }),
  /** path: /archive/ledger.jpg - a handwritten commission record, 3:2 */
  ledger: asset({
    src: "/images/drive/VD 12.03.25_97222 copy.jpg",
    alt: "A handwritten commission record from the house ledger",
    tone: "sand",
    variant: 3,
  }),
  /** path: /archive/heirloom-piece.jpg - an early piece, re-shot, 1:1 */
  heirloomPiece: asset({
    src: "/images/drive/VD 12.03.25_97147 copy.jpg",
    alt: "An early Vasundhara neckpiece, re-photographed for the archive",
    tone: "night",
    variant: 2,
  }),
} as const;

/* ------------------------------------------------------------
   MASTERPIECES  ->  /public/masterpieces/
   Supply: 1600x2000 portrait (4:5), one piece per frame on a plain
   ground. These are shot as objects, not as product listings.
   ------------------------------------------------------------ */
export const masterpieceAssets = {
  /** path: /masterpieces/kalyani-suite.jpg */
  kalyani: asset({
    src: "/masterpieces/kalyani-suite.jpg",
    alt: "The Kalyani Suite, a seven-piece bridal set in 18k gold",
    tone: "teal",
    variant: 0,
  }),
  /** path: /masterpieces/jaali-choker.jpg */
  jaali: asset({
    src: "/masterpieces/jaali-choker.jpg",
    alt: "The Jaali Choker, a pave diamond lattice worn at the throat",
    tone: "ivory",
    variant: 1,
  }),
  /** path: /masterpieces/temple-jhumka.jpg */
  jhumka: asset({
    src: "/masterpieces/temple-jhumka.jpg",
    alt: "Temple Jhumkas, a dome silhouette set flush with diamonds",
    tone: "sand",
    variant: 2,
  }),
  /** path: /masterpieces/navaratna-kada.jpg */
  kada: asset({
    src: "/masterpieces/navaratna-kada.jpg",
    alt: "The Navaratna Kada, nine stones set in a single gold cuff",
    tone: "teal",
    variant: 3,
  }),
  /** path: /masterpieces/polki-haar.jpg */
  haar: asset({
    src: "/masterpieces/polki-haar.jpg",
    alt: "The Polki Haar, a long uncut-diamond necklace with pearl drops",
    tone: "terracotta",
    variant: 2,
  }),
  /** path: /masterpieces/meenakari-ring.jpg */
  ring: asset({
    src: "/masterpieces/meenakari-ring.jpg",
    alt: "A meenakari cocktail ring enamelled on the reverse",
    tone: "sand",
    variant: 3,
  }),
} as const;

/* ------------------------------------------------------------
   EDITORIAL  ->  /public/editorial/
   ------------------------------------------------------------ */
export const editorialAssets = {
  /** path: /editorial/generations.jpg - the full-bleed heritage frame */
  generations: asset({
    src: "/images/drive/VD 12.03.25_96696 copy.jpg",
    alt: "A grandmother fastening her own neckpiece on her granddaughter",
    tone: "terracotta",
    variant: 2,
  }),
} as const;

/* ------------------------------------------------------------
   THE REACH  ->  /public/reach/
   ------------------------------------------------------------ */
export const reachAssets = {
  /** path: /reach/hand-left.png - reaches right, toward the wordmark */
  left: asset({
    src: null,
    alt: "",
    tone: "night",
    variant: 0,
  }),
  /** path: /reach/hand-right.png - reaches left, toward the wordmark */
  right: asset({
    src: null,
    alt: "",
    tone: "night",
    variant: 1,
  }),
} as const;

/* ------------------------------------------------------------
   HONOURS  ->  /public/honours/
   ------------------------------------------------------------ */
export const honourAssets = {
  /** path: /honours/women-entrepreneur-2016.jpg */
  womenEntrepreneur: asset({
    src: "/honours/women-entrepreneur-2016.jpg",
    alt: "The Women Entrepreneur of the Year 2016 citation",
    tone: "teal",
    variant: 3,
  }),
  /** path: /honours/craftsmanship.jpg */
  craftsmanship: asset({
    src: "/honours/craftsmanship.jpg",
    alt: "A citation recognising the house's craftsmanship",
    tone: "sand",
    variant: 1,
  }),
  /** path: /honours/quarter-century.jpg */
  quarterCentury: asset({
    src: "/honours/quarter-century.jpg",
    alt: "Twenty-five years of the house, marked at the showroom",
    tone: "terracotta",
    variant: 0,
  }),
  /** path: /honours/international.jpg */
  international: asset({
    src: "/honours/international.jpg",
    alt: "International recognition for the house's design work",
    tone: "night",
    variant: 2,
  }),
} as const;

/* ------------------------------------------------------------
   GALLERY  ->  /public/gallery/
   ------------------------------------------------------------ */
export const galleryAssets = {
  /** path: /gallery/campaign.jpg - 4:5 portrait */
  campaign: asset({
    src: "/gallery/campaign.jpg",
    alt: "A Vasundhara campaign photograph",
    tone: "terracotta",
    variant: 1,
  }),
  /** path: /gallery/architecture.jpg - 3:2 landscape */
  architecture: asset({
    src: "/gallery/architecture.jpg",
    alt: "Heritage architecture that the collections draw on",
    tone: "teal",
    variant: 2,
  }),
  /** path: /gallery/closeup.jpg - 1:1 square */
  closeup: asset({
    src: "/gallery/closeup.jpg",
    alt: "A close study of stone setting on a finished piece",
    tone: "night",
    variant: 0,
  }),
  /** path: /gallery/artisan.jpg - 4:5 portrait */
  artisan: asset({
    src: "/gallery/artisan.jpg",
    alt: "An artisan at the bench in the Vasundhara workshop",
    tone: "sand",
    variant: 3,
  }),
  /** path: /gallery/event.jpg - 3:2 landscape */
  event: asset({
    src: "/gallery/event.jpg",
    alt: "Guests at a Vasundhara private viewing",
    tone: "teal",
    variant: 1,
  }),
  /** path: /gallery/showroom-detail.jpg - 1:1 square */
  showroomDetail: asset({
    src: "/gallery/showroom-detail.jpg",
    alt: "A detail of the Vasundhara showroom interior",
    tone: "night",
    variant: 0,
  }),
} as const;
