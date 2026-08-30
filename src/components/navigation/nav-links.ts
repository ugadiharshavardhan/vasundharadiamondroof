export type NavLink = { href: string; label: string };

/**
 * PRIMARY NAVIGATION.
 *
 * Craftsmanship and Experience now have dedicated pages (`/craftsmanship`,
 * `/experience`), joining Collections, Our Story and Gallery. The only hash
 * target left is "Archive" in EXPLORE_LINKS, still a band on the landing
 * page and pointing at that band's `id`; the day it gets its own page the
 * href changes here and nothing else needs to move.
 *
 * "Heritage" and "Stories" were removed in the warm-house redesign. The
 * Heritage Timeline band is gone from the landing page and the /stories
 * route was deleted; a link to either would be the last trace of a section
 * that no longer exists anywhere.
 *
 * "Home" is deliberately absent from this list. The logo is the home link on
 * desktop, and repeating it costs a slot. It IS shown in the mobile panel,
 * where there is room and where the logo is less obviously a control.
 */
export const NAV_LINKS: NavLink[] = [
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Our Story" },
  { href: "/craftsmanship", label: "Craftsmanship" },
  { href: "/#experience", label: "Experience" },
  { href: "/gallery", label: "Gallery" },
];

/** Shown above NAV_LINKS in the mobile panel only. */
export const HOME_LINK: NavLink = { href: "/", label: "Home" };

/**
 * The two right-hand actions. Kept out of NAV_LINKS because they are
 * treated differently in every surface that renders them: the header gives
 * Visit a text link and Enquiry a rule beneath it, the footer files them
 * under "Visit", and the mobile panel pins both to the bottom.
 */
export const VISIT_LINK: NavLink = { href: "/contact", label: "Visit the House" };
export const ENQUIRY_LINK: NavLink = { href: "/contact", label: "Jewellery Enquiry" };

/** Footer column: everything a reader might want to explore. */
export const EXPLORE_LINKS: NavLink[] = [
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Our Story" },
  { href: "/craftsmanship", label: "Craftsmanship" },
  { href: "/#experience", label: "Experience" },
  { href: "/#archive", label: "Archive" },
  { href: "/gallery", label: "Gallery" },
];
