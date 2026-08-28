import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import Ornament from "@/components/ornament/Ornament";
import { HONOURS, HONOURS_INTRO } from "@/data/honours";

/**
 * 11 — OUR HONOURS.
 *
 * WORLD 02, deep heritage teal. This band is dark for a structural reason
 * as much as a decorative one: 10 and 12 are both light, and without a drop
 * here the page ends in a long ivory run.
 *
 * IT IS A LIST, NOT A GRID, AND THAT IS THE POINT. This used to be four
 * mehrab niches in a four-column grid, each with its own square image —
 * which meant the page carried a four-card grid here, a four-card grid in
 * the collections, and a three-card grid in the journal, and started to
 * read as a component library rather than a jewellery house. Worse, the
 * four images were placeholder plates standing in for award citations
 * nobody has photographed yet, so the grid was four rectangles of pattern
 * pretending to be evidence.
 *
 * A citation is a line of text: a year, a name, a body that granted it.
 * Set as a ruled list against a large heading it reads like the back page
 * of a monograph, which is exactly the register this section wants — and it
 * needs no photography at all to be finished.
 *
 * `confirmed` is load-bearing. Only the 2016 award is client-supplied; the
 * rest are the brochure's claims reworded, so anything unconfirmed carries
 * a visible qualifier rather than a hard date. See src/data/honours.ts.
 */
export default function OurHonours() {
  return (
    <section
      id="honours"
      className="world-tale relative scroll-mt-24 overflow-hidden py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <span className="type-label text-accent">{HONOURS_INTRO.eyebrow}</span>
            <h2 className="type-h2 text-text">{HONOURS_INTRO.title}</h2>
            <p className="type-lead text-muted">{HONOURS_INTRO.body}</p>
            <Ornament className="mt-2 w-36" size="sm" />
          </Reveal>

          <RevealGroup
            as="ol"
            className="flex flex-col lg:col-span-6 lg:col-start-7"
            stagger={0.1}
          >
            {HONOURS.map((honour) => (
              <li
                key={honour.id}
                className="grid grid-cols-1 gap-3 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[7rem_1fr] sm:gap-8"
              >
                {/* The year is metadata, and it is set as metadata — small,
                    quiet, in its own column. Setting it at heading size
                    would make four dates the loudest thing in the band. */}
                <span className="type-label flex items-baseline gap-2 text-accent">
                  {honour.year}
                  {honour.confirmed ? null : (
                    <span className="type-meta text-muted normal-case">approx.</span>
                  )}
                </span>

                <div className="flex flex-col gap-2">
                  <h3 className="type-h3 text-text">{honour.title}</h3>
                  {honour.awardedBy ? (
                    <span className="type-meta text-accent">{honour.awardedBy}</span>
                  ) : null}
                  <p className="type-body text-muted">{honour.description}</p>
                </div>
              </li>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
