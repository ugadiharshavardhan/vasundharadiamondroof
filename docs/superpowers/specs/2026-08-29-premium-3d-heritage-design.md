# Vasundhara — Premium 3D / Heritage build

**Date:** 2026-08-29
**Branch:** `redesign/warm-house`
**Status:** approved for build
**Builds on:** `2026-08-28-warm-house-redesign-design.md`

## Problem

Five pages are unfinished or incoherent, the footer needs replacing, and the
site does not yet feel like the "premium, immersive, high-end 3D" experience
the client asked for. Concretely:

- `npm run typecheck` fails with 4 errors — a raw `{ src, alt }` object is
  passed where `AssetRef` (`+ tone, variant`) is required, in
  `src/app/page.tsx:22`, `src/app/collections/page.tsx:62`,
  `src/components/landing/GalleryTeaser.tsx:30`,
  `src/components/landing/HouseOfVasundhara.tsx:59`.
- **Collections** (`/collections`) is a mishmash: a bordered card grid
  captioned with raw filenames (`…_24 SNAPS_AUG_037.jpg`), then feature rows,
  then a product showcase. No layout system.
- **Our Story** (`/about`) is text-heavy, opens on the same ivory as the bands
  under it, carries an empty "Craftsmanship" `Section` heading, and duplicates
  the `PROCESS_STEPS` content that also lives in the homepage Craftsmanship band.
- **Craftsmanship** and **Experience** exist only as homepage bands; the nav
  links point at `/#craftsmanship` and `/#experience`.
- **Gallery** (`/gallery`) is a bare `<Gallery/>` in a `pt-24` div — masonry of
  drive/summer photos with filename captions, no intro, no framing.
- **Footer** is a deep `world-workshop` ground with the emblem watermark. The
  client wants the business-card parchment art instead.
- Every `.world-*` class in `globals.css` has been re-pointed to a light warm
  tone (`world-night` is `#eedac0` golden cream, not oxblood), so the page is
  uniformly light and the "cinematic depth / lighting / shadows" direction has
  no contrast to work against.

## Direction (from the client, this round)

- Premium, immersive, high-end 3D feel — Awwwards / premium-SaaS / futuristic
  3D landing page. Polished, minimal, sophisticated, fast on mobile.
- The 3D comes from **layered depth, perspective, CSS 3D transforms, parallax,
  lighting/shadows, and motion** — **not** WebGL. No Three.js / react-three-fiber
  unless a specific section genuinely needs real 3D (none identified).
- Use the **existing GSAP + ScrollTrigger + Lenis** stack for smooth scroll,
  parallax, depth, mouse-follow, tilt, floating elements, cinematic section
  transitions.
- **Origin Kit / Origin UI** = UI foundation. **React Bits** = source of
  interactive/animated components. Both **adapted to the existing design
  system**, not copied blindly or bolted on as a parallel system.
- Animations intentional and sophisticated — never flashy or gimmicky. Avoid
  excessive animation.
- Keep the deep-ground section(s); make them visually immersive.
- Footer: light parchment like the business card; keep the figures, make them
  feel intentional and premium rather than decorative.
- Keep the homepage Craftsmanship / Experience bands as **teasers** — clearly
  clickable, leading to the new dedicated pages. Do not remove them.
- Honour `prefers-reduced-motion`; no layout shift; mobile-safe.

## Ground rhythm (re-introduce depth)

`globals.css` keeps most worlds light, but three bands return to a deep ground
so the depth work has contrast:

| Band | Ground | Note |
|---|---|---|
| Hero (`HomeHero`) | deep oxblood `#1c1512` | cinematic open; `world-night` re-pointed back to oxblood/ivory/gold-leaf |
| The Court *(new)* | deep terracotta `#2b2019` | pink-palace mural glows against it |
| Royal Archive | deep oxblood | reads as a vault |
| Footer *(new)* | light parchment | page now closes light, on purpose |

