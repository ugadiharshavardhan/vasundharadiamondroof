# Phase 4 — Collections page (Tasks 17–19)

Parent plan: `2026-08-29-premium-3d-heritage.md`. Global Constraints apply.

Target: `/collections` becomes an editorial sticky-scroll page — `PageIntro` (framed) → `SignatureCollections` (tilt + parallax) → **New Arrivals** marquee (replaces the filename grid) → five occasion **sticky panels** I–V → `ProductShowcase` → `CTABand`.

---

### Task 17: Page intro frame, Signature Collections polish, New Arrivals marquee

**Files:**
- Modify: `src/app/collections/page.tsx`
- Modify: `src/components/landing/SignatureCollections.tsx`

**Interfaces:**
- Consumes: `TiltCard` (Task 4), `Parallax` (Task 3), `Marquee` (Task 7), `PageIntro` `frame` (Task 15), `img` (Task 1).
- Produces: nothing new exported; `SignatureCollections` internally wraps each card media in `TiltCard` + `Parallax`.

- [ ] **Step 1: Observe**

`npm run dev`, `/collections`: after "Signature Collections" there is a bordered 3-col grid of opening-ceremony photos captioned with cleaned-up filenames ("Vasundara Juwel s opening Ceremony 24 SNAPS AUG 037"). That grid is what we replace.

- [ ] **Step 2: `SignatureCollections.tsx` — tilt + parallax on the 4 cards**

Add imports:

```tsx
import TiltCard from "@/components/motion/TiltCard";
import Parallax from "@/components/motion/Parallax";
```

Replace the `<div className="overflow-hidden">` wrapping `<Media>` with:

```tsx
                <TiltCard className="overflow-hidden" max={6}>
                  <Parallax distance={40} scale={1.08}>
                    <Media
                      asset={collection.media}
                      ratio="portrait"
                      sizes="half"
                      treatment="warm"
                      className="transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.03]"
                    />
                  </Parallax>
                </TiltCard>
```

(Keep the surrounding `<Link className="group …">` and the text block below unchanged. `treatment="warm"` added for the editorial grade.)

- [ ] **Step 3: `collections/page.tsx` — new imports**

Replace the import block's motion/data pieces with:

```tsx
import collectionAssets from "@/data/collectionAssets.json";
import Media from "@/components/ui/Media";
import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";
import Marquee from "@/components/motion/Marquee";
import TiltCard from "@/components/motion/TiltCard";
import { img } from "@/data/assets";
```

(Drop `RevealGroup` if it becomes unused; keep it if the occasion section in Task 18 still needs it — Task 18 does not, so remove it.)

- [ ] **Step 4: `collections/page.tsx` — add `frame`, replace the grid**

Add `frame` to the `<PageIntro>`:

```tsx
      <PageIntro
        eyebrow="The Collections"
        title="Diamonds for every chapter."
        intro="Organized by the life the jewellery is for, not the counter it sits in. Select a category to see how it's built."
        frame
      />
```

Delete the entire `{collectionAssets && collectionAssets.length > 0 && ( <section …> … </section> )}` block (the bordered filename grid). Replace it with a New Arrivals marquee:

```tsx
      {collectionAssets.length > 0 ? (
        <section className="scroll-mt-24 overflow-hidden bg-background py-[var(--spacing-section)]">
          <Container>
            <Reveal className="mb-12 flex flex-col gap-3">
              <span className="type-label text-accent">From the Workshop</span>
              <h2 className="type-h2 text-text">New arrivals</h2>
              <p className="type-lead max-w-lg text-muted">
                Commissions and opening-ceremony pieces, straight off the bench.
              </p>
            </Reveal>
          </Container>

          <Marquee pxPerSecond={44} className="[--edge:56px] [mask-image:linear-gradient(to_right,transparent,black_var(--edge),black_calc(100%-var(--edge)),transparent)]">
            {collectionAssets.map((item, idx) => (
              <TiltCard key={idx} max={7} className="w-[68vw] shrink-0 sm:w-[38vw] lg:w-[24vw]">
                <Media
                  asset={img(item.src, "New arrival")}
                  ratio="portrait"
                  sizes="gridThree"
                  treatment="warm"
                />
              </TiltCard>
            ))}
          </Marquee>
        </section>
      ) : null}
```

