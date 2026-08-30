import Link from "next/link";
import Logo from "@/components/navigation/Logo";
import Button from "@/components/ui/Button";
import MagneticButton from "@/components/motion/MagneticButton";
import Reveal from "@/components/motion/Reveal";
import FooterRoyalMural from "@/components/ornament/FooterRoyalMural";
import {
  EXPLORE_LINKS,
  VISIT_LINK,
  ENQUIRY_LINK,
} from "@/components/navigation/nav-links";
import SocialIcon from "./SocialIcon";
import { SOCIAL_LINKS, LEGAL_LINKS } from "@/data/social";
import { SHOWROOM, DIRECTIONS_URL } from "@/data/contact";
import { SITE_TAGLINE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-[#faf4e6] text-text">
      {/* Direct Background: Royal Palace & Peacock Garden Mural with Transparency */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-35">
        <FooterRoyalMural />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(250,244,230,0.65)_0%,rgba(250,244,230,0.35)_50%,rgba(250,244,230,0.85)_100%)]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-content)] px-6 py-16 md:px-10 md:py-20 lg:px-16">
        {/* Sign-off row */}
        <div className="flex flex-col gap-8 pb-14 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-5">
            <Logo />
            <p className="type-tale-sub max-w-md text-accent">{SITE_TAGLINE}</p>
          </div>
          <MagneticButton>
            <Button href={VISIT_LINK.href} variant="primary">
              {VISIT_LINK.label}
            </Button>
          </MagneticButton>
        </div>

        <Reveal>
          <div className="h-px w-full origin-left bg-[var(--color-brand-gold)] opacity-40" />
        </Reveal>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-12 pt-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-4">
            <p className="type-small max-w-xs text-muted">
              A house of royal heritage and vintage jewellery. Twenty-five years
              spent recreating forgotten art, one piece at a time.
            </p>
          </div>

          <nav aria-label="Explore" className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="type-label text-accent">Explore</h2>
            <ul className="type-small flex flex-col gap-3 text-muted">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-text">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="type-label text-accent">Follow</h2>
            <ul className="type-small flex flex-col gap-3 text-muted">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-text"
                  >
                    <SocialIcon label={link.label} />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="type-label text-accent">Visit</h2>
            <address className="type-small flex flex-col gap-3 text-muted not-italic">
              <span>
                {SHOWROOM.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
              <a href={`tel:${SHOWROOM.phoneHref}`} className="hover:text-text">
                {SHOWROOM.phone}
              </a>
              <a href={`mailto:${SHOWROOM.email}`} className="hover:text-text">
                {SHOWROOM.email}
              </a>
              <span className="block">{SHOWROOM.hours}</span>
              <span className="type-label block pt-1 text-accent">
                Hyderabad &middot; Vijayawada &middot; Visakhapatnam
              </span>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text"
              >
                Get directions
              </a>
            </address>

            <div className="mt-1 flex flex-col gap-2">
              <Link href={ENQUIRY_LINK.href} className="type-label text-accent">
                {ENQUIRY_LINK.label} &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-xs text-text md:flex-row md:items-center md:justify-between">
          <span>&copy; {year} Vasundhara Diamond Roofs. All rights reserved.</span>
          <div className="flex gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-text">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
