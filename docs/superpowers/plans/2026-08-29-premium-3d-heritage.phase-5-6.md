# Phase 5–6 — Craftsmanship & Experience routes (Tasks 20–21)

Parent plan: `2026-08-29-premium-3d-heritage.md`. Global Constraints apply.

Both tasks: build a dedicated route, keep the existing homepage band as a **clearly clickable teaser** that links to it, repoint the nav. `src/app/sitemap.ts` derives from `NAV_LINKS`, so repointing the nav updates the sitemap automatically.

---

### Task 20: `/craftsmanship` route

**Files:**
- Create: `src/app/craftsmanship/page.tsx`
- Modify: `src/components/navigation/nav-links.ts` (`NAV_LINKS`, `EXPLORE_LINKS`)
- Modify: `src/components/landing/Craftsmanship.tsx` (teaser link + button repoint)
- Modify: `src/components/landing/WornAcrossGenerations.tsx:81` (dead `#craft` anchor → `/craftsmanship`)

**Interfaces:**
- Consumes: `PageIntro` (`frame`), `Container`, `Media`, `Button`, `Reveal`, `Parallax`, `ClipReveal`, `SectionHeading`, `CTABand`, `SketchNecklace` from `@/components/ornament/SketchMotifs`, `CRAFT_PROCESS` + `craftAssets` from `@/data/landing` / `@/data/assets`.
- Produces: route `/craftsmanship` with a `metadata` export.

- [ ] **Step 1: Repoint the nav**

`src/components/navigation/nav-links.ts` — in `NAV_LINKS` change `{ href: "/#craftsmanship", label: "Craftsmanship" }` → `{ href: "/craftsmanship", label: "Craftsmanship" }`. In `EXPLORE_LINKS` change the same. Update the file's top comment: Craftsmanship and Experience now have real pages (leave the Heritage/Stories paragraph).

- [ ] **Step 2: Create `src/app/craftsmanship/page.tsx`**

```tsx
import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Section from "@/components/sections/Section";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import ClipReveal from "@/components/motion/ClipReveal";
import CTABand from "@/components/sections/CTABand";
import { SketchNecklace } from "@/components/ornament/SketchMotifs";
import { CRAFT_PROCESS } from "@/data/landing";
import { craftAssets } from "@/data/assets";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Craftsmanship",
  description:
    "How a Vasundhara jewel comes to life — four stages, none of them automated, worked by the same hands from the first sketch to the final polish.",
};

const NUMERALS = ["I", "II", "III", "IV"];

export default function CraftsmanshipPage() {
  return (
    <>
      <PageIntro
        eyebrow="Craftsmanship"
        title="How a jewel comes to life."
        intro="Four stages, none of them automated. A piece does not move to the next bench until the last one is satisfied with it."
        frame
      />

      {/* The drawing that draws itself. Warm cream, bench grid behind it. */}
      <Section className="world-leaf relative overflow-hidden">
        <Container>
          <div className="mx-auto grid max-w-4xl gap-14 lg:grid-cols-2 lg:items-center">
            <Reveal className="flex flex-col gap-6">
              <span className="type-label text-accent">Sketch &rarr; Stone &rarr; Bench &rarr; Jewel</span>
              <h2 className="type-h2 text-text">It starts on paper.</h2>
              <p className="type-lead max-w-md text-muted">
                A forgotten motif is redrawn by hand before a single stone is
                chosen — the proportions settled in pencil, at wearing size.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative border border-border p-6 md:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:26px_26px] text-accent opacity-[0.08]"
                />
                <div className="relative aspect-[4/5] text-accent opacity-80">
                  <SketchNecklace />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Four stages as sticky-media / scrolling-copy panels. */}
      <section className="scroll-mt-24 bg-background py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]">
        <Container>
          <div className="flex flex-col gap-24 md:gap-0">
            {CRAFT_PROCESS.map((stage, index) => {
              const reverse = index % 2 === 1;
              return (
                <article
                  key={stage.step}
                  className="grid gap-8 md:min-h-[92vh] md:grid-cols-2 md:items-center md:gap-16"
                >
                  <div
                    className={cn(
                      "md:sticky md:top-[calc(var(--header-height)+3rem)] md:h-[70vh] md:self-start md:overflow-hidden md:motion-reduce:static",
                      reverse && "md:order-2",
                    )}
                  >
                    <Parallax className="h-full" distance={70} scale={1.12}>
                      <Media
                        asset={stage.media}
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
                      {stage.title}
                    </span>
                    <h3 className="type-h2 text-text md:text-[2.25rem]">{stage.title}</h3>
                    <p className="type-body max-w-[var(--container-prose)] text-muted">
                      {stage.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* One process photo, large, editorial. */}
      <Section className="overflow-hidden" surface="surface">
        <Container>
          <Reveal>
            <ClipReveal direction="bottom" className="block" innerClassName="block">
              <Parallax distance={60} scale={1.1}>
                <Media asset={craftAssets.setting} ratio="wide" sizes="full" treatment="warm" />
              </Parallax>
            </ClipReveal>
            <p className="type-meta mt-4 text-muted">{craftAssets.setting.alt}</p>
          </Reveal>
        </Container>
      </Section>

      <CTABand title="See the work in the hand — visit the showroom or book a viewing." />
    </>
  );
}
```

