# Phase 2 — Footer (Task 14)

Parent plan: `2026-08-29-premium-3d-heritage.md`. Global Constraints apply.

---

### Task 14: Light parchment footer with framed figures

**Files:**
- Modify: `src/components/layout/Footer.tsx` (full rewrite)
- Reference only (no change): `src/data/contact.ts`, `src/data/social.ts`, `src/lib/site.ts`, `src/components/navigation/nav-links.ts`, `src/components/navigation/Logo.tsx`

**Interfaces:**
- Consumes: `ScatterMotif` (Task 13), `Parallax` (Task 3), `MagneticButton` (Task 6), `HeritageBackground` with `antique` + `imagePosition` (Task 13), `Button`, `Logo`, `SocialIcon`.
- Produces: a `<footer>` on light parchment, ink-on-light text, that ends the page.

**Design notes (from spec §2):**
- Ground `--color-brand-parchment` with a subtle gradient a hair darker at the base. No `world-workshop`, no `on-inverse`.
- `ScatterMotif` texture across the whole footer at ~6% (rose ink).
- One `HeritageBackground image="/backgrounds/miniature-parchment-collage.jpg"` placed `bottom`, full width, `antique`, `imagePosition="center 28%"` (bias to the lady-with-parrot + rider), masked so it lives in the lower band and fades up into the links; wrapped in a slow `Parallax` for depth. This is "the figures, intentional" — a single aged strip the sign-off sits above, not scattered stickers.
- Sign-off row above the columns: wordmark (`Logo`), `SITE_TAGLINE` big in the display serif, a `MagneticButton` "Visit the House", and a gold hairline rule that scales in on scroll (use `Reveal` — it already fades/rises; wrap the rule).
- Five groups kept. The "Visit" column echoes the business-card contact block: a role line, phone, email, an `@handle`, the city list.
- Text tokens: `text-text`, `text-muted`, `text-accent` (gold-ink). Borders `border-border`.
- `Logo` must render dark-on-light here — pass **no** `inverse` prop (default is the light-ground lockup).

- [ ] **Step 1: Observe**

`npm run dev`, scroll to the footer on any page: it is a dark teal/oxblood block with a large emblem watermark. Note the current structure (brand / Explore / Connect / Visit / legal) — it is preserved.

- [ ] **Step 2: Rewrite `src/components/layout/Footer.tsx`**