All other bands stay light. `world-night` is restored to: `--color-background`
oxblood, `--color-surface` a hair lighter, `--color-text-inverse` ivory,
`--color-accent-light` gold-leaf. The chapter-rhythm comment in `globals.css`
is updated to match (Hero DARK, House light, Our Tale light, Craftsmanship
light, Archive DARK, The Court DARK, Experience light, Worn DARK photo, Gallery
light, Reach light, Footer light).

AA contrast re-verified on every re-pointed pair.

## 1 — Shared foundation: motion & ornament library

All new motion components:
- live in `src/components/motion/` with GSAP logic in `src/animations/`,
  mirroring the existing `Reveal` / `fadeUp.ts` split;
- call `prefersReducedMotion()` and settle to the final state when true;
- subscribe to `onReducedMotionChange`;
- kill their ScrollTriggers / listeners on unmount;
- gate mouse-only effects on `hasFinePointer()` (tilt, magnetic, spotlight)
  and disable pinning below `md` via `ScrollTrigger.matchMedia`.

| Component | React Bits idea | Job | New animation file |
|---|---|---|---|
| `Parallax` | Parallax layers | scrub `translateY` / `scale` on scroll; depth layers | `animations/parallax.ts` |
| `TiltCard` | TiltedCard + GlareHover | pointer `rotateX/Y` (CSS `perspective`) + moving glare; media & collection cards | inline (pointer math, no ST) |
| `SpotlightCard` | SpotlightCard | glass surface, mouse-follow radial light; values, private-viewing | inline |
| `MagneticButton` | Magnetic | wraps existing `Button`; magnetic pull toward cursor | inline |
| `Marquee` | ScrollVelocity | infinite horizontal rail, drag + auto, pause on hover | `animations/marquee.ts` |
| `Pinned` | — | `ScrollTrigger.pin` + `scrub` for scroll panels; pin off `< md` | `animations/pinned.ts` |
| `ScrollText` | ScrollFloat / ScrollReveal | scroll-scrubbed word cascade; extends `TextReveal` | `animations/scrollText.ts` |
| `CountUp` | CountUp | number ramps when it enters view | inline (ScrollTrigger once) |

Motion respects the existing token system: durations/eases come from
`animations/utils.ts` (`DURATION`, `EASE`), distances from `REVEAL_DISTANCE`.
No component invents its own timing.

### Ornament

- **`src/components/ornament/TempleArch.tsx`** — a multifoil (cusped) Mughal
  arch drawn in gold `currentColor` line. Props:
  - `draw?: boolean` (default true) — `strokeDashoffset` draw-on tied to a
    ScrollTrigger; settles drawn when reduced-motion;
  - `as?: "frame" | "mask"` — `frame` renders the outline only; `mask` exposes
    a `clipPath`/`mask` an image child can sit inside (the hero already does
    this by hand with `rounded-t-full` — `TempleArch mask` generalises it);
  - `className` for colour (`text-accent` etc).
  Natural ratio recorded so `HeritageBackground`-style sizing works.
- **`TemplePillars.tsx`** reworked to the same line weight / vocabulary as
  `TempleArch` (current paths are crude); same `draw` behaviour.
- Both obey `HeritageBackground` house rules when used as background: anchored
  to an edge, `≤ art-present` (22%) opacity, faded at the seam, never a
  full-bleed wash behind body copy.

### Type-error fix

Add to `src/data/assets.ts`:

```ts
/** Wrap a bare public path in a full AssetRef (real photo, no placeholder). */
export const img = (src: string, alt: string): AssetRef =>
  ({ src, alt, tone: "sand", variant: 0 });
```

Update the 4 failing call sites to use `img(...)`. `Media` and `AssetRef`
are unchanged.

### Reference-art handling