Note: `CRAFT_PROCESS[n].description` is a single sentence per step (see `src/data/landing.ts`); there is no longer/`detail` field on that type, so the panel copy is just `title` + `description`. That is intentional — keep it tight.

- [ ] **Step 3: Homepage `Craftsmanship.tsx` → teaser**

The band stays but must read as a doorway to `/craftsmanship`:
- Change the `<Button href="/about#craft" variant="secondary">Discover Our Craftsmanship</Button>` to `href="/craftsmanship"` and label `View the full process`.
- Add, directly under the section's opening `<Reveal>` heading block, a small link affordance:

```tsx
            <Reveal delay={0.1}>
              <Button href="/craftsmanship" variant="link">
                Inside the workshop
              </Button>
            </Reveal>
```

- On the one large `<Media>` frame, add `group` hover feedback: wrap its `<ClipReveal>` in a `<Link href="/craftsmanship" className="group block">` and add `className="transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.02]"` to the `<Media>`. (Do not wrap the whole `<section>` in a link — it contains buttons.)

- [ ] **Step 4: `WornAcrossGenerations.tsx`**

Line 81: `<Button href="/about#craft" variant="link" inverse …>` → `href="/craftsmanship"`.

- [ ] **Step 5: Verify**

- `typecheck` / `lint` clean.
- Nav "Craftsmanship" (desktop + mobile panel) now routes to `/craftsmanship`; the page renders: framed intro arch, self-drawing sketch, four sticky stage panels, a wide parallax photo, `CTABand`.
- Homepage Craftsmanship band: the "Inside the workshop" link, the repointed button, and the image hover all lead to `/craftsmanship`.
- `curl -s localhost:3000/sitemap.xml | grep craftsmanship` (or open it) → the URL is now `…/craftsmanship`, not `…/#craftsmanship`.
- 375px: sticky disabled, panels stack; reduced motion: `motion-reduce:md:static` calms the sticky, sketch drawn static, no parallax.
- `npm run build`: passes (new route compiles).

- [ ] **Step 6: Commit**

```bash
git add src/app/craftsmanship src/components/navigation/nav-links.ts src/components/landing/Craftsmanship.tsx src/components/landing/WornAcrossGenerations.tsx
git commit -m "feat: dedicated /craftsmanship route; homepage band becomes a teaser"
```

---

### Task 21: `/experience` route

**Files:**
- Create: `src/app/experience/page.tsx`
- Modify: `src/components/navigation/nav-links.ts` (`NAV_LINKS`, `EXPLORE_LINKS`)
- Modify: `src/components/landing/Experience.tsx` (teaser link)

**Interfaces:**
- Consumes: `PageIntro` (`frame`), `Section`, `Container`, `Media`, `Button`, `Reveal`, `Parallax`, `ClipReveal`, `SpotlightCard` (Task 5), `CTABand`, `Ornament`, `VISIT` from `@/data/landing`, `SHOWROOM` + `DIRECTIONS_URL` from `@/data/contact`.
- Produces: route `/experience` with a `metadata` export.

- [ ] **Step 1: Repoint the nav**

`nav-links.ts` — `NAV_LINKS` and `EXPLORE_LINKS`: `{ href: "/#experience", label: "Experience" }` → `{ href: "/experience", label: "Experience" }`.

- [ ] **Step 2: Create `src/app/experience/page.tsx`**

