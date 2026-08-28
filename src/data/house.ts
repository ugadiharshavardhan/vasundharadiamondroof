import { craftAssets, type AssetRef } from "./assets";

export type ProcessStep = {
  step: string;
  title: string;
  summary: string;
  detail: string;
  media: AssetRef;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Sourcing",
    summary:
      "Every diamond is selected by hand against strict cut and clarity standards, and every gram of gold is certified before it enters the workshop.",
    detail:
      "We buy in small batches from a short list of long-term suppliers, not spot markets — which means we can account for where a stone came from, not just where it was cut.",
    media: craftAssets.sourcing,
  },
  {
    step: "02",
    title: "Design",
    summary:
      "Our design table sketches each piece by hand first, balancing traditional motifs with silhouettes made for daily wear.",
    detail:
      "Jaali lattice, temple domes, paisley — the vocabulary is old. The proportions are drawn for how people actually dress now, rather than for a display case.",
    media: craftAssets.design,
  },
  {
    step: "03",
    title: "Setting",
    summary:
      "Master setters place every stone under magnification, a skill passed down through three generations of the same families.",
    detail:
      "Nothing here is machine-set. A single bridal suite can take one setter upward of forty hours, and it does not move to the next bench until it is right.",
    media: craftAssets.setting,
  },
  {
    step: "04",
    title: "Finishing",
    summary:
      "Each piece is polished, hallmarked, and inspected by hand before it ever reaches a showroom counter.",
    detail:
      "No piece leaves the workshop without a setter's final sign-off — the same person who placed the stones signs off on the finish.",
    media: craftAssets.finishing,
  },
];

/**
 * The house's history now lives in src/data/tale.ts as JOURNEY_CHAPTERS,
 * transcribed from the brochure. The invented 1962 timeline that used to sit
 * here contradicted it — the house is twenty-five years old, not sixty — and
 * was removed rather than kept as a second, wrong source of truth.
 */

export type ValueItem = { title: string; description: string };

/**
 * ⚠ NEEDS CLIENT SIGN-OFF. VALUES and CERTIFICATIONS below are specific,
 * checkable claims about how the house operates — never machine-setting,
 * grading above 0.30ct, BIS hallmarking, supplier traceability — and none of
 * them appear anywhere in the supplied brochure. They were written as
 * placeholder copy. Confirm each one with the client or cut it; a jewellery
 * house cannot publish a certification claim it cannot stand behind.
 */
export const VALUES: ValueItem[] = [
  {
    title: "Hand-Set, Always",
    description:
      "No stone at Vasundhara is machine-set. If a piece can't be finished by hand, we don't make it.",
  },
  {
    title: "Certified, Always",
    description:
      "Every diamond above 0.30ct ships with independent grading certification, and every gold piece is BIS hallmarked.",
  },
  {
    title: "Family-Owned, Always",
    description:
      "Founded by Ms. Vasundhara Kasaraneni, joined by her sister and now the family's second generation — still theirs, and never franchised.",
  },
];

export const CERTIFICATIONS: ValueItem[] = [
  {
    title: "BIS Hallmarked Gold",
    description:
      "Every gram of gold used in a Vasundhara piece carries a BIS hallmark, verified independently of our own workshop.",
  },
  {
    title: "Certified Diamonds",
    description:
      "Diamonds above 0.30ct ship with independent grading certification, so the cut and clarity you're told is the cut and clarity you get.",
  },
  {
    title: "Traceable Sourcing",
    description:
      "We work with a small list of long-term suppliers who can account for where a stone came from, not just where it was cut.",
  },
];
