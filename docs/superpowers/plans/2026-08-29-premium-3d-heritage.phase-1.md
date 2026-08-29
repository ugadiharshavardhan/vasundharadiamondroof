# Phase 1 — Ornament (Tasks 12–13)

Parent plan: `2026-08-29-premium-3d-heritage.md`. Global Constraints apply.

---

### Task 12: `TempleArch` + `cuspedArch` export + `TemplePillars` refine

**Files:**
- Modify: `src/components/ornament/HeritageArt.tsx` — add `export` to `cuspedArch` (~line 211) and to `mulberry32` (~line 48)
- Create: `src/components/ornament/TempleArch.tsx`
- Modify: `src/components/ornament/TemplePillars.tsx`
- Modify: `src/app/playground/page.tsx`

**Interfaces:**
- Consumes: `cuspedArch(x0: number, x1: number, ySpring: number, rise: number, foils?: number): string` — a multifoil-arch path string, springing line to springing line, from `@/components/ornament/HeritageArt`.
- Produces: `<TempleArch className?={string} draw?={boolean} columns?={boolean} />` default export from `@/components/ornament/TempleArch`. Renders an SVG that fills its box (`h-full w-full`), inked in `currentColor`. `draw` (default `true`) scrubs a `strokeDashoffset` reveal tied to scroll; reduced motion renders it fully drawn. `columns` (default `true`) adds the two side shafts.
- Produces: `<TemplePillars className?={string} opacity?={number} draw?={boolean} />` — `draw` new, default `false`; existing call sites (`Craftsmanship`, `HouseOfVasundhara`, `RoyalArchive`) are unchanged.

- [ ] **Step 1: Export the helpers in `HeritageArt.tsx`**

Change `function cuspedArch(` → `export function cuspedArch(`. Change `function mulberry32(` → `export function mulberry32(`. No other change; `PalaceArcade` still calls them locally.

- [ ] **Step 2: Verify nothing broke**

`npm run typecheck` / `npm run lint` → clean. `npm run dev`, `/` — the "Royal Archive" and "House of Vasundhara" bands still show their arcade/pillar art unchanged.

