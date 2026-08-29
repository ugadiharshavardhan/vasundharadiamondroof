# Premium 3D / Heritage Build — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Finish the Collections, Our Story, Craftsmanship, Experience and Gallery pages, replace the footer with the parchment/business-card treatment, add a temple-arch "Court" heritage band, and make the whole site read as a premium, immersive CSS-3D experience — on the GSAP/Lenis stack already in the repo.

**Architecture:** A small reusable motion + ornament library (`src/components/motion/*`, `src/animations/*`, `src/components/ornament/*`) built in the codebase's existing `gsap.context(...) + return () => context.revert()` idiom, each component with a `prefers-reduced-motion` settle path and pointer-capability gating. Pages compose those primitives; three bands return to a deep ground for cinematic contrast. No WebGL. No new runtime dependency.

**Tech Stack:** Next.js 16.3.2 (App Router, React 19.2.8, React Compiler on), Tailwind v4 (`@theme` tokens in `src/styles/globals.css`), GSAP 3.15 + ScrollTrigger, Lenis 1.3, `next/image`, `next/font`. TypeScript strict.

**Spec:** `docs/superpowers/specs/2026-08-29-premium-3d-heritage-design.md` (read it alongside this plan; it also builds on `2026-08-28-warm-house-redesign-design.md`).

## Global Constraints

Every task's requirements implicitly include this section.

- **No test runner exists in this repo and none is being added.** The per-task verification cycle is: (1) observe the current/failing state, (2) implement, (3) `npm run typecheck` **and** `npm run lint` pass with no new errors, (4) the task's scripted manual check on `npm run dev` (exact URL / viewport / expected behaviour given per task), (5) commit. `npm run build` is run at phase boundaries (Tasks 1, 14, 19, 24) and must pass.
- **Palette is warm and only warm — no green, no blue** anywhere in CSS, tokens, or linework (`grep -nE "green|blue|#1[0-9a-f]{2}[3-9a-f]|122c29|153f3c|brand-navy|brand-teal|rgba\(12, ?46" src/` stays empty of real usages). The one exception: the two client artworks `public/backgrounds/miniature-pink-palace.jpg` and `miniature-parchment-collage.jpg`, used only as ≤22%-opacity edge/parallax art behind headings or in empty margins, always with the `.filter-antique` CSS filter.
- **Ivory-dominant.** More of every page is ivory/cream than everything else combined (~75/25 contemporary-luxury / heritage-art). Fix an over-coloured page by removing colour, never adding.
- **Every animation honours `prefers-reduced-motion: reduce`** — the page renders fully, nothing stays hidden, no scroll/pointer loop runs. Use `prefersReducedMotion()` / `onReducedMotionChange()` from `src/animations/utils.ts` and export a `settleX()` for each new animation file.
- **Every GSAP effect cleans up.** Wrap tweens/ScrollTriggers in `gsap.context(scope)` and return `() => context.revert()`, mirroring `src/animations/fadeUp.ts`. Client components wire it through `useEffect` with the `apply()` + `onReducedMotionChange` + cleanup pattern of `src/components/motion/Reveal.tsx`.
- **Pointer-only effects** (tilt, magnetic, spotlight) are gated on `hasFinePointer()` and disabled on coarse pointers.
- **No layout shift.** Anything on a scroll/pointer loop animates `transform` / `opacity` / CSS custom properties only — never width/height/top/left/margin. `will-change: transform` is set only while an effect is active and cleared after.
- **`next/image` everywhere** with a correct `sizes` value from `src/lib/performance.ts` (`IMAGE_SIZES`). Heritage/parallax art is `loading="lazy"`, never `priority`.
- **Do not remove the `<!-- BEGIN:nextjs-agent-rules -->` block in `AGENTS.md`.** `next dev` re-adds it; if it shows as modified, commit it with your work.
- **Commit after every task** with a conventional-commit message. Branch is `redesign/warm-house` (already checked out) — commit directly to it.
- Deep-ground text pairs must hit **WCAG AA**; verify with any contrast checker during the task that introduces them (Task 2, Task 14, Task 16).

---

## File Structure

**New — motion library** (`src/animations/` = GSAP logic, `src/components/motion/` = React wrapper, exactly as the existing `fadeUp.ts` ↔ `Reveal.tsx` split):

| File | Responsibility |
|---|---|
| `src/animations/parallax.ts` | scrub `translateY/X` + constant overscale on scroll |
| `src/components/motion/Parallax.tsx` | React wrapper for the above |
| `src/components/motion/TiltCard.tsx` | pointer `rotateX/Y` + glare; self-contained pointer math |
| `src/components/motion/SpotlightCard.tsx` | glass surface, mouse-follow radial light |
| `src/components/motion/MagneticButton.tsx` | magnetic pull wrapper for `Button` |
| `src/animations/marquee.ts` | infinite `xPercent` loop with timeScale control |
| `src/components/motion/Marquee.tsx` | React wrapper; hover-slow, reduced-motion → static scroll row |
| `src/animations/scrollText.ts` | scroll-scrubbed word cascade |
| `src/components/motion/TextReveal.tsx` | **modified** — add `mode="immediate" | "scroll"` |
| `src/components/motion/CountUp.tsx` | number ramps once on scroll-in |
| `src/components/ui/Lightbox.tsx` | controlled image dialog: focus-trap, Esc, arrows, backdrop |

