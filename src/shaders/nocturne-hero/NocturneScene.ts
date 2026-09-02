export const NOCTURNE_VARIANTS = ["midnight", "solar", "nebula", "abyss"] as const;
export type NocturneVariant = (typeof NOCTURNE_VARIANTS)[number];

export const NOCTURNE_TITLES: Record<NocturneVariant, string> = {
  midnight: "Nocturne — Midnight",
  solar: "Nocturne — Solar",
  nebula: "Nocturne — Nebula",
  abyss: "Nocturne — Abyss",
};

export function buildNocturneDocument(_variant: NocturneVariant): string | undefined {
  return undefined;
}
