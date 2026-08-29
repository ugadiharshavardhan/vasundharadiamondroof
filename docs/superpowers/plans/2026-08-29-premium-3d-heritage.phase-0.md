# Phase 0 — Foundation (Tasks 1–11)

Parent plan: `2026-08-29-premium-3d-heritage.md`. Read its **Global Constraints** first — they apply to every task here.

---

### Task 1: `img()` asset helper + fix the 4 `tsc` errors

**Files:**
- Modify: `src/data/assets.ts` (add helper near the `asset()` helper, ~line 43)
- Modify: `src/app/page.tsx:22`
- Modify: `src/app/collections/page.tsx:62`
- Modify: `src/components/landing/GalleryTeaser.tsx` (import + map param rename + line 30)
- Modify: `src/components/landing/HouseOfVasundhara.tsx:59`

**Interfaces:**
- Produces: `export const img: (src: string, alt: string) => AssetRef` from `@/data/assets`.

- [ ] **Step 1: Observe the failing state**

Run: `npm run typecheck`
Expected: 4 errors, all `TS2739 … missing the following properties from type 'AssetRef': tone, variant` at the four sites above.

- [ ] **Step 2: Add the helper**

In `src/data/assets.ts`, immediately after `const asset = (ref: AssetRef): AssetRef => ref;`:

```ts
/**
 * Wrap a bare public path in a full AssetRef. For real images pulled from a
 * generated manifest (driveAssets.json etc.) where there is never a
 * placeholder — tone/variant are inert because `src` is always set.
 */
export const img = (src: string, alt: string): AssetRef => ({
  src,
  alt,
  tone: "sand",
  variant: 0,
});
```

- [ ] **Step 3: Fix `src/app/page.tsx`**

Add to the imports: `import { heroAssets, img } from "@/data/assets";` (merge with the existing `heroAssets` import line). Replace line 22:

```tsx
        media={img(driveAssets[0]?.src ?? "", driveAssets[0]?.alt ?? "Hero image")}
```

- [ ] **Step 4: Fix `src/app/collections/page.tsx`**

This grid is removed in Task 17, but fix it now so `tsc` is green at the end of every task. Add `img` to the existing `import Media from "@/components/ui/Media";` area — actually add a new line: `import { img } from "@/data/assets";`. Replace line 62's `asset={{ src: item.src, alt: item.alt || "Collection image" }}` with:

```tsx
                    asset={img(item.src, item.alt || "Collection image")}
```

- [ ] **Step 5: Fix `src/components/landing/GalleryTeaser.tsx`**

The `.map((img, idx) =>` param collides with the helper name. Rename the param to `preview` and use the helper:

```tsx
import { img } from "@/data/assets";
// ...
              {previewImages.map((preview, idx) => (
                <div key={idx} className="overflow-hidden rounded-sm border border-border">
                  <Media
                    asset={img(preview.src, preview.alt || "Gallery preview")}
                    ratio="portrait"
                    sizes="gridThree"
                    treatment="warm"
                    className="transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
```

- [ ] **Step 6: Fix `src/components/landing/HouseOfVasundhara.tsx`**

Add `import { img } from "@/data/assets";` (there is no existing `@/data/assets` import). Replace the inline object on line 59:

```tsx
              asset={img("/images/bg-art.jpg", "Miniature art with parrot, peacock, and horse")}
```

- [ ] **Step 7: Verify**

Run: `npm run typecheck` → Expected: **no errors**.
Run: `npm run lint` → Expected: no new errors.
Run: `npm run build` → Expected: passes (baseline for later phases).

- [ ] **Step 8: Commit**

```bash
git add src/data/assets.ts src/app/page.tsx src/app/collections/page.tsx src/components/landing/GalleryTeaser.tsx src/components/landing/HouseOfVasundhara.tsx
git commit -m "fix: add img() AssetRef helper and clear 4 type errors"
```

---

### Task 2: Restore three deep grounds

**Files:**
- Modify: `src/styles/globals.css` — `.world-night` (~line 326), `.world-ember` (~line 356), the chapter-rhythm comment (~line 290–305)
- Modify: `src/app/layout.tsx:56` (`themeColor`)

**Interfaces:**
- Produces: `.world-night` and `.world-ember` are deep oxblood grounds with ivory text and gold-leaf accent. Consumed by `HomeHero` (`world-night`), `WornAcrossGenerations` (`world-night`), `RoyalArchive` (`world-ember`).

- [ ] **Step 1: Observe**

`npm run dev`, open `/`. The hero and the "Royal Archive" band render on light golden-cream. Note it — spec calls for both deep.

- [ ] **Step 2: Re-point `.world-night`**

Replace the whole `.world-night { … }` block:

```css
/* WORLD 01 · THE NIGHT — deep oxblood, the site's deepest ground.
   Hero and the full-bleed editorial frame. Photography and antique gold
   both sit better on a warm dark than on a neutral one. */
.world-night {
  --color-background: var(--color-brand-oxblood);
  --color-surface: #2a201b;
  --color-text: var(--color-brand-ivory);
  --color-text-inverse: var(--color-brand-ivory);
  --color-muted: color-mix(in srgb, var(--color-brand-ivory) 74%, transparent);
  --color-muted-inverse: color-mix(in srgb, var(--color-brand-ivory) 74%, transparent);
  --color-accent: var(--color-brand-gold-leaf);
  --color-accent-light: var(--color-brand-gold-leaf);
  --color-border: color-mix(in srgb, var(--color-brand-gold-soft) 26%, transparent);
  background-color: var(--color-background);
  color: var(--color-text);
}
```

- [ ] **Step 3: Re-point `.world-ember`**

Replace the whole `.world-ember { … }` block with the same body as `.world-night` above, but keep its own comment line:

```css
/* WORLD 03 · THE EMBER — deep oxblood, the archive vault. */
.world-ember {
  --color-background: var(--color-brand-oxblood);
  --color-surface: #2a201b;
  --color-text: var(--color-brand-ivory);
  --color-text-inverse: var(--color-brand-ivory);
  --color-muted: color-mix(in srgb, var(--color-brand-ivory) 74%, transparent);
  --color-muted-inverse: color-mix(in srgb, var(--color-brand-ivory) 74%, transparent);
  --color-accent: var(--color-brand-gold-leaf);
  --color-accent-light: var(--color-brand-gold-leaf);
  --color-border: color-mix(in srgb, var(--color-brand-gold-soft) 26%, transparent);
  background-color: var(--color-background);
  color: var(--color-text);
}
```

Leave `.world-workshop`, `.world-leaf`, `.world-court`, `.world-jewel`, `.world-tale`, `.world-earth` exactly as they are.

- [ ] **Step 4: Update the rhythm comment**

In the `THE CHAPTERS` comment block, replace the 10-row table with (Court is inserted at 6, Footer flips to light):

```
      1  Hero                   NIGHT    deep oxblood      DARK
      2  House of Vasundhara    —        ivory            light
      3  Our Tale               RUST     warm terracotta  light
      4  Craftsmanship          —        warm cream       light
      5  Royal Archive          VAULT    deep oxblood     DARK
      6  The Court              COURT    deep terracotta  DARK
      7  Experience             —        ivory            light
      8  Worn Across Gen.       full-bleed photograph     DARK
      9  Gallery                —        warm cream       light
     10  The Reach              —        ivory            light
     11  Footer                 —        light parchment  light

   5→6 is the one dark pair: a value step (oxblood → terracotta) plus a gold
   hairline at the seam carry it. If it reads heavy in review, move The Court
   to sit after Experience instead.
```

- [ ] **Step 5: Align `themeColor`**

`src/app/layout.tsx:56` — the mobile browser chrome should match the hero. Change:

```ts
export const viewport: Viewport = {
  themeColor: "#1c1512",
};
```

- [ ] **Step 6: Verify**

- `npm run dev`, `/`: hero is deep oxblood, headline ivory, eyebrow gold; "Royal Archive" band is deep oxblood; "Worn Across Generations" still reads correctly (it also uses `world-night`).
- Contrast check (any checker): ivory `#F7F1E7` on oxblood `#1c1512` and gold-leaf `#D8BC8A` on `#1c1512` — both must be ≥ 4.5:1. Muted ivory (74%) on oxblood must be ≥ 4.5:1; if not, bump to 80%.
- `npm run typecheck` / `npm run lint`: clean.

- [ ] **Step 7: Commit**

```bash
git add src/styles/globals.css src/app/layout.tsx
git commit -m "feat: restore deep oxblood grounds for hero and archive"
```

---

### Task 3: Playground route + `Parallax`

**Files:**
- Create: `src/app/playground/page.tsx`
- Create: `src/animations/parallax.ts`
- Create: `src/components/motion/Parallax.tsx`

**Interfaces:**
- Produces: `parallax(element, { distance?, axis?, scale? }): () => void` and `settleParallax(element): void` from `@/animations/parallax`.
- Produces: `<Parallax distance?={number} axis?={"x"|"y"} scale?={number} className?={string}>` default export from `@/components/motion/Parallax`. `distance` = total px travel across the element's full scroll pass (default 80). `scale` = constant overscale to hide edges while translating (default 1).

- [ ] **Step 1: Create `src/animations/parallax.ts`**

