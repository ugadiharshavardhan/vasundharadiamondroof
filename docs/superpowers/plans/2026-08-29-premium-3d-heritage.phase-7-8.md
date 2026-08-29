# Phase 7–8 — Our Story & Gallery (Tasks 22–23)

Parent plan: `2026-08-29-premium-3d-heritage.md`. Global Constraints apply.

---

### Task 22: Our Story (`/about`)

**Files:**
- Modify: `src/app/about/page.tsx`
- Modify: `src/components/sections/Timeline.tsx`
- Create: `src/components/sections/TimelineSpine.tsx`
- Modify: `src/components/sections/ValueGrid.tsx` (add `variant`)

**Interfaces:**
- Consumes: `PageIntro` (`frame`), `Parallax`, `ClipReveal`, `CountUp` (Task 9), `SpotlightCard` (Task 5).
- Modifies: `<ValueGrid>` gains `variant?: "plain" | "spotlight"` (default `"plain"`). `"spotlight"` renders each item inside a `SpotlightCard`.
- Produces: `<TimelineSpine />` — a client component: one vertical gold line that scales from 0→full height on scroll; reduced motion → full height, static.

- [ ] **Step 1: `PageIntro` frame + parallax founder hero**

`src/app/about/page.tsx`. Add `frame` to `<PageIntro>`. After it, before the founder `<FeatureRow>`, add a parallax portrait hero (imports: `Media`, `Container`, `Section`, `Reveal`, `Parallax`, `ClipReveal`, `lifestyleAssets` — `lifestyleAssets` is already imported):

```tsx
      <Section className="overflow-hidden" spacing="tight">
        <Container>
          <Reveal>
            <ClipReveal direction="bottom" className="block" innerClassName="block">
              <Parallax distance={80} scale={1.12}>
                <Media
                  asset={lifestyleAssets.founder}
                  ratio="wide"
                  sizes="full"
                  treatment="warm"
                />
              </Parallax>
            </ClipReveal>
            <p className="type-meta mt-4 text-muted">{lifestyleAssets.founder.alt}</p>
          </Reveal>
        </Container>
      </Section>
```

Keep the existing founder `<FeatureRow … reverse />` right after.

- [ ] **Step 2: `CountUp` heading above the timeline**

In `about/page.tsx`, immediately before `<Timeline />`, add (import `CountUp from "@/components/motion/CountUp"`, `Container`, `Reveal`):

```tsx
      <Container>
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="type-h2 text-text">
            <CountUp to={25} /> years, in five chapters.
          </h2>
        </Reveal>
      </Container>
```

- [ ] **Step 3: Create `src/components/sections/TimelineSpine.tsx`**

```tsx
"use client";

import { useEffect, useRef } from "react";
import {
  gsap,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * One continuous gold line down the timeline that fills as you scroll it.
 * Absolutely positioned by the parent <ol> (which must be `relative`).
 */
export default function TimelineSpine() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    registerGsap();
    let context: gsap.Context | undefined;

    const apply = () => {
      context?.revert();
      context = undefined;
      if (prefersReducedMotion()) {
        gsap.set(el, { scaleY: 1 });
        return;
      }
      context = gsap.context(() => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top 80%",
              end: "bottom 60%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }, el);
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);
    return () => {
      unsubscribe();
      context?.revert();
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="absolute top-2 bottom-8 left-[10px] w-px origin-top bg-[var(--color-brand-gold)] opacity-40 md:left-[10px]"
    />
  );
}
```

- [ ] **Step 4: Wire the spine into `Timeline.tsx`**

Add `import TimelineSpine from "./TimelineSpine";`. Put `className="relative …"` on the `<ol>` rendered by `RevealGroup` (add `relative` to the existing `mx-auto max-w-3xl`), and render `<TimelineSpine />` as the first child inside it. Remove the per-item connector `<span … w-px bg-accent opacity-30 />` (the continuous spine replaces it); keep the per-item `<Rosette>` node marker.

`RevealGroup` reads `container.children` for its stagger — `TimelineSpine`'s `<span>` would become a staggered item. Guard: render the spine **outside** `RevealGroup` but inside a shared `relative` wrapper:

```tsx
export default function Timeline() {
  return (
    <Section>
      <div className="relative mx-auto max-w-3xl">
        <TimelineSpine />
        <RevealGroup as="ol">
          {JOURNEY_CHAPTERS.map((chapter, index) => (
            <li
              key={chapter.numeral}
              className="relative grid gap-3 pb-14 pl-12 last:pb-0 md:grid-cols-[4rem_1fr] md:gap-8 md:pl-16"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 grid h-5 w-5 place-items-center rounded-full bg-background text-accent"
              >
                <Rosette className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl text-accent md:pt-1 md:text-right md:text-3xl">
                {chapter.numeral}
              </span>
              <div className="flex flex-col gap-3">
                <span className="type-label text-accent">{chapter.era}</span>
                <h3 className="type-h3 text-text">{chapter.title}</h3>
                <p className="type-body text-muted">{chapter.description}</p>
              </div>
            </li>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
```

