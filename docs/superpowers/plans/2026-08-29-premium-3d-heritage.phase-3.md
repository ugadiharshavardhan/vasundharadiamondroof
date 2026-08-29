# Phase 3 — The Court + inner-page arch frames (Tasks 15–16)

Parent plan: `2026-08-29-premium-3d-heritage.md`. Global Constraints apply.

---

### Task 15: `PageIntro` gains a `frame` prop

**Files:**
- Modify: `src/components/sections/PageIntro.tsx`

**Interfaces:**
- Consumes: `TempleArch` (Task 12).
- Produces: `<PageIntro eyebrow? title intro? frame? />` — `frame?: boolean` (default `false`). When `true`, a self-drawing gold `TempleArch` sits behind the heading, in the margin, at low opacity, never reducing headline contrast.

- [ ] **Step 1: Add the import and prop**

In `src/components/sections/PageIntro.tsx`:

```tsx
import TempleArch from "@/components/ornament/TempleArch";
```

Signature:

```tsx
export default function PageIntro({
  eyebrow,
  title,
  intro,
  frame = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  frame?: boolean;
}) {
```

- [ ] **Step 2: Render the arch**

Inside the `<Section>`, right after the existing `aria-hidden` emblem `<div>`, add:

```tsx
      {frame ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 h-[130%] w-[min(680px,92vw)] -translate-x-1/2 text-[var(--color-brand-gold-leaf)] opacity-[0.16] [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_82%)]"
        >
          <TempleArch columns={false} />
        </div>
      ) : null}
```

Rationale: `PageIntro` uses `.world-tale` (a warm mid ground) with `text-text` currently light-on-warm; gold-leaf at 16% behind it, masked to fade before the text baseline, stays a margin ornament. `columns={false}` — a full arch with shafts would box the H1.

- [ ] **Step 3: Verify**

- `typecheck` / `lint` clean.
- Temporarily add `frame` to the `<PageIntro>` on `/collections` (`src/app/collections/page.tsx`) and load it: the arch draws itself behind the title as the page settles; the eyebrow/title/intro remain fully legible (arch fades out above the text); reduced motion → arch present but static. Revert the temp edit (Task 17 adds it for real).

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/PageIntro.tsx
git commit -m "feat: PageIntro frame prop (temple-arch behind the heading)"
```

---

### Task 16: `TheCourt` band

**Files:**
- Create: `src/components/landing/TheCourt.tsx`
- Modify: `src/app/page.tsx` (insert before `<RoyalArchive />`)
- Modify: `src/styles/globals.css` (rhythm comment already updated in Task 2 — confirm it lists The Court at row 6)

**Interfaces:**
- Consumes: `Section` (`surface="accent"` = deep terracotta ground, `on-inverse` tokens), `Container`, `TempleArch`, `HeritageBackground` (`image`, `antique`), `Parallax`, `TextReveal` (`mode="scroll"`), `Button` (`variant="link"`), `Reveal`, the `Peacock` art via `HeritageBackground art="peacock"`.
- Produces: `<TheCourt />` default export — the sixth homepage band.

**Copy (from spec — the only new prose):**
- eyebrow: `The Court`
- heading: `Where the house learned its hand.`
- body: `Every motif we set was first drawn for a court — a durbar hall, a wedding procession, a queen's own commission. We keep that vocabulary and translate it, so what was painted on a palace wall can be worn to dinner.`
- link: `Read the journey` → `/about#journey`

- [ ] **Step 1: Create `src/components/landing/TheCourt.tsx`**

