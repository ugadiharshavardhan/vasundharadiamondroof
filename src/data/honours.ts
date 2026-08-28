import { archiveAssets, honourAssets, houseAssets, type AssetRef } from "./assets";

/**
 * ============================================================
 * HERITAGE TIMELINE & HONOURS
 * ============================================================
 *
 * READ THIS BEFORE EDITING A YEAR IN THIS FILE.
 *
 * Exactly one dated fact about this house has been supplied by the client:
 * Women Entrepreneur of the Year, 2016. Everything else the brochure gives
 * is undated — it says "25 years ago" and otherwise speaks in eras.
 *
 * So the entries below carry a `confirmed` flag, and the two dates that are
 * not confirmed are written as what they honestly are:
 *
 *   "c. 2000"  an approximation derived from the brochure's own "25 years
 *              ago". Marked approximate on the page, not printed as fact.
 *   "Today"    an era, because no year was given for it.
 *
 * Do not quietly replace either with a hard year to make the timeline look
 * tidier. A jewellery house that misprints its own founding date has a
 * bigger problem than an untidy timeline. Swap them for real years the
 * moment the client supplies them, and flip `confirmed` when you do.
 */

export type Milestone = {
  /** Display string, not a number — some entries are eras, not years. */
  year: string;
  title: string;
  description: string;
  media: AssetRef | null;
  /** false ⇒ the date or the claim still needs client sign-off. */
  confirmed: boolean;
  /** Renders the year with an "approx." marker. */
  approximate?: boolean;
};

export const TIMELINE_INTRO = {
  eyebrow: "Heritage Timeline",
  title: "Twenty-five years, told in four moments.",
  body: "A house is built slowly and mostly in private. These are the four points at which it changed shape.",
  cta: { label: "Explore Our Journey", href: "/about#journey" },
} as const;

export const TIMELINE: Milestone[] = [
  {
    year: "c. 2000",
    title: "A Road Seldom Travelled",
    description:
      "Vasundhara is founded by Ms. Vasundhara Kasaraneni — the first woman entrepreneur in the South of India to initiate a house of this kind.",
    media: houseAssets.archival,
    confirmed: false,
    approximate: true,
  },
  {
    year: "The Kinship",
    title: "Joined and Backed",
    description:
      "Her sister, Neha Anumolu, joins the house. The brand expands and grows stronger with every passing year.",
    media: archiveAssets.portrait,
    confirmed: false,
  },
  {
    year: "2016",
    title: "Women Entrepreneur of the Year",
    description:
      "The founder is named Women Entrepreneur of the Year, recognising a quarter of a lifetime spent building a house on her own terms.",
    media: honourAssets.womenEntrepreneur,
    confirmed: true,
  },
  {
    year: "Today",
    title: "A Second Generation at the Bench",
    description:
      "The family's second generation now carries the craft forward, and the house has reached patrons across many shores.",
    media: archiveAssets.heirloomPiece,
    confirmed: false,
  },
];

/* ------------------------------------------------------------
   OUR HONOURS
   ------------------------------------------------------------
   Entry one is client-supplied. Entry two is stated in the brochure.
   Entries three and four are the brochure's own claims about the house
   reworded as recognitions — they are true statements, but they are NOT
   named awards, and must not be presented as though they were. Ask the
   client for the real award names, the awarding bodies and the years.
   ------------------------------------------------------------ */
export type Honour = {
  id: string;
  title: string;
  year: string;
  awardedBy: string | null;
  description: string;
  media: AssetRef;
  confirmed: boolean;
};

export const HONOURS_INTRO = {
  eyebrow: "Our Honours",
  title: "Recognition, and what it is worth.",
  body: "An award does not set a stone. But the boards that acclaim excellence have been kind to this house, and our patrons kinder still.",
} as const;

export const HONOURS: Honour[] = [
  {
    id: "women-entrepreneur-2016",
    title: "Women Entrepreneur of the Year",
    year: "2016",
    awardedBy: null,
    description:
      "Awarded to founder Ms. Vasundhara Kasaraneni for building a jewellery house on a road few women had been allowed to travel.",
    media: honourAssets.womenEntrepreneur,
    confirmed: true,
  },
  {
    id: "first-woman-entrepreneur",
    title: "First Woman Entrepreneur in the South of India",
    year: "Founding",
    awardedBy: null,
    description:
      "The first woman in the South of India to initiate a jewellery house of this kind — the distinction the house was built on.",
    media: honourAssets.craftsmanship,
    confirmed: true,
  },
  {
    id: "many-shores",
    title: "Known Across Many Shores",
    year: "Ongoing",
    awardedBy: null,
    description:
      "A world of forever tales, recognised for its unique arts and craftsmanship well beyond the country it was founded in.",
    media: honourAssets.international,
    confirmed: false,
  },
  {
    id: "quarter-century",
    title: "Twenty-Five Years of Curating Eternity",
    year: "Ongoing",
    awardedBy: null,
    description:
      "A quarter century of glittering tales, from a single spirited dream to a house with patrons both new and generational.",
    media: honourAssets.quarterCentury,
    confirmed: false,
  },
];