- [ ] **Step 5: `ValueGrid` `variant` prop (complete file)**

Rewrite `src/components/sections/ValueGrid.tsx` exactly as below:

```tsx
import Section from "./Section";
import RevealGroup from "@/components/motion/RevealGroup";
import SpotlightCard from "@/components/motion/SpotlightCard";
import type { ValueItem } from "@/data/house";

/** Three-across list of short claims — used for values and certifications.
 *  `variant="spotlight"` renders each item as a glass SpotlightCard. */
export default function ValueGrid({
  items,
  surface = "surface",
  variant = "plain",
}: {
  items: ValueItem[];
  surface?: "background" | "surface";
  variant?: "plain" | "spotlight";
}) {
  return (
    <Section surface={surface}>
      <RevealGroup className="grid gap-12 sm:grid-cols-3 sm:gap-8">
        {items.map((item) => {
          const body = (
            <div className="flex h-full flex-col gap-3">
              <div className="h-px w-10 bg-[var(--color-brand-gold)]" />
              <h3 className="type-h3 text-text">{item.title}</h3>
              <p className="type-small text-muted">{item.description}</p>
            </div>
          );
          return variant === "spotlight" ? (
            <SpotlightCard key={item.title} className="h-full p-8">
              {body}
            </SpotlightCard>
          ) : (
            <div key={item.title}>{body}</div>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
```

Note: `RevealGroup` staggers `container.children`, so each item must stay a single top-level element — the `<SpotlightCard>` / `<div key>` wrapper satisfies that.

- [ ] **Step 6: `about/page.tsx` — use `variant="spotlight"` for VALUES; remove the duplicate craft block**

- The first `<ValueGrid items={VALUES} />` → `<ValueGrid items={VALUES} variant="spotlight" />`.
- Delete the `{/* Craftsmanship, folded in … */}` `<Section id="craft">…</Section>` block **and** the following `{PROCESS_STEPS.map((step, index) => ( <FeatureRow … /> ))}` block. Replace both with one teaser `FeatureRow` to the new route:

```tsx
      <FeatureRow
        eyebrow="Craftsmanship"
        title="Four stages, none of them automated."
        description="From the first sketch to the final polish, a Vasundhara piece passes through the same hands the entire way. See how a jewel comes to life."
        media={craftAssets.setting}
        cta={{ href: "/craftsmanship", label: "Inside the workshop" }}
        divider
      />
```

Add `import { craftAssets } from "@/data/assets";` and drop the now-unused `PROCESS_STEPS` import (keep `VALUES`, `CERTIFICATIONS`). Keep `import SectionHeading` only if still referenced — after removing the `id="craft"` Section it is not; drop it.

- [ ] **Step 7: Animate the `Quote`**

`about/page.tsx` — leave `<Quote … />` as-is (it already uses `Reveal`). Optional: pass its `text` through `<TextReveal mode="scroll">` — skip unless quick; not required.

- [ ] **Step 8: Verify**

- `typecheck` / `lint` clean. `grep -n "PROCESS_STEPS\|id=\"craft\"\|about#craft" src/` → only unrelated/no matches (the `#craft` anchor is fully retired: WornAcrossGenerations was repointed in Task 20).
- `/about`: framed intro arch; parallax founder hero; "25 years, in five chapters" ramps once; the timeline spine fills as you scroll it (static & full under reduced motion); VALUES are spotlight cards (mouse light on desktop, plain frosted on touch); the craftsmanship teaser links to `/craftsmanship`; CERTIFICATIONS grid unchanged; `Quote` + `CTABand` intact. No duplicated four-step content.
- 375px: no horizontal scroll; spine sits at the left gutter; cards stack.
- `npm run build`: passes.

- [ ] **Step 9: Commit**

```bash
git add src/app/about/page.tsx src/components/sections/Timeline.tsx src/components/sections/TimelineSpine.tsx src/components/sections/ValueGrid.tsx
git commit -m "feat: Our Story — parallax hero, animated timeline spine, spotlight values, craft teaser"
```

---

### Task 23: Gallery (`/gallery`)

**Files:**
- Modify: `src/app/gallery/page.tsx`
- Modify: `src/components/landing/Gallery.tsx`
- Create: `src/components/landing/GalleryGrid.tsx`

**Interfaces:**
- Consumes: `PageIntro` (`frame`), `TiltCard` (Task 4), `Parallax` (Task 3), `Lightbox` (Task 10), `RevealGroup`, `Container`, `Media`, `img` (Task 1), `CTABand`.
- Produces: `<GalleryGrid items={{ src: string; alt: string }[]} />` — a client component: All / Royal / Summer segmented filter (Origin UI segmented-control pattern), animated re-layout, `TiltCard` tiles, click → `Lightbox`.

- [ ] **Step 1: Observe**