Notes:
- No filename caption — the `alt` is the generic "New arrival".
- The `mask-image` on `Marquee` feathers both ends so cards enter/leave softly.
- `Marquee` renders the children twice internally — do not map twice here.

- [ ] **Step 5: Verify**

- `typecheck` / `lint` clean.
- `/collections`: the arch frame draws behind the H1. Signature cards tilt on hover with a warm grade + parallax on the image; they still navigate. New Arrivals scrolls continuously, no seam, slows on hover, feathered edges, cards tilt; no filename text anywhere.
- 375px: Signature grid is 1-up; marquee cards are ~68vw and the row scrolls; no horizontal page scroll. Reduced motion: Signature static; marquee is a single hand-scrollable row.
- `grep -n "replace(/_/g" src/app/collections/page.tsx` → no match (the filename cleanup is gone).

- [ ] **Step 6: Commit**

```bash
git add src/app/collections/page.tsx src/components/landing/SignatureCollections.tsx
git commit -m "feat: collections intro frame, tilt signatures, New Arrivals marquee"
```

---

### Task 18: Five occasion sticky panels (I–V)

**Files:**
- Create: `src/components/landing/OccasionPanels.tsx`
- Modify: `src/app/collections/page.tsx` (replace the `COLLECTIONS.map(FeatureRow)` block)

**Interfaces:**
- Consumes: `COLLECTIONS`, `collectionHref` from `@/data/collections`; `Container`, `Media`, `Button`, `Reveal`, `Parallax`.
- Produces: `<OccasionPanels />` default export — the five occasion collections as sticky-media / scrolling-copy panels, numerals I–V. Below `md` it degrades to a plain stack (no sticky).

- [ ] **Step 1: Create `src/components/landing/OccasionPanels.tsx`**

```tsx
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import { COLLECTIONS, collectionHref } from "@/data/collections";
import { cn } from "@/lib/utils";

const NUMERALS = ["I", "II", "III", "IV", "V"];

/**
 * The five occasion collections, told as a scroll. On md+ the image column
 * is `position: sticky` and holds while the copy scrolls past it, with a
 * Parallax drift inside the frame for depth — no GSAP pin, no Lenis
 * fighting, no CLS. Below md it is a plain stack.
 *
 * Alternating sides: odd panels image-left, even panels image-right.
 */
export default function OccasionPanels() {
  return (
    <section className="scroll-mt-24 bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]">
      <Container>
        <Reveal className="mb-16 flex flex-col gap-4 md:mb-24">
          <span className="type-label text-accent">By Occasion</span>
          <h2 className="type-h2 text-text">Five lives the jewellery is for.</h2>
        </Reveal>

        <div className="flex flex-col gap-24 md:gap-0">
          {COLLECTIONS.map((collection, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={collection.slug}
                id={collection.slug}
                className="scroll-mt-28 grid gap-8 md:min-h-[92vh] md:grid-cols-2 md:items-center md:gap-16"
              >
                <div
                  className={cn(
                    "md:sticky md:top-[calc(var(--header-height)+3rem)] md:h-[70vh] md:self-start md:overflow-hidden",
                    reverse && "md:order-2",
                  )}
                >
                  <Parallax className="h-full" distance={70} scale={1.12}>
                    <Media
                      asset={collection.media}
                      ratio="portrait"
                      sizes="half"
                      treatment="warm"
                      className="h-full"
                    />
                  </Parallax>
                </div>

                <div className={cn("flex flex-col gap-5", reverse && "md:order-1")}>
                  <span className="type-label flex items-center gap-3 text-accent">
                    <span aria-hidden="true" className="font-display text-base leading-none">
                      {NUMERALS[index]}
                    </span>
                    <span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
                    {collection.name}
                  </span>
                  <h3 className="type-h2 text-text md:text-[2.25rem]">{collection.tagline}</h3>
                  <p className="type-body max-w-[var(--container-prose)] text-muted">
                    {collection.description}
                  </p>
                  <div className="pt-2">
                    <Button href={collectionHref(collection)} variant="secondary">
                      {collection.href ? `Visit ${collection.name}` : `Enquire about ${collection.name}`}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Wire into `collections/page.tsx`**

Remove `import FeatureRow from "@/components/sections/FeatureRow";` if now unused. Add:

```tsx
import OccasionPanels from "@/components/landing/OccasionPanels";
```

Replace the whole `{COLLECTIONS.map((collection, index) => ( <FeatureRow … /> ))}` block with:

```tsx
      <OccasionPanels />