```tsx
import Section from "@/components/sections/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import TextReveal from "@/components/motion/TextReveal";
import TempleArch from "@/components/ornament/TempleArch";
import HeritageBackground from "@/components/ornament/HeritageBackground";

/**
 * 06 — THE COURT. The "why" behind the archive that follows it: the house's
 * vocabulary is a royal-atelier vocabulary, translated for wear.
 *
 * DEEP TERRACOTTA (Section surface="accent"), so the pink-palace mural glows
 * against it. Every art layer is edge-anchored and warmed by .filter-antique;
 * the centre stays clean for the arch and the passage. Two layers drift on
 * separate Parallax speeds for depth — the mural slow, the peacock a little
 * faster — which is the whole 3D of the band: no transforms on the type.
 */
export default function TheCourt() {
  return (
    <Section
      id="court"
      surface="accent"
      className="relative overflow-hidden"
    >
      {/* Mural — right edge, slow */}
      <Parallax
        className="pointer-events-none absolute inset-y-0 right-0 w-[52%] md:w-[42%]"
        distance={70}
        scale={1.14}
      >
        <HeritageBackground
          image="/backgrounds/miniature-pink-palace.jpg"
          imageRatio="540 / 1000"
          antique
          place="right"
          strength="quiet"
          scale={{ base: 100, md: 100, lg: 100 }}
          fade="left"
        />
      </Parallax>

      {/* Peacock — left edge, a little faster */}
      <Parallax
        className="pointer-events-none absolute inset-y-0 left-0 w-[36%] md:w-[26%]"
        distance={120}
      >
        <HeritageBackground
          art="peacock"
          place="left"
          strength="present"
          scale={{ base: 80, md: 64, lg: 54 }}
          fade="right"
          className="text-[var(--color-brand-gold-soft)]"
          hideBelow="sm"
        />
      </Parallax>

      <Container className="relative">
        <div className="mx-auto grid max-w-3xl gap-8">
          {/* The arch, framing the passage */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto h-40 w-64 text-[var(--color-brand-gold-leaf)] opacity-60"
          >
            <TempleArch columns={false} />
          </div>

          <Reveal className="flex flex-col items-center gap-5 text-center">
            <span className="type-label text-accent-light">The Court</span>
            <h2 className="type-h2 text-text-inverse">
              <TextReveal mode="scroll" text={"Where the house\nlearned its hand."} />
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="type-lead mx-auto max-w-xl text-center text-muted-inverse">
              Every motif we set was first drawn for a court — a durbar hall, a
              wedding procession, a queen&rsquo;s own commission. We keep that
              vocabulary and translate it, so what was painted on a palace wall
              can be worn to dinner.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="flex justify-center">
            <Button href="/about#journey" variant="link" inverse>
              Read the journey
            </Button>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
```

Notes:
- `Section surface="accent"` adds `on-inverse bg-[var(--color-brand-terracotta)] text-text-inverse` but does **not** re-point `--color-accent` — so use `text-accent-light` for the eyebrow (gold voice on dark) and `inverse` on `<Button>`, per the Section doc-comment. `text-muted-inverse` is defined by the root token set and reads on the dark ground.
- The `<Section>` doesn't set `overflow-hidden` itself — the `className="relative overflow-hidden"` handles it so the edge art is clipped.
- `HeritageBackground` `place="right"`/`"left"` size by **width**; here the `Parallax` wrapper already constrains width, and `scale={100}` fills it. The `fade` keeps the seam soft.

- [ ] **Step 2: Insert into `src/app/page.tsx`**

Add the import with the other landing imports:

```tsx
import TheCourt from "@/components/landing/TheCourt";
```

The current `page.tsx` order is `… <Craftsmanship /> <RoyalArchive /> <Experience /> …`. Insert `<TheCourt />` between `<Craftsmanship />` and `<RoyalArchive />` so the sequence is Craftsmanship (light) → The Court (dark) → Royal Archive (dark):

```tsx
      <Craftsmanship />
      <TheCourt />
      <RoyalArchive />
      <Experience />
```

- [ ] **Step 3: Add a gold hairline at the Court→Archive seam**

`RoyalArchive` opens with `<TemplePillars />` then content. To carry the dark→dark seam, add a top rule to `TheCourt`'s closing — append just before `</Section>` in `TheCourt.tsx`:

```tsx
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-[var(--color-brand-gold)] opacity-30"
      />
```

- [ ] **Step 4: Verify — desktop**

`npm run dev`, `/`, scroll to the new band (after Craftsmanship, before Royal Archive):
- Deep terracotta ground; centred arch draws itself in; heading words brighten with scroll; passage and link legible (AA — `--color-text-inverse` ivory on `#2b2019`, and `--color-muted-inverse` — verify ≥ 4.5:1, bump the token if needed).
- Palace mural glows at the right edge, warmed (no blue/green), drifting slowly; peacock at the left drifts a touch faster — the two speeds read as depth.
- The seam into Royal Archive has a faint gold line; the value step (terracotta → oxblood) is visible, so the two dark bands still read as two.

- [ ] **Step 5: Verify — mobile (375) & reduced motion**

- 375px: mural narrows to ~52% width and doesn't sit under the text; peacock hidden (`hideBelow="sm"`); no horizontal scroll.
- Reduced motion: arch drawn static, words solid, no parallax drift, everything legible.

- [ ] **Step 6: Verify — build**

`npm run typecheck` / `npm run lint` / `npm run build`: pass. Confirm `globals.css` rhythm comment lists "6  The Court  COURT  deep terracotta  DARK".

- [ ] **Step 7: Commit**

```bash
git add src/components/landing/TheCourt.tsx src/app/page.tsx src/styles/globals.css
git commit -m "feat: The Court heritage band (temple arch, mural parallax)"
```