```ts
import { gsap } from "./utils";

export type ParallaxOptions = {
  /** Total travel in px across the element's full scroll pass. Default 80. */
  distance?: number;
  /** Axis of travel. Default "y". */
  axis?: "x" | "y";
  /** Constant overscale applied for the whole pass, to hide edges revealed
   *  by the translate. Default 1 (none). */
  scale?: number;
};

/**
 * Ties a transform to scroll position: the element sits at -distance/2 when it
 * enters the viewport and +distance/2 when it leaves, interpolated linearly
 * (`scrub`). Transform-only, so it composites and never touches layout.
 * Returns a cleanup that reverts the tween and its ScrollTrigger.
 */
export function parallax(
  element: HTMLElement,
  { distance = 80, axis = "y", scale = 1 }: ParallaxOptions = {},
): () => void {
  const context = gsap.context(() => {
    const key = axis === "y" ? "y" : "x";
    gsap.fromTo(
      element,
      { [key]: -distance / 2, ...(scale !== 1 ? { scale } : {}) },
      {
        [key]: distance / 2,
        ...(scale !== 1 ? { scale } : {}),
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  }, element);

  return () => context.revert();
}

/** Reduced-motion path: rest at origin, no transform. */
export function settleParallax(element: HTMLElement): void {
  gsap.set(element, { x: 0, y: 0, scale: 1, clearProps: "transform" });
}
```

- [ ] **Step 2: Create `src/components/motion/Parallax.tsx`**

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  parallax,
  settleParallax,
  type ParallaxOptions,
} from "@/animations/parallax";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * Depth layer: translates its subtree against scroll. Give a background
 * image `scale={1.15}` so the translate never reveals an edge. Purely
 * presentational — GSAP logic lives in @/animations/parallax.
 */
export default function Parallax({
  children,
  className,
  distance = 80,
  axis = "y",
  scale = 1,
}: { children: ReactNode; className?: string } & ParallaxOptions) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    registerGsap();
    let cleanup: (() => void) | undefined;

    const apply = () => {
      cleanup?.();
      if (prefersReducedMotion()) {
        settleParallax(element);
        cleanup = undefined;
      } else {
        cleanup = parallax(element, { distance, axis, scale });
      }
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, [distance, axis, scale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
```

- [ ] **Step 3: Create the playground harness**

```tsx
// src/app/playground/page.tsx
import type { Metadata } from "next";
import Parallax from "@/components/motion/Parallax";

export const metadata: Metadata = {
  title: "Playground",
  robots: { index: false, follow: false },
};

/**
 * TEMPORARY dev harness for the motion library — deleted in Task 24.
 * Each foundation task adds a labelled block here and verifies it on
 * /playground before wiring the component into a real page.
 */
export default function PlaygroundPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-40">
      <h1 className="type-h1 mb-24">Motion playground</h1>

      <section className="mb-[120vh]">
        <h2 className="type-label text-accent mb-6">Parallax</h2>
        <div className="relative h-64 overflow-hidden border border-border">
          <Parallax className="absolute inset-0" distance={120} scale={1.2}>
            <div className="h-full w-full bg-[var(--color-brand-parchment)]" />
          </Parallax>
        </div>
        <p className="type-small text-muted mt-4">
          Scroll: the parchment block should drift vertically inside its frame,
          slower than the page.
        </p>
      </section>
    </main>
  );
}
```

- [ ] **Step 4: Verify**

- `npm run typecheck` / `npm run lint`: clean.
- `npm run dev`, open `/playground`, scroll slowly past the Parallax block: the inner block drifts against scroll, never revealing an edge (thanks to `scale`), motion is smooth (Lenis).
- DevTools → Rendering → emulate `prefers-reduced-motion: reduce`, reload: the block is static, centred, no transform.

- [ ] **Step 5: Commit**

```bash
git add src/animations/parallax.ts src/components/motion/Parallax.tsx src/app/playground/page.tsx
git commit -m "feat: Parallax motion primitive + playground harness"
```

---

### Task 4: `TiltCard`

**Files:**
- Create: `src/components/motion/TiltCard.tsx`
- Modify: `src/app/playground/page.tsx` (add a verification block)

**Interfaces:**
- Produces: `<TiltCard max?={number} glare?={boolean} scale?={number} className?={string}>` default export from `@/components/motion/TiltCard`. `max` = peak tilt in degrees (default 8). Renders a `<div>` with `transform-style: preserve-3d`; children keep normal flow.

- [ ] **Step 1: Create `src/components/motion/TiltCard.tsx`**

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  gsap,
  prefersReducedMotion,
  hasFinePointer,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * Pointer-driven 3D tilt with a moving glare. Mouse only — on a coarse
 * pointer or under reduced motion it renders as a plain static box.
 * Adapted from React Bits' TiltedCard / GlareHover to the house tokens.
 */
export default function TiltCard({
  children,
  className,
  max = 8,
  glare = true,
  scale = 1.02,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rotX = gsap.quickTo(el, "rotationX", { duration: 0.4, ease: "power2.out" });
    const rotY = gsap.quickTo(el, "rotationY", { duration: 0.4, ease: "power2.out" });
    const scl = gsap.quickTo(el, "scale", { duration: 0.4, ease: "power2.out" });

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      rotX(-(py - 0.5) * 2 * max);
      rotY((px - 0.5) * 2 * max);
      scl(scale);
      if (glare && glareRef.current) {
        glareRef.current.style.setProperty("--gx", `${px * 100}%`);
        glareRef.current.style.setProperty("--gy", `${py * 100}%`);
        gsap.to(glareRef.current, { opacity: 1, duration: 0.3, ease: "power2.out" });
      }
    };
    const onLeave = () => {
      rotX(0);
      rotY(0);
      scl(1);
      if (glareRef.current) gsap.to(glareRef.current, { opacity: 0, duration: 0.5 });
    };

    let bound = false;
    const bind = () => {
      if (bound) return;
      bound = true;
      gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    };
    const unbind = () => {
      if (!bound) return;
      bound = false;
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set(el, { clearProps: "transform,perspective" });
      if (glareRef.current) gsap.set(glareRef.current, { opacity: 0 });
    };

    const apply = () => {
      if (!prefersReducedMotion() && hasFinePointer()) bind();
      else unbind();
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      unbind();
    };
  }, [max, glare, scale]);

  return (
    <div
      ref={ref}
      className={cn("relative [transform-style:preserve-3d]", className)}
    >
      {children}
      {glare ? (
        <span
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-soft-light"
          style={{
            background:
              "radial-gradient(circle at var(--gx,50%) var(--gy,50%), color-mix(in srgb, var(--color-brand-gold-leaf) 50%, transparent), transparent 55%)",
          }}
        />
      ) : null}
    </div>
  );
}
```

