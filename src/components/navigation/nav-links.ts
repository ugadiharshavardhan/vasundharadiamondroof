export type NavLink = { href: string; label: string };

/**
 * PRIMARY NAVIGATION.
 *
 * Note the mix of routes and hash targets. Craftsmanship, Heritage and
 * Gallery exist today only as bands on the landing page, so they point at
 * those bands rather than at pages that would 404. When the deeper page is
 * built, change the href here and nothing else needs to move: every section
 * already carries the matching `id`.
 *
 * "Stories" was labelled "Journal" and pointed at the same /stories route.
 * The Journal is gone — its landing band and its data file were deleted —
 * and a link still calling itself Journal would have been the last trace of
 * a section that no longer exists anywhere.
 *
 * "Home" is deliberately absent from this list. The logo is the home link on
 * desktop, and repeating it costs a slot in a nav that is already carrying
 * six. It IS shown in the mobile panel, where there is room and where the
 * logo is less obviously a control.
 */
export const NAV_LINKS: NavLink[] = [
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Our Story" },
  { href: "/#craftsmanship", label: "Craftsmanship" },
  { href: "/#heritage", label: "Heritage" },
  { href: "/stories", label: "Stories" },
  { href: "/#gallery", label: "Gallery" },
];

/** Shown above NAV_LINKS in the mobile panel only. */
export const HOME_LINK: NavLink = { href: "/", label: "Home" };

/**
 * The two right-hand actions. Kept out of NAV_LINKS because they are
 * treated differently in every surface that renders them: the header gives
 * Visit a text link and Enquiry a rule beneath it, the footer files them
 * under "Visit", and the mobile panel pins both to the bottom.
 */
/**
 * Points at /contact, not at a landing-page band. It used to be "/#visit",
 * and that band was removed when the page closed on The Reach instead — the
 * showroom address, hours and phone live on /contact and in the footer, and
 * a third copy at the bottom of the landing page was what made that section
 * removable in the first place.
 */
export const VISIT_LINK: NavLink = { href: "/contact", label: "Visit the House" };
export const ENQUIRY_LINK: NavLink = { href: "/contact", label: "Jewellery Enquiry" };

/** Footer column: everything a reader might want to explore. */
export const EXPLORE_LINKS: NavLink[] = [
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Our Story" },
  { href: "/#craftsmanship", label: "Craftsmanship" },
  { href: "/#heritage", label: "Heritage" },
  { href: "/#archive", label: "Archive" },
  { href: "/stories", label: "Stories" },
  { href: "/#gallery", label: "Gallery" },
];