**New — ornament:**

| File | Responsibility |
|---|---|
| `src/components/ornament/TempleArch.tsx` | multifoil arch (built on exported `cuspedArch`), self-drawing on scroll, `columns` toggle |
| `src/components/ornament/ScatterMotif.tsx` | tiling scattered peacock/paisley/sprig SVG pattern, `currentColor`, strength prop |

**New — page / section:**

| File | Responsibility |
|---|---|
| `src/components/landing/TheCourt.tsx` | the new deep-ground temple-arch heritage band |
| `src/app/craftsmanship/page.tsx` | dedicated Craftsmanship route |
| `src/app/experience/page.tsx` | dedicated Experience route |
| `src/components/landing/OccasionPanels.tsx` | Collections' 5 sticky occasion panels |
| `src/components/landing/GalleryGrid.tsx` | Gallery's client grid: filter + lightbox + tilt |
| `src/app/playground/page.tsx` | **temporary** dev harness for the motion library; deleted in Task 24 |

**Modified:** `src/styles/globals.css` (world re-points, `.filter-antique`, rhythm comment), `src/data/assets.ts` (`img()` helper), `src/app/page.tsx`, `src/app/collections/page.tsx`, `src/app/about/page.tsx`, `src/app/gallery/page.tsx`, `src/components/layout/Footer.tsx`, `src/components/navigation/nav-links.ts`, `src/components/sections/PageIntro.tsx` (`frame` prop), `src/components/sections/Timeline.tsx`, `src/components/sections/ValueGrid.tsx` (`variant` prop), `src/components/landing/Craftsmanship.tsx`, `src/components/landing/Experience.tsx`, `src/components/landing/HouseOfVasundhara.tsx`, `src/components/landing/GalleryTeaser.tsx`, `src/components/landing/Gallery.tsx`, `src/components/landing/SignatureCollections.tsx`, `src/components/landing/WornAcrossGenerations.tsx`, `src/components/ornament/HeritageArt.tsx` (`export` on `cuspedArch` + `mulberry32`), `src/components/ornament/HeritageBackground.tsx` (`antique`, `imagePosition` props), `src/components/ornament/TemplePillars.tsx` (visual refine + optional `draw`), `src/app/layout.tsx` (`themeColor`).

---

## Phases

- **Phase 0 — Foundation** (Tasks 1–11): type fix, deep grounds, motion library, Lightbox.
- **Phase 1 — Ornament** (Tasks 12–13): TempleArch, ScatterMotif, antique filter.
- **Phase 2 — Footer** (Task 14).
- **Phase 3 — Court + arch frames** (Tasks 15–16).
- **Phase 4 — Collections** (Tasks 17–19).
- **Phase 5 — Craftsmanship route** (Task 20).
- **Phase 6 — Experience route** (Task 21).
- **Phase 7 — Our Story** (Task 22).
- **Phase 8 — Gallery** (Task 23).
- **Phase 9 — Cleanup + full verification** (Task 24).

Detailed tasks follow in sibling files, one phase per file, to keep each readable:

- `2026-08-29-premium-3d-heritage.phase-0.md`
- `2026-08-29-premium-3d-heritage.phase-1.md`
- `2026-08-29-premium-3d-heritage.phase-2.md`
- `2026-08-29-premium-3d-heritage.phase-3.md`
- `2026-08-29-premium-3d-heritage.phase-4.md`
- `2026-08-29-premium-3d-heritage.phase-5-6.md`
- `2026-08-29-premium-3d-heritage.phase-7-8.md`
- `2026-08-29-premium-3d-heritage.phase-9.md`

Execute the phase files in order. Within a phase, execute tasks in number order.

---

## Deviations from the spec

- **Spec §1 lists a `Pinned` GSAP primitive** (`ScrollTrigger.pin` + `scrub`, matchMedia-gated) for the Collections and Craftsmanship "scroll panels". This plan **does not build it.** GSAP `pin` fights Lenis smooth-scroll (pin-spacing math, `pinType`, refresh timing) and is a common source of CLS. The same effect — "image holds while the copy scrolls past, with a parallax drift" — is delivered with CSS `position: sticky` on the media column plus `<Parallax>` inside its frame (Tasks 18, 20). No JS pin, no Lenis conflict, degrades to a plain stack below `md` for free. If a future section genuinely needs a scrub-linked pin, add it then as its own primitive.
- **Spec §1 lists `motion/Lightbox`**; the spec self-review moved it to **`ui/Lightbox`** (it is a dialog, not a motion component). This plan uses `src/components/ui/Lightbox.tsx`.
- **`ScrollText`** ships as a `mode="scroll"` option on the existing `TextReveal` rather than a separate component, to avoid a near-duplicate word-splitter (Task 8).
