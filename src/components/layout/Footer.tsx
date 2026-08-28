import Link from "next/link";
import Logo from "@/components/navigation/Logo";
import {
  EXPLORE_LINKS,
  VISIT_LINK,
  ENQUIRY_LINK,
} from "@/components/navigation/nav-links";
import SocialIcon from "./SocialIcon";
import EmblemField from "@/components/ornament/Emblem";
import { SOCIAL_LINKS, LEGAL_LINKS } from "@/data/social";
import { SHOWROOM, DIRECTIONS_URL } from "@/data/contact";
import { SITE_TAGLINE } from "@/lib/site";

/**
 * Five groups: the brand, what to explore, how to reach us, where to find
 * us, and the legal line.
 *
 * THE WORKSHOP WORLD, deep heritage teal. The band above it closes on
 * ivory, so the footer is the page's last drop into dark — and it is teal
 * rather than the hero's navy on purpose: the page opens on the night and
 * closes on the workshop, which is the house talking about itself rather
 * than about its jewellery.
 *
 * This is also where the emblem finally gets its full voice. It has run at
 * a whisper in the hero, quiet along the introduction's margin and present
 * behind the archive; here it signs the page off at `signature` strength,
 * which is the only place on the site that strength is allowed.
 *
 * The showroom address, phone and hours are read from src/data/contact.ts —
 * the same source the Visit band and /contact use. Nothing about the house's
 * whereabouts is typed twice anywhere in this app.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="world-workshop on-inverse relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-accent"
      >
        {/* Masked from the top so the emblem builds as the page ends,
            rather than arriving all at once at the seam above it. */}
        <EmblemField
          id="footer"
          scale={124}
          strength="signature"
          className="[mask-image:linear-gradient(to_bottom,transparent_0%,black_45%)]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[var(--container-content)] px-6 py-16 md:px-10 md:py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-4">
            <Logo inverse />

            {/* The tagline signs the page off in the brand's serif, at the
                size of a statement rather than a strapline. It opened the
                site as the hero headline; this is the same sentence closing
                it, which is what makes it a position instead of a caption. */}
            <p className="type-tale-sub max-w-xs text-accent-light">{SITE_TAGLINE}</p>

            <p className="type-small max-w-xs text-muted-inverse">
              A house of royal heritage and vintage jewellery. Twenty-five years spent
              recreating forgotten art, one piece at a time.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Explore" className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="type-label text-accent-light">Explore</h2>
            <ul className="flex flex-col gap-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-small text-muted-inverse transition-colors hover:text-text-inverse"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="type-label text-accent-light">Connect</h2>
            <ul className="flex flex-col gap-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-small inline-flex items-center gap-2 text-muted-inverse transition-colors hover:text-text-inverse"
                  >
                    <SocialIcon label={social.label} />
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="type-small text-muted-inverse transition-colors hover:text-text-inverse"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="type-label text-accent-light">Visit</h2>
            <address className="type-small flex flex-col gap-3 text-muted-inverse not-italic">
              <span>
                {SHOWROOM.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
              <a href={`tel:${SHOWROOM.phoneHref}`} className="hover:text-text-inverse">
                {SHOWROOM.phone}
              </a>
              <a href={`mailto:${SHOWROOM.email}`} className="hover:text-text-inverse">
                {SHOWROOM.email}
              </a>
              <span className="block">{SHOWROOM.hours}</span>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-inverse"
              >
                Get directions
              </a>
            </address>

            <div className="mt-1 flex flex-col gap-2">
              <Link href={VISIT_LINK.href} className="type-label text-text-inverse">
                {VISIT_LINK.label} &rarr;
              </Link>
              <Link href={ENQUIRY_LINK.href} className="type-label text-accent-light">
                {ENQUIRY_LINK.label} &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border-inverse pt-6 text-xs text-muted-inverse md:flex-row md:items-center md:justify-between">
          <span>&copy; {year} Vasundhara Diamond Roofs. All rights reserved.</span>
          <div className="flex gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-text-inverse">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
