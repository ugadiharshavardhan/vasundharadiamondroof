/**
 * Canonical site URL.
 *
 * PROVISIONAL: the fallback domain is a placeholder and has NOT been verified.
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment to the real domain —
 * metadataBase, robots.txt and sitemap.xml all derive from this one value.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.vasundharadiamondroofs.in";

export const SITE_NAME = "Vasundhara Diamond Roofs";

export const SITE_DESCRIPTION =
  "Vasundhara Diamond Roofs crafts fine diamond jewellery rooted in Indian heritage — bridal sets, necklaces, and everyday diamonds, hand-finished by master artisans.";

/**
 * The brand's own positioning line, and the one string on the site that is
 * not describing the product. It is the homepage headline, the browser-tab
 * title and the footer's sign-off — the same words in all three places on
 * purpose, because a tagline said once is a caption and said three times is
 * a position.
 */
export const SITE_TAGLINE = "Countless Tales of Precious";
