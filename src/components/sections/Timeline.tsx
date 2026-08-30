import Section from "./Section";
import RevealGroup from "@/components/motion/RevealGroup";
import TimelineSpine from "./TimelineSpine";
import { Rosette } from "@/components/ornament/Ornament";
import { JOURNEY_CHAPTERS } from "@/data/tale";

/**
 * The house's journey, as chapters rather than dates — see the note in
 * src/data/tale.ts on why there are no years here yet.
 *
 * A single continuous <TimelineSpine> gold line fills as the section is
 * scrolled; it lives outside <RevealGroup> (whose stagger reads
 * `container.children`) but inside a shared `relative` wrapper so it can be
 * absolutely positioned against the list.
 */
export default function Timeline() {
  return (
    <Section>
      <div className="relative mx-auto max-w-3xl">
        <TimelineSpine />
        <RevealGroup as="ol">
          {JOURNEY_CHAPTERS.map((chapter) => (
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