```tsx
import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Section from "@/components/sections/Section";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import ClipReveal from "@/components/motion/ClipReveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import CTABand from "@/components/sections/CTABand";
import Ornament from "@/components/ornament/Ornament";
import { VISIT } from "@/data/landing";
import { SHOWROOM, DIRECTIONS_URL } from "@/data/contact";

export const metadata: Metadata = {
  title: "The Experience",
  description:
    "The Vasundhara showroom and private viewing room — some things have to be seen in the hand.",
};

export default function ExperiencePage() {
  const details: { label: string; lines: readonly string[] }[] = [
    { label: "The Showroom", lines: SHOWROOM.addressLines },
    { label: "Hours", lines: SHOWROOM.hoursDetail },
    { label: "Private Viewing", lines: [VISIT.privateViewing] },
  ];

  return (
    <>
      <PageIntro
        eyebrow="The Experience"
        title="Some things have to be seen in the hand."
        intro="The showroom is open six days a week. A private viewing room can be set aside for commissions, bridal suites and archive pieces."
        frame
      />

      {/* Parallax showroom hero */}
      <Section className="overflow-hidden">
        <Container>
          <Reveal>
            <ClipReveal direction="bottom" className="block" innerClassName="block">
              <Parallax distance={70} scale={1.12}>
                <Media asset={VISIT.media} ratio="wide" sizes="full" treatment="warm" />
              </Parallax>
            </ClipReveal>
          </Reveal>
        </Container>
      </Section>

      {/* The three ruled details */}
      <Section surface="surface">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal className="flex flex-col gap-5">
              <span className="type-label text-accent">{VISIT.eyebrow}</span>
              <h2 className="type-h2 text-text">{VISIT.title}</h2>
              <Ornament className="my-2 w-32" size="sm" />
              <p className="type-lead text-muted">{VISIT.body}</p>
            </Reveal>

            <Reveal delay={0.12} className="mt-12">
              <dl className="flex flex-col">
                {details.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid grid-cols-1 gap-2 border-t border-border py-5 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr] sm:gap-6"
                  >
                    <dt className="type-label text-accent">{detail.label}</dt>
                    <dd className="type-small text-muted">
                      {detail.lines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Private viewing — glass invitation */}
      <Section className="overflow-hidden">
        <Container>
          <SpotlightCard className="mx-auto max-w-3xl p-10 md:p-16">
            <div className="flex flex-col items-start gap-6">
              <span className="type-label text-accent">By Appointment</span>
              <h2 className="type-h2 text-text">The room is yours for the hour.</h2>
              <p className="type-lead max-w-xl text-muted">
                Private viewings run outside counter hours. Tell us what you are
                looking for — a bridal suite, a commission, an archive piece —
                and we will have it laid out before you arrive.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                <Button href="/contact" variant="primary">Book a Private Viewing</Button>
                <Button href={DIRECTIONS_URL} variant="link">Get Directions</Button>
              </div>
            </div>
          </SpotlightCard>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
```

- [ ] **Step 3: Homepage `Experience.tsx` → teaser**

Keep the band; make it clearly lead to `/experience`:
- In the heading `<Reveal>` block, after the `<p className="type-lead …">{VISIT.body}</p>`, add:

```tsx
              <Button href="/experience" variant="link" className="mt-2">
                Discover the experience
              </Button>
```

- Wrap the `<ClipReveal>`/`<Media>` on the left column in `<Link href="/experience" className="group block">` and add `className="transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.02]"` to the `<Media>`.
- Leave the "Book a Private Viewing" / "Get Directions" actions as they are.

- [ ] **Step 4: Verify**

- `typecheck` / `lint` clean.
- Nav "Experience" routes to `/experience`; the page renders: framed intro arch, parallax showroom hero, three ruled details, a `SpotlightCard` invitation (mouse light on desktop, plain frosted panel on touch/reduced-motion), `CTABand`.
- Homepage Experience band has a visible "Discover the experience" link and the image hover both routing to `/experience`.
- `/sitemap.xml` lists `…/experience`.
- 375px: `SpotlightCard` readable, actions wrap; reduced motion: no parallax, no spotlight.
- `npm run build`: passes.

- [ ] **Step 5: Commit**

```bash
git add src/app/experience src/components/navigation/nav-links.ts src/components/landing/Experience.tsx
git commit -m "feat: dedicated /experience route; homepage band becomes a teaser"
```