`/gallery` today: a bare `pt-24` wrapper around `<Gallery />`, which is a masonry of `driveAssets` + `summerAssets` with hover-scale and no captions, no intro, no lightbox.

- [ ] **Step 2: `gallery/page.tsx`**

```tsx
import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Gallery from "@/components/landing/Gallery";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "The Archive Gallery",
  description:
    "Royal heritage ornaments, summer jewellery and archival craftsmanship from the House of Vasundhara.",
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="The Gallery"
        title="A closer look at the archive."
        intro="Royal heritage pieces, lighter summer jewellery, and studies from the bench — the full collection, at leisure."
        frame
      />
      <Gallery />
      <CTABand />
    </>
  );
}
```

(Removes the `pt-24` wrapper — `PageIntro` clears the fixed header.)

- [ ] **Step 3: `Gallery.tsx` — thin server wrapper**

```tsx
import Container from "@/components/ui/Container";
import GalleryGrid from "./GalleryGrid";
import driveAssets from "@/data/driveAssets.json";
import summerAssets from "@/data/summerAssets.json";

export default function Gallery() {
  const royal = driveAssets.map((a) => ({ src: a.src, alt: a.alt || "Royal collection piece" }));
  const summer = summerAssets.map((a) => ({ src: a.src, alt: a.alt || "Summer jewellery piece" }));

  return (
    <section id="gallery" className="scroll-mt-24 bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]">
      <Container>
        <GalleryGrid royal={royal} summer={summer} />
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Create `src/components/landing/GalleryGrid.tsx`**

```tsx
"use client";

import { useMemo, useState } from "react";
import Media from "@/components/ui/Media";
import RevealGroup from "@/components/motion/RevealGroup";
import TiltCard from "@/components/motion/TiltCard";
import Parallax from "@/components/motion/Parallax";
import Lightbox from "@/components/ui/Lightbox";
import { img } from "@/data/assets";
import { cn } from "@/lib/utils";

type Item = { src: string; alt: string };
type Filter = "all" | "royal" | "summer";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "royal", label: "Royal" },
  { id: "summer", label: "Summer" },
];

export default function GalleryGrid({ royal, summer }: { royal: Item[]; summer: Item[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const items = useMemo(() => {
    if (filter === "royal") return royal;
    if (filter === "summer") return summer;
    return [...royal, ...summer];
  }, [filter, royal, summer]);

  return (
    <>
      {/* Segmented filter */}
      <div className="mb-12 flex gap-2 border border-border p-1 w-max">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={cn(
              "type-label px-5 py-2 transition-colors",
              filter === f.id ? "bg-[var(--color-text)] text-[var(--color-background)]" : "text-muted hover:text-text",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <RevealGroup
        key={filter}
        className="gap-6 md:columns-2 lg:columns-3"
        stagger={0.05}
      >
        {items.map((item, i) => {
          const ratio = i % 3 === 0 ? "landscape" : i % 2 === 0 ? "portrait" : "square";
          return (
            <figure key={`${filter}-${item.src}`} className="mb-6 break-inside-avoid">
              <button
                type="button"
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
                className="block w-full"
                aria-label={`Open ${item.alt}`}
              >
                <TiltCard max={6} className="overflow-hidden">
                  <Parallax distance={30} scale={1.06}>
                    <Media asset={img(item.src, item.alt)} ratio={ratio} sizes="gridThree" treatment="warm" />
                  </Parallax>
                </TiltCard>
              </button>
            </figure>
          );
        })}
      </RevealGroup>

      <Lightbox
        open={open}
        index={index}
        items={items}
        onClose={() => setOpen(false)}
        onIndex={setIndex}
      />
    </>
  );
}
```

Notes:
- `key={filter}` on `RevealGroup` remounts it on filter change, so the stagger replays as the "animated re-layout".
- `Media` `ratio` prop is typed `"portrait" | "landscape" | "square" | …` — the ternary yields those literals; if `tsc` complains about the widened `string`, annotate: `const ratio: "landscape" | "portrait" | "square" = …`.
- Tiles are `<button>`s → keyboard accessible; `Lightbox` handles arrows/Esc/focus return.

- [ ] **Step 5: Verify**

- `typecheck` / `lint` clean.
- `/gallery`: framed intro arch; segmented All/Royal/Summer filter switches the masonry with a re-stagger; tiles tilt on hover (desktop) with a parallax drift; click/Enter opens the `Lightbox` at that image; `←/→` step through the **filtered** set; `Esc`/backdrop close; focus returns to the tile; `CTABand` closes the page.
- 375px: single column, tiles tap to open lightbox, no tilt (coarse pointer), no horizontal scroll.
- Reduced motion: no tilt/parallax, filter still works (instant), lightbox no fade.
- `npm run build`: passes.

- [ ] **Step 6: Commit**

```bash
git add src/app/gallery/page.tsx src/components/landing/Gallery.tsx src/components/landing/GalleryGrid.tsx
git commit -m "feat: Gallery — framed intro, filter, tilt tiles, lightbox"
```
