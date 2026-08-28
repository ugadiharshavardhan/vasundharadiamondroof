"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { NAV_LINKS, HOME_LINK, VISIT_LINK, ENQUIRY_LINK } from "./nav-links";
import { setScrollLocked } from "@/animations/scroll";
import { revealMenuItems, settleMenuItems } from "@/animations/menu";
import { registerGsap, prefersReducedMotion } from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * The house's front door — a floating pill rather than a full-width bar.
 *
 * WHY IT FLOATS. A full-bleed bar draws a hard horizontal line across the
 * top of every page, and on the homepage that line lands on a full-height
 * dark hero and cuts it in half. Inset and rounded, the nav reads as an
 * object sitting ON the page instead of a lid clamped over it, the hero
 * runs to the top of the viewport where it belongs, and the ivory pill on
 * teal-night becomes part of the composition.
 *
 * THE HEADER BLOCK STILL OWNS --header-height. The <header> keeps that full
 * height and the padding lives inside it, so the pill is
 * `height - 2 × padding`. Everything that offsets against the header — the
 * mobile panel's `top`, every section's `scroll-mt` — keeps working off one
 * number. Do not move the padding onto a wrapper outside <header>.
 *
 * THE PAGE SHOWS THROUGH THE GUTTER, deliberately. Content scrolls past in
 * the strip above and beside the pill; that is what makes it read as
 * floating. It is also why the pill needs a real background and a border
 * rather than a blur — see the note on the panel below.
 *
 * The full nav appears at `lg`, not `md`. Six links plus two actions plus
 * the logo does not survive a 768px viewport without either wrapping or
 * shrinking the type past legibility, so tablets get the panel too.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  // Only the mobile panel covers the page now that the search overlay's
  // trigger has gone from the header — see the note on the actions row.
  const overlayOpen = menuOpen;

  // A quiet cue that the page has moved beneath the header — the pill's
  // shadow deepens, nothing else. No size, padding or position change, so
  // scrolling can never shift the layout underneath it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Suspend Lenis while any full-screen overlay covers the page.
  useEffect(() => {
    setScrollLocked(overlayOpen);
    return () => setScrollLocked(false);
  }, [overlayOpen]);

  // Escape closes the mobile menu — search handles its own Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Staggered item reveal when the mobile panel opens — the panel's own
  // show/hide stays a plain CSS opacity transition (see className below).
  useEffect(() => {
    const items = panelRef.current
      ? Array.from(panelRef.current.querySelectorAll<HTMLElement>("a"))
      : [];
    if (items.length === 0) return;

    if (prefersReducedMotion()) {
      settleMenuItems(items, menuOpen);
      return;
    }

    if (menuOpen) {
      registerGsap();
      const tween = revealMenuItems(items);
      return () => {
        tween?.kill();
      };
    }

    settleMenuItems(items, false);
  }, [menuOpen]);

  function openMenu() {
    setMenuOpen(true);
  }

  /** Hash links share a pathname with the page they sit on, so comparing
   *  pathname alone would mark four items current at once on the homepage. */
  const isCurrent = (href: string) => !href.includes("#") && pathname === href;

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-height)] px-3 py-2.5 sm:px-5 md:px-6 md:py-3">
      <div
        className={cn(
          "relative mx-auto flex h-full w-full max-w-[var(--container-content)] items-center gap-6",
          "rounded-full border border-border bg-background px-4 sm:px-6 lg:px-8",
          "transition-shadow duration-[var(--duration-medium)] ease-[var(--ease-standard)]",
          scrolled
            ? "shadow-[0_16px_40px_-24px_rgba(12,46,45,0.55)]"
            : "shadow-[0_8px_24px_-20px_rgba(12,46,45,0.35)]",
        )}
      >
        <Logo />

        {/* CENTRED ON THE PILL, NOT ON WHAT IS LEFT OVER. In the flow, the
            nav can only centre itself in the space beside the logo, so it
            sits half a logo-width right of true centre — and it would shift
            again the day the logo or the actions change width. Taking it out
            of the flow and centring it on the pill makes its position
            independent of both. */}
        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const active = isCurrent(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "font-nav text-sm tracking-wide whitespace-nowrap transition-colors",
                  "duration-[var(--duration-fast)] hover:text-accent",
                  active ? "text-accent" : "text-text",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* WHAT USED TO BE HERE: a search button, a "Visit the House" text
            link and a filled "Jewellery Enquiry" pill. Together with the
            logo and six nav links they overflowed the pill at 1440 — the
            Visit link was being clipped by the viewport edge — and they
            made the busiest corner of the page the one furthest from the
            content. All three were cut.

            Nothing was lost from the site: Visit and Enquiry both still sit
            at the foot of the mobile panel below, both are in the footer,
            and the landing page closes on a Visit action of its own.

            SEARCH IS THE EXCEPTION AND IS NOW UNREACHABLE.
            <SearchOverlay> still exists and still works, but this button
            was its only trigger. If search should come back, give it a home
            that is not this row — the footer, or a key binding — rather
            than putting the crowding back. */}
        <div className="ml-auto flex items-center lg:hidden">
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span
              className={cn(
                "h-px w-6 bg-text transition-transform duration-[var(--duration-medium)]",
                menuOpen && "translate-y-[3px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-text transition-opacity duration-[var(--duration-medium)]",
                menuOpen ? "opacity-0" : "opacity-100",
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-text transition-transform duration-[var(--duration-medium)]",
                menuOpen && "-translate-y-[3px] -rotate-45",
              )}
            />
          </button>
        </div>
      </div>

      {/*
        NOTE: no backdrop-filter on <header>. A filtered ancestor becomes the
        containing block for position: fixed, which would clip this panel to
        the header's own height instead of the viewport.
      */}
      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!menuOpen}
        className={cn(
          "on-inverse fixed inset-x-0 top-[var(--header-height)] bottom-0 z-40 flex flex-col justify-between",
          "overflow-y-auto bg-surface-inverse px-6 pt-10 pb-10 transition-opacity lg:hidden",
          "duration-[var(--duration-medium)] ease-[var(--ease-standard)]",
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-5">
          {[HOME_LINK, ...NAV_LINKS].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className="font-display text-3xl text-text-inverse transition-colors hover:text-accent-light sm:text-4xl"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 flex shrink-0 flex-col gap-4 border-t border-border-inverse pt-8">
          <Link
            href={VISIT_LINK.href}
            onClick={() => setMenuOpen(false)}
            className="type-label text-text-inverse"
          >
            {VISIT_LINK.label} &rarr;
          </Link>
          <Link
            href={ENQUIRY_LINK.href}
            onClick={() => setMenuOpen(false)}
            className="type-label text-accent-light"
          >
            {ENQUIRY_LINK.label} &rarr;
          </Link>
        </div>
      </div>
    </header>
  );
}
