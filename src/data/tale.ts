/**
 * ============================================================
 * BRAND COPY — transcribed from the Vasundhara brochure
 * ============================================================
 *
 * Everything in this file is the brand's OWN printed voice, transcribed from
 * the supplied brochure pages. It is not marketing copy written for the site.
 *
 * Two rules for editing it:
 *   1. Passages marked `verbatim` are quoted exactly. Fix a typo only against
 *      the printed page, never to taste.
 *   2. Anything not in the brochure must be marked `NEEDS CLIENT COPY`, not
 *      invented — this is a jewellery house, and a plausible-sounding award
 *      or founding year that turns out to be wrong is a liability.
 */

export type TalePassage = {
  /** Brochure lockup: a short serif line over a smaller second line. */
  title: string;
  subtitle: string;
  body: string[];
};

/* ------------------------------------------------------------
   SECTION 02 — OUR TALE          (brochure: "The tales of truly precious")
   ------------------------------------------------------------ */
export const TALE_PRECIOUS: TalePassage = {
  title: "The tales",
  subtitle: "of truly precious",
  // verbatim
  body: [
    "Just as the graceful nobility of bygone times, each of Vasundhara's fine pieces are curated to draw out your eternal magnificence. A medley of gold, precious stones, and timeless inspirations, these jewels are designed to empower you and make you feel every bit of the royalty that you are.",
  ],
};

/* ------------------------------------------------------------
   SECTION 03 — THE ERSTWHILE JOURNEY
   (brochure: "A tale of our erstwhile journey")
   ------------------------------------------------------------ */
export const TALE_JOURNEY: TalePassage = {
  title: "A tale",
  subtitle: "of our erstwhile journey",
  // verbatim, all three paragraphs
  body: [
    "25 years ago, a whole new world came about. A world that offered the promise of beauty and glittering tales. Borne from the spirited dream of our Founder and Visionary, Ms. Vasundhara Kasaraneni, this world was the genesis of passion and determination of a woman, who chose to travel the road that was seldom, if ever, travelled back then.",
    "Joined and backed by sister, Neha Anumolu, and later the second generation of the family, Vasundhara, the brand, expanded and grew stronger with every passing year. Since then and till now, Vasundhara has metamorphosised into becoming one of the well-known brands in the country and has touched many shores overseas; with an inclusive tribe of patrons, both new and generational.",
    "At Vasundhara, we strive to recreate forgotten art with our jewellery. Gracing an ensemble of unique and regal masterpieces, each with an especial story to tell. It is little wonder therefore, whether it is an ornate neckpiece or an elegant bracelet, every piece crafted at Vasundhara is a statement of timeless grace.",
  ],
};

export type JourneyChapter = {
  /** Manuscript numeral, not a year — see the note below. */
  numeral: string;
  era: string;
  title: string;
  description: string;
};

/**
 * The journey as five chapters.
 *
 * Deliberately numbered I–V rather than dated. The brochure gives exactly one
 * time reference — "25 years ago" — and pinning 1990 / 2000 / 2010 to the rest
 * would be invention. Swap `era` for real years the moment the client supplies
 * them; nothing else needs to change.
 */
export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    numeral: "I",
    era: "Twenty-five years ago",
    title: "The Dream",
    description:
      "A whole new world came about — one that offered the promise of beauty and glittering tales.",
  },
  {
    numeral: "II",
    era: "The Founder",
    title: "A Road Seldom Travelled",
    description:
      "Borne from the spirited dream of Ms. Vasundhara Kasaraneni, the genesis of the passion and determination of a woman who chose the road few travelled back then.",
  },
  {
    numeral: "III",
    era: "The Kinship",
    title: "Joined and Backed",
    description:
      "Sister Neha Anumolu joined the house, and the brand expanded and grew stronger with every passing year.",
  },
  {
    numeral: "IV",
    era: "The Second Generation",
    title: "Many Shores",
    description:
      "The second generation of the family carried Vasundhara into homes across the country and to many shores overseas.",
  },
  {
    numeral: "V",
    era: "Today",
    title: "Recreating Forgotten Art",
    description:
      "An ensemble of unique and regal masterpieces, each with an especial story to tell — every piece a statement of timeless grace.",
  },
];

/* ------------------------------------------------------------
   SECTION 04 — MILESTONES
   (brochure: "The tale of many milestones reached")
   ------------------------------------------------------------ */