`miniature-pink-palace.jpg` and `miniature-parchment-collage.jpg` contain
blue/teal peacocks and green foliage. They are client-supplied artworks, so
they are treated like the parrot (a photographic exception to "no green / no
blue"): used **only** as low-opacity edge / parallax art (`≤ 22%`), behind
headings or in empty margins, faded at seams, with a warm duotone/sepia CSS
filter (`sepia() saturate() hue-rotate()` tuned warm) so the blues and greens
read as antique tint, never as a UI colour. Never full-bleed, never behind
body copy.

## 2 — Footer (light parchment; replaces the dark footer)

`src/components/layout/Footer.tsx` rebuilt:

- Ground: `--color-brand-parchment` cream, subtle vertical gradient to a hair
  darker at the base. `world-workshop` / `on-inverse` removed.
- Texture layer: a tiled scattered-motif SVG (small peacock + paisley + sprig,
  echoing the business card) at ~7% opacity — new
  `src/components/ornament/ScatterMotif.tsx`.
- Figure layer (the "intentional, premium" part): the lady-with-parrot cropped
  into the bottom-left corner and the peacock / horse-rider into the
  bottom-right, via `HeritageBackground image=` with `place="bottom-left"` /
  `"bottom-right"`, `strength="present"`, warm-duotone filter, faded toward the
  centre and up. They frame the sign-off rather than decorate it — sized so the
  figures' eyelines point inward toward the wordmark, and given a slow
  `Parallax` drift on scroll for depth.
- Text: ink-on-light — `text-text`, `text-muted`, gold-ink (`text-accent`)
  labels. Link hover → `text-accent` / underline.
- Sign-off row (new, above the columns): the wordmark + `SITE_TAGLINE` large in
  the display serif, a `MagneticButton` "Visit the House", and a gold hairline
  rule that draws in on scroll (`ScrollTrigger`, scaleX).
- The five groups stay (brand / explore / connect / visit / legal). The "Visit"
  column echoes the business-card contact block: name + role line, phone,
  email, `@handle`, city list (`HYDERABAD · VIJAYAWADA · VISAKHAPATNAM`) — all
  from `src/data/contact.ts` (no address typed twice).
- `EXPLORE_LINKS` unchanged (already has Craftsmanship / Experience / Gallery).
- `layout.tsx` `viewport.themeColor` stays `#42171c` (mobile chrome matches the
  oxblood hero, which is still the top of the page).

## 3 — Homepage: "The Court" band + inner-page arch frames

### `src/components/landing/TheCourt.tsx` (new)

- Placed in `src/app/page.tsx` **before `RoyalArchive`** (…Craftsmanship
  *light* → The Court *dark* → Royal Archive *dark*). Archive stays adjacent to
  Experience which follows it (*light*), so the only new dark-on-dark seam is
  Court → Archive: a value step carries it (Court terracotta, Archive oxblood)
  plus a thin gold rule at the join. If that still reads heavy in the visual
  pass, fall back to placing `TheCourt` **after `Experience`** (light → dark →
  Worn/photo). Update the `globals.css` rhythm comment to whatever ships.
- Ground: `Section surface="accent"` (the existing deep-terracotta primitive) —
  no new world class.
- Background: `miniature-pink-palace.jpg` as a `Parallax` layer, masked to the
  right/left edge, warm-duotone, `art-quiet`.
- Foreground: an animated `TempleArch` (`as="frame"`, `draw`) framing a
  ~40-word passage on the house's roots in India's royal ateliers (drafted in
  the brand's existing voice; see Copy below).
- Depth: 2–3 cut-out motifs (peacock, blossom cluster) as `Parallax` layers at
  different speeds for float/parallax.
- One `Button variant="link"` → `/about#journey` or `/collections`.

### Inner-page arch frame

`PageIntro` gains `frame?: boolean`. When true it renders `TempleArch`
(`as="frame"`, `draw`, `text-accent`) behind the `SectionHeading` H1, masked so
it sits in the margin and never reduces headline contrast. Applied on
Collections, Our Story, Craftsmanship, Experience, Gallery page intros.

### Copy (the only new prose — within scope)

> **The Court** *(eyebrow)*
> Where the house learned its hand.
> Every motif we set was first drawn for a court — a durbar hall, a
> wedding procession, a queen's own commission. We keep that vocabulary
> and translate it, so what was painted on a palace wall can be worn to
> dinner.

Final wording tuned in the build; length stays ~40 words.

## 4 — Collections page — editorial sticky-scroll

`src/app/collections/page.tsx` rebuilt:

1. `PageIntro` (`frame`) — eyebrow / title / intro unchanged.
2. `SignatureCollections` — kept. The 4 cards gain `TiltCard` wrap + a
   `Parallax` inner image. Offset columns kept.
3. **New Arrivals** — replaces the filename grid. A `Marquee` rail of the
   opening-ceremony photos (`collectionAssets.json`), each in a `TiltCard`,
   **no filename caption** (label reads "New Arrival" or nothing), drag +
   auto-scroll, pause on hover. Heading: "New Arrivals" / short line.
4. **The five occasion collections** (`COLLECTIONS`) → `Pinned` scroll panels,
   numerals I–V: the image pins full-height on one side while the copy scrolls
   past with a `Parallax` offset; CTA per panel (`collectionHref`). Below `md`
   the pin is disabled and each panel renders as a stacked `FeatureRow`
   (existing component) so mobile is a clean vertical read.
5. `ProductShowcase` — kept, light polish (`TiltCard` on the product frames).
6. `CTABand` — kept.

`img()` helper fixes the `:62` type error.

## 5 — `/craftsmanship` — new route

`src/app/craftsmanship/page.tsx`:

- `PageIntro` (`frame`) — "Craftsmanship" / "How a jewel comes to life."
- The jeweller's `SketchNecklace` that **draws itself** on scroll (wrap in a
  draw-on ScrollTrigger; reduced-motion settles it drawn), on warm cream with
  the bench grid behind it (from the current band).
- The 4 `CRAFT_PROCESS` stages as `Pinned` parallax panels (image pins, copy +
  numeral scroll past); stacked `FeatureRow`s below `md`.
- One process photo run large with a `ClipReveal` + `Parallax`.
- `CTABand`.

Homepage `Craftsmanship` band (`src/components/landing/Craftsmanship.tsx`)
**stays as a teaser**: whole band becomes a link affordance to
`/craftsmanship` (hover lift / arrow), its "Discover Our Craftsmanship" button
already points there — repoint from `/about#craft` to `/craftsmanship`.

Nav: `nav-links.ts` — `NAV_LINKS` and `EXPLORE_LINKS` `/#craftsmanship` →
`/craftsmanship`. The homepage band keeps `id="craftsmanship"` (harmless).

## 6 — `/experience` — new route

`src/app/experience/page.tsx`:

- `PageIntro` (`frame`) — "The Experience" / "Some things have to be seen in
  the hand."
- Parallax showroom hero (`VISIT.media`, `treatment="warm"`, `Parallax` +
  `ClipReveal`).
- The 3 ruled detail rows (Showroom / Hours / Private Viewing) from
  `src/data/contact.ts` + `VISIT`.
- A `SpotlightCard` private-viewing invitation (glass, mouse-follow light).
- Directions block — `DIRECTIONS_URL` button + address; static map image only
  if one is dropped in `public/` later (not required).
- `CTABand`.

Homepage `Experience` band (`src/components/landing/Experience.tsx`) **stays as
a teaser**: add a clear "Discover the Experience" `Button variant="link"` →
`/experience` and make the band's media a link. Nav `/#experience` →
`/experience` in `NAV_LINKS` + `EXPLORE_LINKS`.

## 7 — Our Story (`/about`)

- `PageIntro` (`frame`) — unchanged copy.
- **New**: a parallax founder-portrait hero (`lifestyleAssets.founder`,
  `Parallax` + `ClipReveal`) between the intro and the founder `FeatureRow`, so
  the page no longer opens straight into text.
- Founder `FeatureRow` — kept.
- `Timeline` — reworked: a vertical gold line that draws on scroll
  (`strokeDashoffset` / scaleY), entries reveal with a `Parallax` offset,
  `CountUp` on the "25" / "Twenty-Five Years".
- `ValueGrid` (`VALUES`) — items rendered as `SpotlightCard`s.
- The empty "Craftsmanship" `Section` + the duplicated `PROCESS_STEPS`
  `FeatureRow`s are **removed**, replaced by one teaser band (image + line +
  `Button`) linking to `/craftsmanship`.
- `ValueGrid` (`CERTIFICATIONS`) — kept.
- `Quote` — kept, entrance animated.
- `CTABand` — kept.

## 8 — Gallery (`/gallery`)

`src/app/gallery/page.tsx` + `src/components/landing/Gallery.tsx`:

- Add `PageIntro` (`frame`) — "The Archive Gallery" / short line. Remove the
  bare `pt-24` wrapper.
- Royal / Summer masonry kept, but: **filename captions removed**, each tile
  wrapped in `TiltCard` with a scroll-reveal stagger (existing `RevealGroup`)
  and a light `Parallax`.
- **Lightbox** on tile click — a glass modal in `src/components/ui/Lightbox.tsx`
  (Origin UI dialog pattern, built house-styled: focus-trap, `Esc`, backdrop
  click, `prefers-reduced-motion`), showing the image large with prev/next. No
  new dependency.
- Filter toggle: **All / Royal / Summer** (Origin UI segmented-control pattern),
  animated re-layout.
- Closing `CTABand`.

## Components touched / added

**Added:** `motion/Parallax`, `motion/TiltCard`, `motion/SpotlightCard`,
`motion/MagneticButton`, `motion/Marquee`, `motion/Pinned`,
`motion/ScrollText`, `motion/CountUp`; `ui/Lightbox`;
`animations/parallax.ts`, `animations/marquee.ts`, `animations/pinned.ts`,
`animations/scrollText.ts`; `ornament/TempleArch`, `ornament/ScatterMotif`;
`landing/TheCourt`; `app/craftsmanship/page.tsx`, `app/experience/page.tsx`.

**Modified:** `data/assets.ts` (`img` helper), `app/page.tsx`,
`app/collections/page.tsx`, `app/about/page.tsx`, `app/gallery/page.tsx`,
`components/layout/Footer.tsx`, `components/navigation/nav-links.ts`,
`components/sections/PageIntro.tsx` (`frame` prop), `components/landing/`
{`Craftsmanship`, `Experience`, `HouseOfVasundhara`, `GalleryTeaser`,
`Gallery`, `SignatureCollections`}, `components/ornament/TemplePillars.tsx`,
`styles/globals.css` (world re-points + rhythm comment).

**Deleted:** nothing new (the `stories` route / `HeritageTimeline` /
`StoryGrid` deletions from the prior spec still stand and are already staged).

## Performance & accessibility budget

- No WebGL. CSS `transform` / `opacity` only for anything on a scroll or
  pointer loop; `will-change` used sparingly and cleared.
- Every motion component: reduced-motion settle path + ScrollTrigger cleanup.
- Pinned sections use `ScrollTrigger.matchMedia` — no pin, no scrub below `md`;
  verified no CLS.
- Tilt / magnetic / spotlight gated on `hasFinePointer()`.
- `next/image` everywhere with correct `sizes`; heritage art `loading="lazy"`,
  never the LCP element.
- Lenis already gated to fine pointers; unchanged.
- Marquee / parallax loops pause when off-screen (`ScrollTrigger` toggle).

## Verification

- `npm run typecheck` + `npm run lint` + `npm run build` pass.
- Grep gate: no green/blue hex or tokens outside the two heritage-art image
  files and their duotone filter (`brand-navy`, `brand-teal`, `#122c29`,
  `#153f3c`, `rgba(12, 46, 45`, literal `green` / `blue`).
- AA contrast on every re-pointed token pair (the 3 deep grounds + footer).
- `prefers-reduced-motion: reduce` — every page renders fully, nothing hidden,
  no motion loop running.
- Mobile pass (375px): no horizontal scroll, pins disabled, tilt disabled,
  footer figures don't crowd the text.
- Visual pass per page on the dev server against the "premium / immersive"
  bar — deep grounds read cinematic, animation reads intentional not busy.

## Out of scope

New photography, contact-form backend, real 3D/WebGL, copywriting beyond the
~40-word Court passage and relabelling.