```

Remove the now-unused `COLLECTIONS` / `collectionHref` import from `page.tsx` (they moved into `OccasionPanels`). Keep `SIGNATURE_PIECES` and the `ProductShowcase` / `CTABand` imports.

- [ ] **Step 3: Verify — desktop**

- `/collections`: each occasion panel's image holds (sticky) under the header while its copy scrolls past, then releases to the next; the image drifts gently inside its frame (parallax); panels alternate sides; numerals I–V; per-panel CTA works; deep links `/collections#wedding` etc. still land on the right panel (`id` + `scroll-mt-28`).
- No layout jump when a panel enters/leaves the sticky range; the page doesn't grow taller than expected.

- [ ] **Step 4: Verify — mobile (375) & reduced motion**

- 375px: no sticky (the `md:` prefixes gate it); each panel is image-over-copy, stacked, `gap-24`; no horizontal scroll.
- Reduced motion: sticky still works (it's CSS, not motion) but the parallax drift is off (image centred, static). Acceptable — sticky is not "motion" in the `prefers-reduced-motion` sense. If you want it fully calm, add `md:motion-reduce:static md:motion-reduce:top-auto` to the sticky div's class (variant order: breakpoint first, then `motion-reduce`).

- [ ] **Step 5: Verify — build**

`npm run typecheck` / `npm run lint` / `npm run build`: pass.

- [ ] **Step 6: Commit**

```bash
git add src/components/landing/OccasionPanels.tsx src/app/collections/page.tsx
git commit -m "feat: collections occasion panels as sticky scroll (I-V)"
```

---

### Task 19: ProductShowcase polish + full-page pass

**Files:**
- Modify: `src/components/products/ProductShowcase.tsx`
- Modify: `src/app/collections/page.tsx` (only if a prop is threaded)

**Interfaces:**
- Modifies: `<ProductShowcase>` gains `tilt?: boolean` (default `false`), so other consumers are unaffected. When `true`, each product frame is wrapped in `TiltCard`.

- [ ] **Step 1: Check other consumers**

`grep -rn "ProductShowcase" src/` — confirm where it's used. If `/collections` is the only consumer, you may enhance unconditionally; if `/wedding` (or another) also uses it, thread the `tilt` prop (below) and pass `tilt` only from `/collections`.

- [ ] **Step 2: Add `tilt` to `ProductShowcase.tsx`**

```tsx
import TiltCard from "@/components/motion/TiltCard";
// ...
export default function ProductShowcase({
  products,
  eyebrow,
  title,
  intro,
  tilt = false,
}: {
  products: Product[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  tilt?: boolean;
}) {
```

Wrap the `<Media>`:

```tsx
                <div className={cn("md:col-span-7", reverse && "md:order-2")}>
                  {tilt ? (
                    <TiltCard max={5} className="ring-1 ring-border">
                      <Media asset={product.media} ratio="portrait" sizes="half" />
                    </TiltCard>
                  ) : (
                    <Media
                      asset={product.media}
                      ratio="portrait"
                      sizes="half"
                      className="ring-1 ring-border"
                    />
                  )}
                </div>
```

- [ ] **Step 3: Pass `tilt` from `/collections`**

```tsx
      <ProductShowcase
        products={SIGNATURE_PIECES}
        eyebrow="Signature Pieces"
        title="A few things we're proud of."
        intro="Not a catalogue — a handful of commissions that show what the workshop can do when it is given room."
        tilt
      />
```

- [ ] **Step 4: Full-page visual pass** — `/collections` top to bottom at 1440, 768, 375:

- PageIntro arch draws; Signature cards tilt; New Arrivals marquee loops cleanly; occasion panels stick and release; ProductShowcase frames tilt (desktop) and are plain on touch; `CTABand` unchanged.
- Ivory/cream dominates; no green/blue; every heading legible; no horizontal scroll at any width; reduced motion calm throughout.

- [ ] **Step 5: Verify — build**

`npm run typecheck` / `npm run lint` / `npm run build`: pass.

- [ ] **Step 6: Commit**

```bash
git add src/components/products/ProductShowcase.tsx src/app/collections/page.tsx
git commit -m "feat: optional tilt on ProductShowcase; collections page pass"
```
