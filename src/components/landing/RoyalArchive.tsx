import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import TiltCard from "@/components/motion/TiltCard";
import Ornament from "@/components/ornament/Ornament";
import WhiteReliefArt from "@/components/ornament/WhiteReliefArt";
import { ARCHIVE_INTRO, ARCHIVE_ENTRIES } from "@/data/landing";

export default function RoyalArchive() {
  return (
    <section
      id="archive"
      className="relative scroll-mt-24 overflow-hidden py-16 sm:py-24 md:py-32 bg-[radial-gradient(ellipse_at_top_left,#fefaf2_0%,#fbf2e3_50%,#f4e3cd_100%)] text-[var(--color-brand-charcoal)]"
    >
      {/* 3D Embossed White Bas-Relief Botanical Art */}
      <WhiteReliefArt variant="tree-right" opacity={0.6} />

      {/* Subtle Luminous Radial Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.7)_0%,transparent_70%)]"
      />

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
              <li key={entry.id} className={index % 2 === 1 ? "sm:mt-12" : undefined}>
                <TiltCard max={6} scale={1.02} className="h-full">
                  <figure className="flex flex-col gap-4 rounded-2xl border border-[rgba(216,165,70,0.35)] bg-[rgba(255,253,250,0.9)] p-4 shadow-md transition-all duration-300 hover:border-[var(--color-brand-gold)] hover:shadow-xl">
                    <div className="overflow-hidden rounded-xl border border-[rgba(216,165,70,0.2)]">
                      <Media
                        asset={entry.media}
                        ratio="portrait"
                        sizes="gridFour"
                        treatment="warm"
                        className="transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <figcaption className="flex flex-col gap-2 p-2">
                      <span className="type-label text-accent uppercase tracking-wider text-xs font-medium">
                        {entry.label}
                      </span>
                      <h3 className="font-serif text-xl text-text font-normal">
                        {entry.title}
                      </h3>
                      <p className="type-meta text-muted text-xs leading-relaxed">
                        {entry.note}
                      </p>
                    </figcaption>
                  </figure>
                </TiltCard>
              </li>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
