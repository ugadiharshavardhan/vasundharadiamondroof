import { collectionAssets, type AssetRef } from "./assets";

/**
 * Individual pieces shown as a gallery, not a catalogue — deliberately no
 * price, stock or cart field.
 *
 * `media` stands in for a plain `image: string` field: every other image in
 * this app goes through the AssetRef contract (src/data/assets.ts) so it can
 * fall back to the placeholder plate until real photography exists. A raw
 * string path would bypass that and break with no photo supplied yet.
 */
export type Product = {
  id: string;
  name: string;
  category: string;
  media: AssetRef;
  description?: string;
};

export const SIGNATURE_PIECES: Product[] = [
  {
    id: "kalyani-bridal-set",
    name: "The Kalyani Set",
    category: "The Bridal Edit",
    description:
      "A seven-piece bridal suite in 18k gold, built around a single uncut centre stone. Roughly four hundred hours at the bench.",
    media: collectionAssets.bridalEdit,
  },
  {
    id: "jaali-choker",
    name: "Jaali Choker",
    category: "Necklaces",
    description:
      "The lattice screens of old Deccan architecture, rendered in pavé diamond and worn close at the throat.",
    media: collectionAssets.necklaces,
  },
  {
    id: "temple-jhumka",
    name: "Temple Jhumka",
    category: "Earrings",
    description:
      "A traditional dome silhouette lightened for daily wear, with diamonds set flush so nothing catches.",
    media: collectionAssets.earrings,
  },
];
