import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import CourtBrocade from "@/components/ornament/CourtBrocade";
import { PaperGrain } from "@/components/ornament/PaperGround";
import { TIMELINE, TIMELINE_INTRO } from "@/data/honours";

/**
 * 09 — HERITAGE TIMELINE.
 *
 * WORLD 04, and the only place the court brocade appears at full width. The
 * history of the house is told on the house's own cloth.
 *
 * The layering, back to front, is what keeps it readable:
 *   1  brocade at 0.22      — present, never legible enough to read as content
 *   2  paper grain at 0.30  — puts the artwork *in* the paper, not on it
 *   3  a blush wash behind  — so the type has a plain surface and never
 *      every milestone         sits on a blossom
 *
 * Drop any one of the three and it stops working: without the wash the
 * headings fall onto pink flowers, without the grain the vector artwork
 * reads as a screenshot of a pattern, and above about 0.3 the brocade wins.
 *
 * The gold thread is desktop-only. At one column it would be a vertical
 * line beside four markers, which is a different and worse idea than the
 * one this section is built on.
 */
export default function HeritageTimeline() {
  return (
    <section
      id="heritage"
      className="world-court relative scroll-mt-24 overflow-hidden py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <CourtBrocade id="timeline" scale={680} className="opacity-[0.22]" />
        <PaperGrain id="timeline" seed={9} className="absolute inset-0 opacity-30" />
        {/* The artwork stops short of the seams so the band reads as a
            printed panel rather than as wallpaper running off-page. */}
        <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(to_bottom,var(--color-brand-ivory),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(to_top,var(--color-brand-ivory),transparent)]" />
      </div>

      <Container className="relative">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <span className="type-label text-accent">{TIMELINE_INTRO.eyebrow}</span>
          <h2 className="type-h2 text-text">{TIMELINE_INTRO.title}</h2>
          <p className="type-lead text-muted">{TIMELINE_INTRO.body}</p>
        </Reveal>

        <div className="relative mt-16 md:mt-24">
          {/* The thread */}
          <span
            aria-hidden="true"
            className="absolute top-[11px] right-0 left-0 hidden h-px bg-accent opacity-40 md:block"
          />

          <RevealGroup
            as="ol"
            className="grid grid-cols-1 gap-14 sm:grid-cols-2 md:grid-cols-4 md:gap-8"
            stagger={0.12}
          >
            {TIMELINE.map((milestone) => (
              <li key={milestone.title} className="relative flex flex-col gap-5">
                <span
                  aria-hidden="true"
                  className="block h-[22px] w-[22px] rotate-45 border border-accent bg-[var(--color-brand-ivory)]"
                />

                <div className="flex flex-col gap-3 bg-[color-mix(in_srgb,var(--color-brand-ivory)_86%,transparent)] p-4">
                  <span className="type-label flex flex-wrap items-baseline gap-2 text-accent">
                    {milestone.year}
                    {milestone.approximate ? (
                      <span className="type-meta text-muted normal-case">(approx.)</span>
                    ) : null}
                  </span>
                  <h3 className="type-h3 text-text">{milestone.title}</h3>
                  <p className="type-small text-muted">{milestone.description}</p>

                  {milestone.media ? (
                    <Media
                      asset={milestone.media}
                      ratio="landscape"
                      sizes="gridFour"
                      className="mt-2"
                    />
                  ) : null}
                </div>
              </li>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.1} className="mt-16 md:mt-20">
          <Button href={TIMELINE_INTRO.cta.href} variant="secondary">
            {TIMELINE_INTRO.cta.label}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