```tsx
import Link from "next/link";
import Logo from "@/components/navigation/Logo";
import Button from "@/components/ui/Button";
import MagneticButton from "@/components/motion/MagneticButton";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import ScatterMotif from "@/components/ornament/ScatterMotif";
import HeritageBackground from "@/components/ornament/HeritageBackground";
import {
  EXPLORE_LINKS,
  VISIT_LINK,
  ENQUIRY_LINK,
} from "@/components/navigation/nav-links";
import SocialIcon from "./SocialIcon";
import { SOCIAL_LINKS, LEGAL_LINKS } from "@/data/social";
import { SHOWROOM, DIRECTIONS_URL } from "@/data/contact";
import { SITE_TAGLINE } from "@/lib/site";

/**
 * THE PAGE CLOSES LIGHT NOW. Warm parchment, ink-on-light — the same cream
 * the client's business card is printed on. Two art layers, both quiet:
 *
 *   ScatterMotif   a faint rose field of paisley / sprig / peahen, the way
 *                  the card scatters them across its ground.
 *   the collage    ONE aged strip of the miniature-parchment-collage along
 *                  the base — the lady with the parrot, the peacock swing,
 *                  the rider — warmed by `.filter-antique`, fading up into
 *                  the links, drifting slowly on a Parallax. It frames the
 *                  sign-off; it is not decoration scattered over it.
 *
 * The address, phone and hours are read from src/data/contact.ts — the same
 * source /contact and the Experience band use. Nothing about the house's
 * whereabouts is typed twice.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-[linear-gradient(to_bottom,var(--color-brand-parchment),color-mix(in_srgb,var(--color-brand-parchment)_84%,var(--color-brand-oxblood)))] text-text">
      {/* Art layer 1 — scattered field, whole footer */}
      <ScatterMotif id="footer" strength={0.06} className="text-[var(--color-brand-rose)]" />

      {/* Art layer 2 — the aged collage strip along the base. The Parallax
          wrapper is `absolute inset-0`; HeritageBackground pins itself to the
          bottom (`place="bottom"` sizes by HEIGHT as a % of this footer) and
          the mask keeps it a lower-band strip that fades up into the links. */}
      <Parallax
        className="pointer-events-none absolute inset-0"
        distance={44}
        scale={1.12}
      >
        <HeritageBackground
          image="/backgrounds/miniature-parchment-collage.jpg"
          antique
          imagePosition="center 28%"
          place="bottom"
          strength="present"
          scale={{ base: 74, md: 60, lg: 52 }}
          mask="linear-gradient(to top, black 0%, black 46%, transparent 100%)"
        />
      </Parallax>

      <div className="relative mx-auto w-full max-w-[var(--container-content)] px-6 py-16 md:px-10 md:py-20 lg:px-16">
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
            <ul className="flex flex-col gap-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-small text-muted transition-colors hover:text-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="type-label text-accent">Connect</h2>
            <ul className="flex flex-col gap-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-small inline-flex items-center gap-2 text-muted transition-colors hover:text-text"
                  >
                    <SocialIcon label={social.label} />
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="type-small text-muted transition-colors hover:text-text"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit — echoes the business-card contact block */}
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

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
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
```

- [ ] **Step 3: Check `Logo` renders correctly on light**

`grep -n "inverse" src/components/navigation/Logo.tsx`. If `Logo` has an `inverse` prop, we pass nothing (light default) — confirm the light lockup is legible on parchment. If `Logo` is a plain wordmark using `currentColor` / `text-text`, it is already correct. No change expected; note the result.

- [ ] **Step 4: Verify — desktop (1440)**

`npm run dev`, scroll to the footer:
- Ground is warm parchment, darkening slightly at the very bottom.
- The collage strip sits along the base, warmed (no blue/green reads as blue/green), fading up into the link columns, and drifts a little as you scroll the last stretch.
- Scattered rose motif is *just* perceptible, not wallpaper.
- Sign-off: wordmark + tagline + a "Visit the House" button that pulls toward the cursor and springs back; the gold rule fades/rises in once.
- All five groups present; text is dark ink, links darken on hover.
- Contrast: `--color-muted` (`#6e5f50`) on parchment `#e0cdb2` ≥ 4.5:1 — verify; if short, use `--color-text` for the body line and keep `--color-muted` only for the legal row, or darken the ground text to `color-mix(in srgb, var(--color-brand-charcoal) 78%, transparent)`.

- [ ] **Step 5: Verify — tablet (768) & mobile (375)**

- Columns collapse (2-up → 1-up) with no overflow; page body never scrolls sideways.
- The collage strip does not crowd or reduce contrast on the link text at 375px — if it does, lower its `scale` base to `62`, raise the mask black-stop to `56%`, or drop `strength` to `"quiet"`.
- `MagneticButton` shows no movement on touch (coarse pointer) — the button still works as a link.

- [ ] **Step 6: Verify — reduced motion**

Emulate `prefers-reduced-motion: reduce`, reload: the collage strip is static (no parallax), the gold rule is simply present, the button doesn't move. Everything legible.

- [ ] **Step 7: Verify — build & grep**

- `npm run typecheck` / `npm run lint` / `npm run build`: all pass.
- `grep -n "world-workshop\|on-inverse\|EmblemField" src/components/layout/Footer.tsx` → no matches.

- [ ] **Step 8: Commit**

```bash
git add src/components/layout/Footer.tsx
git commit -m "feat: rebuild footer on light parchment with framed collage figures"
```
