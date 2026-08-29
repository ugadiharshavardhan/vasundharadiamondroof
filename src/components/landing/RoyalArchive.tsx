import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import Ornament from "@/components/ornament/Ornament";
import Jaali from "@/components/ornament/Jaali";
import EmblemField from "@/components/ornament/Emblem";
import TemplePillars from "@/components/ornament/TemplePillars";
import { ARCHIVE_INTRO, ARCHIVE_ENTRIES } from "@/data/landing";

/**
 * 05 — THE ROYAL ARCHIVE, on deep oxblood: the documents are mounted as
 * gold-hairline plates on a wine ground, so the band reads as a vault
 * rather than as another light card grid. Artwork is kept to the emblem and
 * a jaali screen cropped hard into the two margins.
 */
export default function RoyalArchive() {
  return (
    <section
      id="archive"
      className="world-ember relative scroll-mt-24 overflow-hidden py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <TemplePillars opacity={0.25} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-[var(--color-brand-gold-soft)]"
      >
        <EmblemField
          id="archive"
          scale={132}
          strength="quiet"
          className="[mask-image:linear-gradient(to_right,transparent_0%,transparent_55%,black_100%)]"
        />
        <div className="absolute inset-y-0 right-0 w-1/3 [mask-image:linear-gradient(to_left,black,transparent)] opacity-[0.12]">
          <Jaali id="archive" scale={72} />
        </div>
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex flex-col gap-5 lg:col-span-4">
            <span className="type-label text-accent">{ARCHIVE_INTRO.eyebrow}</span>
            <h2 className="type-tale-title text-text">{ARCHIVE_INTRO.title}</h2>
            <Ornament className="my-2 w-32" size="sm" />
            <p className="type-tale-body text-muted">{ARCHIVE_INTRO.body}</p>
            <Button
              href={ARCHIVE_INTRO.cta.href}
              variant="secondary"
              className="mt-4 self-start"
            >
              {ARCHIVE_INTRO.cta.label}
            </Button>
          </Reveal>

          <RevealGroup
            as="ul"
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6"
            stagger={0.1}
          >
            {ARCHIVE_ENTRIES.map((entry, index) => (
              <li key={entry.id} className={index % 2 === 1 ? "sm:mt-14" : undefined}>
                <figure className="flex flex-col gap-4">
                  <div className="border border-border p-2">
                    <Media asset={entry.media} ratio="portrait" sizes="gridFour" />
                  </div>
                  <figcaption className="flex flex-col gap-2">
                    <span className="type-label text-accent">{entry.label}</span>
                    <h3 className="type-h3 text-text">{entry.title}</h3>
                    <p className="type-meta text-muted">{entry.note}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
