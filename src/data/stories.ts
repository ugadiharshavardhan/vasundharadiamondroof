import { craftAssets, lifestyleAssets, collectionAssets, type AssetRef } from "./assets";

export type StoryCategory = "Craft" | "Heritage" | "Wedding" | "Jewellery";

export type Story = {
  slug: string;
  category: StoryCategory;
  title: string;
  standfirst: string;
  readingTime: string;
  media: AssetRef;
  /** The first story in this list is treated as the featured lead. */
  featured?: boolean;
};

export const STORIES: Story[] = [
  {
    slug: "forty-hours-at-the-bench",
    category: "Craft",
    title: "Forty hours at the bench",
    standfirst:
      "What actually happens in the weeks between a bridal commission and the finished set — told by the setter who built it.",
    readingTime: "6 min",
    media: craftAssets.setting,
    featured: true,
  },
  {
    slug: "three-generations-one-bench",
    category: "Heritage",
    title: "Three generations, one bench",
    standfirst:
      "The workshop has changed hands twice since 1962 and moved once. The bench itself has never left.",
    readingTime: "5 min",
    media: lifestyleAssets.heritage,
  },
  {
    slug: "what-a-wedding-set-carries",
    category: "Wedding",
    title: "What a wedding set carries",
    standfirst:
      "Three families on the pieces they were given, the pieces they passed on, and why almost none of it was ever sold.",
    readingTime: "8 min",
    media: lifestyleAssets.founder,
  },
  {
    slug: "the-jaali-and-the-jeweller",
    category: "Jewellery",
    title: "The jaali and the jeweller",
    standfirst:
      "How the pierced stone screens of Deccan architecture became a diamond lattice you can wear to dinner.",
    readingTime: "4 min",
    media: collectionAssets.necklaces,
  },
];