Note: if the `mix-blend-soft-light` glare leaves a visible rectangle over a GSAP-`Reveal`-promoted sibling (the bug documented in `HeritageBackground.tsx`), drop `mix-blend-soft-light` and lower the gold-leaf mix to `28%`.

- [ ] **Step 2: Add a playground block**

Under the Parallax block in `src/app/playground/page.tsx`, add (and `import TiltCard from "@/components/motion/TiltCard";`):

```tsx
      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">TiltCard</h2>
        <TiltCard className="border border-border bg-surface p-12">
          <p className="type-h3 text-text">Hover me</p>
        </TiltCard>
        <p className="type-small text-muted mt-4">
          Mouse: tilts toward the cursor with a gold glare, springs back on
          leave. Touch / reduced-motion: static, no transform.
        </p>
      </section>
```

- [ ] **Step 3: Verify**

- `npm run typecheck` / `npm run lint`: clean.
- `/playground` with a mouse: the card tilts ≤ 8° toward the cursor, glare follows, springs back on leave. No console errors.
- Emulate reduced motion → reload: no tilt, no glare, plain box.
- DevTools device toolbar (touch emulation) → reload: no tilt (coarse pointer).

- [ ] **Step 4: Commit**

```bash
git add src/components/motion/TiltCard.tsx src/app/playground/page.tsx
git commit -m "feat: TiltCard pointer-3d motion component"
```

---

### Task 5: `SpotlightCard`

**Files:**
- Create: `src/components/motion/SpotlightCard.tsx`
- Modify: `src/app/playground/page.tsx`

**Interfaces:**
- Produces: `<SpotlightCard className?={string}>` default export from `@/components/motion/SpotlightCard`. Renders a glass-surfaced `<div>` (`border-border`, translucent `surface`, `backdrop-blur-sm`) with a mouse-follow radial highlight. Children render above the highlight.

- [ ] **Step 1: Create `src/components/motion/SpotlightCard.tsx`**

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  prefersReducedMotion,
  hasFinePointer,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * Glassmorphic surface with a cursor-following gold highlight. Mouse only;
 * degrades to a plain translucent panel. Adapted from React Bits'
 * SpotlightCard.
 */
export default function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
      el.style.setProperty("--s-opacity", "1");
    };
    const onLeave = () => el.style.setProperty("--s-opacity", "0");

    const apply = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.setProperty("--s-opacity", "0");
      if (!prefersReducedMotion() && hasFinePointer()) {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
      }
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden border border-border backdrop-blur-sm",
        "bg-[color-mix(in_srgb,var(--color-surface)_82%,transparent)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: "var(--s-opacity,0)",
          background:
            "radial-gradient(340px circle at var(--sx,50%) var(--sy,50%), color-mix(in srgb, var(--color-brand-gold) 20%, transparent), transparent 60%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
```

- [ ] **Step 2: Playground block** (`import SpotlightCard …`):

```tsx
      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">SpotlightCard</h2>
        <SpotlightCard className="p-12">
          <p className="type-h3 text-text">Glass + spotlight</p>
        </SpotlightCard>
        <p className="type-small text-muted mt-4">
          Mouse: a soft gold light tracks the cursor over a frosted panel.
          Touch / reduced-motion: plain frosted panel, no light.
        </p>
      </section>