- [ ] **Step 3: Create `src/components/ornament/TempleArch.tsx`**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { cuspedArch } from "./HeritageArt";
import {
  gsap,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * A multifoil (cusped) Mughal arch on two shafts, drawn in one gold ink at a
 * hairline weight — the frame the inner pages open inside, and the motif the
 * Court band is built on.
 *
 * Built on `cuspedArch` from HeritageArt.tsx (the same generator PalaceArcade
 * uses) so the site has ONE arch geometry, not two. Three nested outlines
 * give a flat vector arch the depth of a carved one.
 *
 * `draw`: on scroll-in, each stroke writes itself on via strokeDashoffset,
 * scrubbed between 85% and 35% of the viewport. Reduced motion: fully drawn,
 * no scrub.
 */
const W = 400;
const SPRING = 300;
const RISE = 250;

const NESTED = [
  { pad: 24, rise: RISE, sw: 1.6, op: 1 },
  { pad: 44, rise: RISE - 22, sw: 1, op: 0.6 },
  { pad: 64, rise: RISE - 44, sw: 0.7, op: 0.4 },
];

export default function TempleArch({
  className,
  draw = true,
  columns = true,
}: {
  className?: string;
  draw?: boolean;
  columns?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    registerGsap();

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("[data-draw]"));
    let context: gsap.Context | undefined;

    const apply = () => {
      context?.revert();
      context = undefined;
      if (!draw || prefersReducedMotion()) {
        paths.forEach((p) => {
          p.style.strokeDasharray = "";
          p.style.strokeDashoffset = "";
        });
        return;
      }
      context = gsap.context(() => {
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: svg,
              start: "top 85%",
              end: "top 35%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      }, svg);
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      context?.revert();
    };
  }, [draw]);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} 560`}
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      {NESTED.map((a) => (
        <path
          key={a.pad}
          data-draw
          d={cuspedArch(a.pad, W - a.pad, SPRING, a.rise)}
          strokeWidth={a.sw}
          opacity={a.op}
        />
      ))}

      {columns ? (
        <>
          <path data-draw d={`M24 ${SPRING} L24 560`} strokeWidth="1.6" />
          <path data-draw d={`M${W - 24} ${SPRING} L${W - 24} 560`} strokeWidth="1.6" />
          <path
            data-draw
            d={`M12 ${SPRING} L40 ${SPRING} M14 ${SPRING + 13} L38 ${SPRING + 13}`}
            strokeWidth="0.9"
            opacity="0.7"
          />
          <path
            data-draw
            d={`M${W - 12} ${SPRING} L${W - 40} ${SPRING} M${W - 14} ${SPRING + 13} L${W - 38} ${SPRING + 13}`}
            strokeWidth="0.9"
            opacity="0.7"
          />
        </>
      ) : null}
    </svg>
  );
}
```

- [ ] **Step 4: Rewrite `src/components/ornament/TemplePillars.tsx` (complete file)**

Cleaner fluting + a multifoil capital that echoes the arch, plus an optional `draw`. Existing call sites pass only `className` / `opacity`, so default behaviour is unchanged (static). Write the file exactly as below — no placeholders.

```tsx
"use client";

import { useEffect, useRef } from "react";
import {
  gsap,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

interface TemplePillarsProps {
  className?: string;
  opacity?: number;
  /** Draw the shafts on as the band scrolls in. Default false — the three
   *  existing usages (Craftsmanship, HouseOfVasundhara, RoyalArchive) stay
   *  static and pay no ScrollTrigger cost. */
  draw?: boolean;
}

/** One pillar, springing line to plinth, in a 100×800 box. Mirrored for the
 *  right side by `-scale-x-100` on its wrapper. */
function Shaft() {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      {/* Capital — a cusped echo of the arch */}
      <path data-draw d="M12 14 H88 M20 14 C20 36 80 36 80 14 M30 44 H70 M38 44 C38 60 62 60 62 44" strokeWidth="1.4" />
      <circle data-draw cx="50" cy="88" r="14" strokeWidth="1.2" />
      <path data-draw d="M30 108 H70" strokeWidth="1" opacity="0.7" />
      {/* Fluted shaft — four hairlines */}
      <line data-draw x1="30" y1="116" x2="30" y2="672" strokeWidth="0.9" />
      <line data-draw x1="43" y1="116" x2="43" y2="672" strokeWidth="0.9" />
      <line data-draw x1="57" y1="116" x2="57" y2="672" strokeWidth="0.9" />
      <line data-draw x1="70" y1="116" x2="70" y2="672" strokeWidth="0.9" />
      {/* Shaft rings */}
      <path data-draw d="M26 320 H74 M26 520 H74" strokeWidth="1.1" />
      {/* Base and plinth */}
      <path data-draw d="M28 672 H72 M18 704 H82 M10 740 H90 M10 740 V800 M90 740 V800 M10 800 H90" strokeWidth="1.3" />
    </g>
  );
}

export default function TemplePillars({
  className,
  opacity = 0.18,
  draw = false,
}: TemplePillarsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !draw) return;
    registerGsap();

    const paths = Array.from(
      root.querySelectorAll<SVGGeometryElement>("[data-draw]"),
    );
    let context: gsap.Context | undefined;

    const apply = () => {
      context?.revert();
      context = undefined;
      if (prefersReducedMotion()) return;
      context = gsap.context(() => {
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 90%",
              end: "top 40%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      }, root);
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);
    return () => {
      unsubscribe();
      context?.revert();
    };
  }, [draw]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 flex justify-between overflow-hidden text-[var(--color-brand-gold)]",
        className,
      )}
      style={{ opacity }}
    >
      <svg viewBox="0 0 100 800" preserveAspectRatio="none" className="h-full w-12 md:w-20 lg:w-28">
        <Shaft />
      </svg>
      <svg viewBox="0 0 100 800" preserveAspectRatio="none" className="h-full w-12 -scale-x-100 md:w-20 lg:w-28">
        <Shaft />
      </svg>
    </div>
  );
}
```

Note: `data-draw` is queried as `SVGGeometryElement` so both `<path>` and `<line>` match `getTotalLength()`.

- [ ] **Step 5: Playground block** (`import TempleArch from "@/components/ornament/TempleArch";`):

```tsx
      <section className="mb-[120vh]">
        <h2 className="type-label text-accent mb-6">TempleArch</h2>
        <div className="relative mx-auto h-96 w-80 text-[var(--color-brand-gold)]">
          <TempleArch />
        </div>
        <p className="type-small text-muted mt-4">
          Scroll into view: the arch writes itself on, scrubbed to scroll.
          Reduced motion: fully drawn.
        </p>
      </section>
```

- [ ] **Step 6: Verify**

- `typecheck` / `lint` clean.
- `/playground`: the arch draws on as you scroll toward it, un-draws scrolling back (scrub); shape is a clean cusped arch with two nested echoes and two shafts. Reduced motion: fully drawn, no scrub.
- `/` regression: `HouseOfVasundhara` and `RoyalArchive` pillars look cleaner but are still static (no `draw` passed); no console errors.
- Hydration: reload `/playground` — no "did not match" warning in console (SVG path `d` strings are static, no trig).

- [ ] **Step 7: Commit**

```bash
git add src/components/ornament/HeritageArt.tsx src/components/ornament/TempleArch.tsx src/components/ornament/TemplePillars.tsx src/app/playground/page.tsx
git commit -m "feat: TempleArch ornament + refine TemplePillars"
```

---

### Task 13: `ScatterMotif` + `.filter-antique` + `HeritageBackground` props

**Files:**
- Modify: `src/styles/globals.css` (add `.filter-antique`)
- Create: `src/components/ornament/ScatterMotif.tsx`
- Modify: `src/components/ornament/HeritageBackground.tsx` (add `antique`, `imagePosition` props)
- Modify: `src/app/playground/page.tsx`

**Interfaces:**
- Produces: CSS class `.filter-antique` — warms a colour image toward the house's light and neutralises stray blues/greens.
- Produces: `<ScatterMotif id={string} scale?={number} strength?={number} className?={string} />` default export from `@/components/ornament/ScatterMotif`. `id` must be unique per instance (SVG pattern ids are document-global). Renders an absolutely-positioned tiling field in `currentColor`; `strength` is the opacity (default `0.06`).
- Modifies: `<HeritageBackground>` gains `antique?: boolean` (adds `.filter-antique` to the rendered `<Image>`) and `imagePosition?: string` (sets `object-position` on that `<Image>`, e.g. `"center 30%"`).

- [ ] **Step 1: Add `.filter-antique` to `globals.css`**

After the `.art-exposed` block (end of the heritage-art scale section):

```css
/* ------------------------------------------------------------
   ANTIQUE FILTER

   The two client reference artworks (miniature-pink-palace,
   miniature-parchment-collage) carry blue-green peacocks and green foliage.
   The palette forbids both. This filter warms the whole image toward the
   house's antique light and desaturates the strays enough that they read as
   aged pigment rather than as a colour choice. Only ever on those artworks,
   only at edge/parallax strength.
   ------------------------------------------------------------ */
.filter-antique {
  filter: sepia(0.42) saturate(0.82) hue-rotate(-12deg) brightness(1.03) contrast(0.97);
}
```

- [ ] **Step 2: Create `src/components/ornament/ScatterMotif.tsx`**

```tsx
import { mulberry32 } from "./HeritageArt";
import { cn } from "@/lib/utils";

/**
 * A scattered field of three tiny motifs — a paisley, a five-petal sprig and
 * a peahen silhouette — tiled the way the business card scatters them across
 * its cream. Linework in `currentColor`; set the colour and the opacity
 * (`strength`) on the wrapper. Placement is scattered from a seed so the
 * server and client draw the same field (same technique as CourtBrocade /
 * FloweringTree).
 *
 * NO viewBox on the outer <svg> — like EmblemField, the tile must hold a
 * constant physical size however large the band gets (`patternUnits=
 * "userSpaceOnUse"`), not magnify with it.
 */
export default function ScatterMotif({
  id,
  scale = 108,
  strength = 0.06,
  className,
}: {
  id: string;
  scale?: number;
  strength?: number;
  className?: string;
}) {
  const patternId = `scatter-${id}`;
  const s = scale;
  const rand = mulberry32(id.split("").reduce((a, c) => a + c.charCodeAt(0), 7));

  // four motifs per tile, jittered
  const marks = Array.from({ length: 4 }, () => ({
    x: Math.round(rand() * s * 100) / 100,
    y: Math.round(rand() * s * 100) / 100,
    r: Math.round(rand() * 360),
    k: Math.floor(rand() * 3), // which motif
    z: Math.round((0.7 + rand() * 0.5) * 100) / 100,
  }));

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ opacity: strength }}
    >
      <svg className="h-full w-full" aria-hidden="true" focusable="false" preserveAspectRatio="none">
        <defs>
          <pattern id={patternId} width={s} height={s} patternUnits="userSpaceOnUse">
            {marks.map((m, i) => (
              <g
                key={i}
                transform={`translate(${m.x} ${m.y}) rotate(${m.r}) scale(${m.z})`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              >
                {m.k === 0 ? (
                  /* paisley */
                  <path d="M0 0 C10 -2 12 -12 4 -18 C-6 -24 -16 -16 -12 -6 C-9 1 -4 1 0 0 Z M-2 -8 C0 -10 2 -8 1 -5" />
                ) : m.k === 1 ? (
                  /* five-petal sprig */
                  <g>
                    {[0, 72, 144, 216, 288].map((a) => (
                      <ellipse key={a} cx="0" cy="-5" rx="2.4" ry="4" transform={`rotate(${a})`} />
                    ))}
                    <circle cx="0" cy="0" r="1.2" fill="currentColor" stroke="none" />
                    <path d="M0 4 L0 12" strokeWidth="0.7" />
                  </g>
                ) : (
                  /* peahen silhouette — profile body + short trailing tail */
                  <path d="M-8 4 C-12 -2 -6 -8 0 -7 C4 -6 6 -3 5 0 C4 3 0 5 -3 4 C0 8 8 10 16 8 M-6 -6 C-7 -12 -3 -16 0 -14" />
                )}
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
```

- [ ] **Step 3: Add `antique` + `imagePosition` to `HeritageBackground.tsx`**

In the props destructure (the big `}: { … }` block), add:

```tsx
  antique = false,
  imagePosition,
```

In the props type, add:

```tsx
  /** Warm the image toward the house's antique light + neutralise stray
   *  blue/green. Only for the two client reference artworks. */
  antique?: boolean;
  /** object-position for `image`, e.g. "center 30%". */
  imagePosition?: string;
```

In the `<Image … />` for the `image` branch, change the `className` and add `style`:

```tsx
          <Image
            src={image}
            alt=""
            fill
            loading="lazy"
            sizes={axis === "width" ? "60vw" : "100vw"}
            className={cn("object-cover", antique && "filter-antique")}
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
```

(`cn` is already imported in that file.)

- [ ] **Step 4: Playground block** (`import ScatterMotif from "@/components/ornament/ScatterMotif";`):

```tsx
      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">ScatterMotif + antique filter</h2>
        <div className="relative h-64 overflow-hidden border border-border bg-[var(--color-brand-parchment)] text-[var(--color-brand-rose)]">
          <ScatterMotif id="pg" strength={0.14} />
        </div>
        <img
          src="/backgrounds/miniature-pink-palace.jpg"
          alt=""
          className="filter-antique mt-6 h-48 w-full object-cover"
        />
        <p className="type-small text-muted mt-4">
          Top: a faint scattered motif field, seed-stable. Bottom: the palace
          mural warmed — the blue peacocks should read brown-gold, not blue.
        </p>
      </section>
```

- [ ] **Step 5: Verify**

- `typecheck` / `lint` clean.
- `/playground`: the scatter field tiles evenly at a constant size (resize the window — motifs don't grow); the filtered mural image has no blue/green left reading as blue/green.
- Reload twice — no hydration warning (seed-stable scatter).

- [ ] **Step 6: Commit**

```bash
git add src/styles/globals.css src/components/ornament/ScatterMotif.tsx src/components/ornament/HeritageBackground.tsx src/app/playground/page.tsx
git commit -m "feat: ScatterMotif + antique filter + HeritageBackground props"
```