export const TALE_MILESTONES: TalePassage = {
  title: "The tale",
  subtitle: "of many milestones reached",
  // verbatim
  body: [
    "In our journey of curating eternity, Vasundhara has been blessed by the love and appreciation it has received from you, our admirable patrons, and the various national and international boards that acclaim excellence.",
  ],
};

export type Milestone = {
  numeral: string;
  title: string;
  description: string;
  /** false ⇒ awaiting the client's own wording; never present as an award. */
  confirmed: boolean;
};

/**
 * ⚠ NEEDS CLIENT COPY — three of four entries.
 *
 * The brochure page photographs the milestone spread but only one card is
 * fully legible, and even that sentence runs off the crop ("...to initiate").
 * The other three below are drawn from claims the brochure makes elsewhere in
 * its own words — they are true statements about the house, but they are NOT
 * the four awards the printed page lists.
 *
 * Ask the client for: the four milestone titles, their years, and the full
 * ending of the "First Woman Entrepreneur" line.
 */
export const MILESTONES: Milestone[] = [
  {
    numeral: "01",
    title: "First Woman Entrepreneur in the South of India",
    // The printed line continues "…to initiate" and is cut off in the scan.
    description:
      "The first woman entrepreneur in the South of India to initiate a house of this kind.",
    confirmed: true,
  },
  {
    numeral: "02",
    title: "Twenty-Five Years of Curating Eternity",
    description:
      "A quarter century of glittering tales, from a single spirited dream to a house with patrons both new and generational.",
    confirmed: false,
  },
  {
    numeral: "03",
    title: "Known Across Many Shores",
    description:
      "A world of forever tales, recognised for its unique arts and craftsmanship all across the globe.",
    confirmed: false,
  },
  {
    numeral: "04",
    title: "A Second Generation at the Bench",
    description:
      "The family's second generation now carries the craft forward, alongside the founder and her sister.",
    confirmed: false,
  },
];

/* ------------------------------------------------------------
   SECTION 05 — THE UNSEEN      (brochure: "A tale of the unseen")
   ------------------------------------------------------------ */
export const TALE_UNSEEN: TalePassage = {
  title: "A tale",
  subtitle: "of the unseen",
  // verbatim, all five paragraphs
  body: [
    "Vasundhara is a world borne from thought and intent; with every action guided by principles of creating priceless moments for you.",
    "Our world of forever tales is known for its unique arts and craftsmanship all across the globe.",
    "We are mindful of your experience at every point and value the timeless principles of passion and love that meld us together.",
    "We are riveted to quality and the spirit of true design; whilst staying authentic in our weights and measures.",
    "That is how we build our honest world that has you in the centre of it. Ours is a tale fuelled with passion, intent, and above all, unbridled love.",
  ],
};

/* ------------------------------------------------------------
   SECTION 07 — THE ART OF CRAFT
   Sketch → Craft → Jewel. The three stages the brochure's own pencil
   artwork implies, phrased in its voice.
   ------------------------------------------------------------ */
export type CraftStage = {
  step: string;
  title: string;
  description: string;
};

export const CRAFT_STAGES: CraftStage[] = [
  {
    step: "01",
    title: "The Sketch",
    description:
      "Every piece begins as thought and intent on paper — a forgotten motif redrawn, long before a single stone is chosen.",
  },
  {
    step: "02",
    title: "The Craft",
    description:
      "Unique arts and craftsmanship, worked by hand at the bench. This is the part of the tale nobody sees, and the part that takes the longest.",
  },
  {
    step: "03",
    title: "The Jewel",
    description:
      "A regal masterpiece with an especial story to tell — authentic in its weights and measures, and yours to carry forward.",
  },
];

/* ------------------------------------------------------------
   SECTION 08 — BRAND PHILOSOPHY
   The four principles of "A tale of the unseen", pulled out as the
   answer to "why Vasundhara".
   ------------------------------------------------------------ */
export type Principle = { title: string; description: string };

export const PRINCIPLES: Principle[] = [
  {
    title: "Thought and Intent",
    description:
      "Every action is guided by the principle of creating priceless moments for you.",
  },
  {
    title: "Arts and Craftsmanship",
    description:
      "A world of forever tales, known for its unique arts and craftsmanship all across the globe.",
  },
  {
    title: "Authentic Measures",
    description:
      "Riveted to quality and the spirit of true design, whilst staying authentic in our weights and measures.",
  },
  {
    title: "An Honest World",
    description:
      "A tale fuelled with passion, intent, and above all, unbridled love — with you in the centre of it.",
  },
];
