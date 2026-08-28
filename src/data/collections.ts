import { collectionAssets, type AssetRef } from "./assets";

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  media: AssetRef;
  /** Where "explore" leads. Defaults to /collections#slug when unset. */
  href?: string;
};

/**
 * Organized by occasion, not product type — a wedding necklace and a wedding
 * ring both live under "Wedding". Wedding links out to the dedicated bridal
 * experience at /wedding rather than an anchor on this page.
 */
export const COLLECTIONS: Collection[] = [
  {
    slug: "wedding",
    name: "Wedding",
    tagline: "Complete bridal suites, built to be heirlooms.",
    description:
      "Necklace, jhumkas, kadas and rings designed together as one suite — sized for the wedding table and every year after it.",
    media: collectionAssets.wedding,
    href: "/wedding",
  },
  {
    slug: "occasion",
    name: "Occasion",
    tagline: "For the festival, the reception, the night that matters.",
    description:
      "Statement pieces built for the evenings you dress for on purpose — heavier than daily wear, lighter than a full bridal suite.",
    media: collectionAssets.occasion,
  },
  {
    slug: "daily",
    name: "Daily",
    tagline: "Diamonds light enough to forget you're wearing.",
    description:
      "Thin lines, small studs, and bands cut for a desk and a commute — the pieces that don't come off at the end of the day.",
    media: collectionAssets.daily,
  },
  {
    slug: "baby",
    name: "Baby",
    tagline: "The first gold a family gives a child.",
    description:
      "Delicate bangles, anklets and first-ear studs, sized small and finished without a single sharp edge.",
    media: collectionAssets.baby,
  },
  {
    slug: "cocktail",
    name: "Cocktail",
    tagline: "One ring, built to be the only thing anyone notices.",
    description:
      "Larger stones, bolder settings — cocktail pieces are where the workshop is allowed to be a little louder.",
    media: collectionAssets.cocktail,
  },
];

export function collectionHref(collection: Collection): string {
  return collection.href ?? `/collections#${collection.slug}`;
}