```

- [ ] **Step 3: Verify** — `typecheck`/`lint` clean; `/playground` mouse shows tracking highlight; reduced-motion + touch show a static frosted panel; no console errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/motion/SpotlightCard.tsx src/app/playground/page.tsx
git commit -m "feat: SpotlightCard glass motion component"
```

---

### Task 6: `MagneticButton`

**Files:**
- Create: `src/components/motion/MagneticButton.tsx`
- Modify: `src/app/playground/page.tsx`

**Interfaces:**
- Produces: `<MagneticButton strength?={number} className?={string}>` default export from `@/components/motion/MagneticButton`. Wraps its child (typically a `<Button>`) in an `inline-block` span that eases toward the cursor while hovered. `strength` default 0.35 (fraction of cursor-offset applied).

- [ ] **Step 1: Create `src/components/motion/MagneticButton.tsx`**

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  gsap,
  prefersReducedMotion,
  hasFinePointer,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * Magnetic hover: the wrapped element eases toward the cursor while the
 * pointer is inside it, springs back on leave. Mouse only. Adapted from
 * React Bits' Magnet.
 */
export default function MagneticButton({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    const apply = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (!prefersReducedMotion() && hasFinePointer()) {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
      } else {
        gsap.set(el, { x: 0, y: 0 });
      }
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}
```

- [ ] **Step 2: Playground block** (`import MagneticButton …`, `import Button from "@/components/ui/Button";`):

```tsx
      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">MagneticButton</h2>
        <MagneticButton>
          <Button href="/playground" variant="secondary">Pull me</Button>
        </MagneticButton>
        <p className="type-small text-muted mt-4">
          Mouse: the button follows the cursor a little, springs back on leave.
          Touch / reduced-motion: no movement.
        </p>
      </section>
```

- [ ] **Step 3: Verify** — `typecheck`/`lint` clean; `/playground` mouse shows the pull + spring-back; the link still navigates on click; reduced-motion/touch show no movement.

- [ ] **Step 4: Commit**

```bash
git add src/components/motion/MagneticButton.tsx src/app/playground/page.tsx
git commit -m "feat: MagneticButton motion wrapper"
```

---

### Task 7: `Marquee`

**Files:**
- Create: `src/animations/marquee.ts`
- Create: `src/components/motion/Marquee.tsx`
- Modify: `src/app/playground/page.tsx`

**Interfaces:**
- Produces: `marquee(track, { pxPerSecond?, direction? }): { setTimeScale(v): void; destroy(): void }` from `@/animations/marquee`. `track` must contain its content **twice**; the loop translates `xPercent: direction * -50`.
- Produces: `<Marquee pxPerSecond?={number} direction?={1|-1} className?={string}>` default export from `@/components/motion/Marquee`. Renders the children twice internally; do **not** pre-duplicate. Hover slows to 15%. Reduced motion → a single static copy in an `overflow-x-auto` row.

- [ ] **Step 1: Create `src/animations/marquee.ts`**

```ts
import { gsap } from "./utils";

export type MarqueeControl = {
  setTimeScale: (v: number) => void;
  destroy: () => void;
};

/**
 * Infinite horizontal loop. `track` holds the content rendered twice; moving
 * it by -50% of its own width lands the second copy exactly where the first
 * was, so the loop is seamless. `ease: "none"`, `repeat: -1`.
 */
export function marquee(
  track: HTMLElement,
  { pxPerSecond = 60, direction = -1 as 1 | -1 } = {},
): MarqueeControl {
  const onePassPx = () => track.scrollWidth / 2;
  const tween = gsap.to(track, {
    xPercent: direction * 50 * -1,
    duration: onePassPx() / pxPerSecond,
    ease: "none",
    repeat: -1,
  });

  const onResize = () => tween.duration(onePassPx() / pxPerSecond);
  window.addEventListener("resize", onResize);

  return {
    setTimeScale: (v: number) =>
      gsap.to(tween, { timeScale: v, duration: 0.3, overwrite: true }),
    destroy: () => {
      window.removeEventListener("resize", onResize);
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
    },
  };
}
```

- [ ] **Step 2: Create `src/components/motion/Marquee.tsx`**

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { marquee, type MarqueeControl } from "@/animations/marquee";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * Infinite auto-scrolling rail. Adapted from React Bits' ScrollVelocity —
 * pass the row of items once as children; the component renders the second
 * copy. Hover slows it; reduced motion makes it a normal scrollable row.
 */
export default function Marquee({
  children,
  className,
  pxPerSecond = 60,
  direction = -1,
}: {
  children: ReactNode;
  className?: string;
  pxPerSecond?: number;
  direction?: 1 | -1;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    registerGsap();

    let ctl: MarqueeControl | undefined;
    const apply = () => {
      ctl?.destroy();
      ctl = undefined;
      reduced.current = prefersReducedMotion();
      if (!reduced.current) ctl = marquee(track, { pxPerSecond, direction });
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    const slow = () => ctl?.setTimeScale(0.15);
    const resume = () => ctl?.setTimeScale(1);
    track.addEventListener("pointerenter", slow);
    track.addEventListener("pointerleave", resume);

    return () => {
      unsubscribe();
      track.removeEventListener("pointerenter", slow);
      track.removeEventListener("pointerleave", resume);
      ctl?.destroy();
    };
  }, [pxPerSecond, direction]);

  return (
    <div
      className={cn(
        "relative w-full",
        prefersReducedMotion() ? "overflow-x-auto" : "overflow-hidden",
        className,
      )}
    >
      <div ref={trackRef} className="flex w-max">
        <div className="flex shrink-0 gap-6 pr-6">{children}</div>
        {!prefersReducedMotion() ? (
          <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}
```

Note: `prefersReducedMotion()` is called in render for the initial markup; the effect's `onReducedMotionChange` handles a mid-session toggle by re-running `apply()` (which rebuilds/destroys the tween). A toggle will not re-render the second copy until the next navigation — acceptable for this control.

- [ ] **Step 3: Playground block** (`import Marquee …`):

```tsx
      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">Marquee</h2>
        <Marquee pxPerSecond={50}>
          {["Rajputana", "Mughal", "Heirloom", "Contemporary", "Temple", "Polki"].map((t) => (
            <span key={t} className="type-h3 text-text whitespace-nowrap border border-border px-8 py-6">
              {t}
            </span>
          ))}
        </Marquee>
        <p className="type-small text-muted mt-4">
          Auto-scrolls left, seamless loop, slows on hover. Reduced motion: a
          single row you can scroll by hand.
        </p>
      </section>
```

- [ ] **Step 4: Verify** — `typecheck`/`lint` clean; `/playground`: the rail scrolls continuously with no visible seam/jump at the wrap point, slows on hover, resumes on leave; resize the window — speed stays consistent; reduced motion → one row, horizontally scrollable, no auto-motion.

- [ ] **Step 5: Commit**

```bash
git add src/animations/marquee.ts src/components/motion/Marquee.tsx src/app/playground/page.tsx
git commit -m "feat: Marquee infinite-rail motion component"
```

---

### Task 8: `TextReveal` scroll mode + `scrollText.ts`

**Files:**
- Create: `src/animations/scrollText.ts`
- Modify: `src/components/motion/TextReveal.tsx`
- Modify: `src/app/playground/page.tsx`

**Interfaces:**
- Produces: `scrollText(container, words): () => void` and `settleScrollText(words): void` from `@/animations/scrollText`.
- Modifies: `<TextReveal>` gains `mode?: "immediate" | "scroll"` (default `"immediate"`, preserving every current call site). `"scroll"` scrubs each word from faint to full as the block passes through the viewport.

- [ ] **Step 1: Create `src/animations/scrollText.ts`**

```ts
import { gsap } from "./utils";

/**
 * Scroll-scrubbed word cascade: words start faint and low, and each lifts to
 * full as the container scrolls from 80% to 55% of the viewport. Linked to
 * scroll position (`scrub`), unlike textReveal which fires once.
 */
export function scrollText(container: HTMLElement, words: HTMLElement[]): () => void {
  if (words.length === 0) return () => {};

  const context = gsap.context(() => {
    gsap.set(words, { opacity: 0.18, y: "0.16em" });
    gsap.to(words, {
      opacity: 1,
      y: 0,
      ease: "none",
      stagger: 0.4,
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        end: "bottom 55%",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  }, container);

  return () => context.revert();
}

/** Reduced-motion path: every word at rest. */
export function settleScrollText(words: HTMLElement[]): void {
  if (words.length > 0) gsap.set(words, { opacity: 1, y: 0 });
}
```

- [ ] **Step 2: Modify `src/components/motion/TextReveal.tsx`**

Add the import:

```tsx
import { scrollText, settleScrollText } from "@/animations/scrollText";
```

Add `mode` to the props type and signature:

```tsx
export default function TextReveal({
  text,
  className,
  delay = 0,
  mode = "immediate",
}: {
  text: string;
  className?: string;
  delay?: number;
  mode?: "immediate" | "scroll";
}) {
```

In the effect, replace the `apply` function body so it branches on `mode` (keep everything else — the `wordEls` query, the `onReducedMotionChange` subscription, the return cleanup):

```tsx
    const apply = () => {
      cleanup?.();
      if (prefersReducedMotion()) {
        if (mode === "scroll") settleScrollText(wordEls);
        else settleTextReveal(wordEls);
        cleanup = undefined;
      } else if (mode === "scroll") {
        cleanup = scrollText(container, wordEls);
      } else {
        cleanup = textReveal(wordEls, { delay });
      }
    };
```

Add `mode` to the effect dependency array: `}, [text, delay, mode]);`

- [ ] **Step 3: Playground block** (`import TextReveal from "@/components/motion/TextReveal";`):

```tsx
      <section className="mb-[110vh]">
        <h2 className="type-label text-accent mb-6">TextReveal mode=&quot;scroll&quot;</h2>
        <p className="type-h3 text-text">
          <TextReveal
            mode="scroll"
            text={"Where the house\nlearned its hand."}
          />
        </p>
        <p className="type-small text-muted mt-4">
          Scroll through: words brighten one after another, tied to scroll
          position. Reduced motion: all words solid immediately.
        </p>
      </section>
```

- [ ] **Step 4: Verify** — `typecheck`/`lint` clean; existing hero headline on `/` still animates as before (regression check — `mode` defaults to `immediate`); `/playground` scroll mode scrubs with scroll; scrolling back up dims the words again (scrub is bidirectional); reduced motion → solid.

- [ ] **Step 5: Commit**

```bash
git add src/animations/scrollText.ts src/components/motion/TextReveal.tsx src/app/playground/page.tsx
git commit -m "feat: TextReveal scroll-scrubbed mode"
```

---

### Task 9: `CountUp`

**Files:**
- Create: `src/components/motion/CountUp.tsx`
- Modify: `src/app/playground/page.tsx`

**Interfaces:**
- Produces: `<CountUp to={number} from?={number} duration?={number} prefix?={string} suffix?={string} className?={string}>` default export from `@/components/motion/CountUp`. Renders a `<span>`; ramps `from → to` once when scrolled into view; reduced motion prints `to` immediately.

- [ ] **Step 1: Create `src/components/motion/CountUp.tsx`**

```tsx
"use client";

import { useEffect, useRef } from "react";
import {
  gsap,
  ScrollTrigger,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * A number that ramps to its value the first time it scrolls into view.
 * Adapted from React Bits' CountUp. Integer output.
 */
export default function CountUp({
  to,
  from = 0,
  duration = 2,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    registerGsap();

    const write = (v: number) => {
      el.textContent = `${prefix}${Math.round(v)}${suffix}`;
    };

    let tween: gsap.core.Tween | undefined;
    let trigger: ScrollTrigger | undefined;

    const apply = () => {
      tween?.kill();
      trigger?.kill();
      if (prefersReducedMotion()) {
        write(to);
        return;
      }
      write(from);
      const obj = { v: from };
      tween = gsap.to(obj, {
        v: to,
        duration,
        ease: "power2.out",
        paused: true,
        onUpdate: () => write(obj.v),
      });
      trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => tween?.play(),
      });
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      tween?.kill();
      trigger?.kill();
    };
  }, [to, from, duration, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {from}
      {suffix}
    </span>
  );
}
```

- [ ] **Step 2: Playground block** (`import CountUp …`):

```tsx
      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">CountUp</h2>
        <p className="type-display text-text">
          <CountUp to={25} /> <span className="type-h2">years</span>
        </p>
        <p className="type-small text-muted mt-4">
          Ramps 0 → 25 once on scroll-in. Reduced motion: shows 25 immediately.
        </p>
      </section>
```

- [ ] **Step 3: Verify** — `typecheck`/`lint` clean; `/playground` (scroll so the number starts off-screen, then into view): it ramps once and stops at 25, never re-runs on scroll-up; reduced motion → static 25; server-rendered HTML shows `25` (no hydration mismatch).

- [ ] **Step 4: Commit**

```bash
git add src/components/motion/CountUp.tsx src/app/playground/page.tsx
git commit -m "feat: CountUp scroll-in number ramp"
```

---

### Task 10: `Lightbox`

**Files:**
- Create: `src/components/ui/Lightbox.tsx`
- Modify: `src/app/playground/page.tsx`

**Interfaces:**
- Produces: `<Lightbox open={boolean} index={number} items={{ src: string; alt: string }[]} onClose={() => void} onIndex={(i: number) => void} />` default export from `@/components/ui/Lightbox`. Controlled. Renders nothing when `open` is false. Traps focus, closes on `Esc` / backdrop, steps with `ArrowLeft` / `ArrowRight`. Locks page scroll via `setScrollLocked` from `@/animations/scroll`.

- [ ] **Step 1: Create `src/components/ui/Lightbox.tsx`**

```tsx
"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { setScrollLocked } from "@/animations/scroll";
import { prefersReducedMotion } from "@/animations/utils";
import { cn } from "@/lib/utils";

type Item = { src: string; alt: string };

/**
 * Controlled image dialog. House-styled after Origin UI's dialog: a frosted
 * oxblood backdrop, a single large frame, prev/next, and full keyboard
 * support. No dependency — a focus loop and an Escape handler are the whole
 * mechanism.
 */
export default function Lightbox({
  open,
  index,
  items,
  onClose,
  onIndex,
}: {
  open: boolean;
  index: number;
  items: Item[];
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const prev = useCallback(
    () => onIndex((index - 1 + items.length) % items.length),
    [index, items.length, onIndex],
  );
  const next = useCallback(
    () => onIndex((index + 1) % items.length),
    [index, items.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    dialogRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab") {
        // single focus stop — keep focus on the dialog
        e.preventDefault();
        dialogRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
      lastFocused.current?.focus?.();
    };
  }, [open, onClose, prev, next]);

  if (!open) return null;
  const item = items[index];
  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.alt || "Image viewer"}
      tabIndex={-1}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10",
        "bg-[color-mix(in_srgb,var(--color-brand-oxblood)_88%,transparent)] backdrop-blur-md",
        !prefersReducedMotion() && "animate-[fadeIn_200ms_ease-out]",
      )}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 grid h-11 w-11 place-items-center text-[var(--color-brand-ivory)] hover:text-[var(--color-brand-gold-leaf)]"
      >
        <span aria-hidden="true" className="text-2xl leading-none">&times;</span>
      </button>

      {items.length > 1 ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 md:left-6 z-10 grid h-12 w-12 place-items-center text-[var(--color-brand-ivory)] hover:text-[var(--color-brand-gold-leaf)]"
          >
            <span aria-hidden="true" className="text-3xl leading-none">&#8249;</span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 md:right-6 z-10 grid h-12 w-12 place-items-center text-[var(--color-brand-ivory)] hover:text-[var(--color-brand-gold-leaf)]"
          >
            <span aria-hidden="true" className="text-3xl leading-none">&#8250;</span>
          </button>
        </>
      ) : null}

      <figure className="relative max-h-full w-full max-w-5xl">
        <div className="relative mx-auto aspect-[3/2] w-full">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain [filter:saturate(1.04)_contrast(1.02)]"
          />
        </div>
        <figcaption className="mt-3 text-center type-meta text-[color-mix(in_srgb,var(--color-brand-ivory)_75%,transparent)]">
          {index + 1} / {items.length}
        </figcaption>
      </figure>
    </div>
  );
}
```

- [ ] **Step 2: Confirm the `fadeIn` keyframe exists**

`grep -n "@keyframes fadeIn" src/styles/globals.css`. If absent, append to `globals.css`:

```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

- [ ] **Step 3: Playground block** — make it a tiny client island. Create `src/app/playground/LightboxDemo.tsx`:

```tsx
"use client";
import { useState } from "react";
import Lightbox from "@/components/ui/Lightbox";

const ITEMS = [
  { src: "/images/drive/VD 12.03.25_96666 copy.jpg", alt: "One" },
  { src: "/images/drive/VD 12.03.25_96696 copy.jpg", alt: "Two" },
  { src: "/images/drive/VD 12.03.25_96736 copy.jpg", alt: "Three" },
];

export default function LightboxDemo() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="type-label border border-border px-8 py-4 text-text"
      >
        Open lightbox
      </button>
      <Lightbox
        open={open}
        index={i}
        items={ITEMS}
        onClose={() => setOpen(false)}
        onIndex={setI}
      />
    </>
  );
}
```

Add to `src/app/playground/page.tsx` (`import LightboxDemo from "./LightboxDemo";`):

```tsx
      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">Lightbox</h2>
        <LightboxDemo />
        <p className="type-small text-muted mt-4">
          Opens a frosted dialog. Esc / backdrop closes, arrows step, page
          scroll is locked while open, focus returns to the trigger on close.
        </p>
      </section>
```

- [ ] **Step 4: Verify** — `typecheck`/`lint` clean; `/playground`: open the dialog, page behind does not scroll; `←`/`→` step and wrap; `Esc` and backdrop click close; on close, focus is back on the "Open lightbox" button; reduced motion → no fade animation, dialog just appears.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/Lightbox.tsx src/app/playground/page.tsx src/app/playground/LightboxDemo.tsx src/styles/globals.css
git commit -m "feat: Lightbox image dialog"
```

---

### Task 11: Phase 0 gate

- [ ] **Step 1:** `npm run typecheck` → no errors.
- [ ] **Step 2:** `npm run lint` → no new errors.
- [ ] **Step 3:** `npm run build` → passes.
- [ ] **Step 4:** `/playground` — every block (Parallax, TiltCard, SpotlightCard, MagneticButton, Marquee, TextReveal scroll, CountUp, Lightbox) behaves per its note, both normally and under emulated `prefers-reduced-motion: reduce`.
- [ ] **Step 5:** If `AGENTS.md` shows modified (from `next dev`), `git add AGENTS.md`.
- [ ] **Step 6:** Commit any stragglers: `git commit -m "chore: phase 0 foundation gate" --allow-empty`.
