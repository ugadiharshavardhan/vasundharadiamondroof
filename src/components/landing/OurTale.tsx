import Link from "next/link";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import Ornament from "@/components/ornament/Ornament";
import HeritageBackground from "@/components/ornament/HeritageBackground";
import HeritageArchStage from "@/components/ornament/HeritageArchStage";
import { TALE_CHAPTERS } from "@/data/landing";

export default function OurTale() {
  return (
    <section
      id="tale"
      className="world-workshop relative scroll-mt-24 overflow-hidden py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <HeritageBackground
          art="arcade"
          place="bottom"
          strength="present"
          scale={{ base: 36, md: 44, lg: 50 }}
          fade="top"
          className="text-accent opacity-35"
        />
      </div>

      <Container className="relative">
        <HeritageArchStage className="mb-4">
          <div className="flex flex-col items-center text-center">
            <Reveal className="flex max-w-2xl flex-col items-center gap-4">
              <span className="type-label text-accent uppercase tracking-[0.2em]">Our Tale</span>
              <h2 className="type-tale-title text-text">A tale in four chapters.</h2>
              <p className="type-tale-body text-muted max-w-xl">
                Twenty-five years, a family, and a great deal of work nobody was meant to see.
                Start anywhere.
              </p>
              <Ornament className="mt-2 w-36" size="sm" />
            </Reveal>
          </div>

          <RevealGroup
            as="ol"
            className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:mt-16 md:grid-cols-2"
            stagger={0.1}
          >
            {TALE_CHAPTERS.map((chapter) => (
              <li key={chapter.numeral}>
                <Link href={chapter.href} className="group flex flex-col gap-5">
                  <div className="overflow-hidden border border-border bg-surface transition-all duration-[var(--duration-fast)] group-hover:border-[var(--color-brand-gold)] group-hover:shadow-md">
                    <Media
                      asset={chapter.media}
                      ratio="landscape"
                      sizes="half"
                      treatment="warm"
                      className="transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-2xl text-accent">
                      {chapter.numeral}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="type-h3 text-text transition-colors group-hover:text-[var(--color-brand-gold)]">
                        {chapter.title}
                      </h3>
                      <span className="type-label text-accent">{chapter.subtitle}</span>
                    </div>
                  </div>

                  <p className="type-tale-body text-muted">{chapter.excerpt}</p>

                  <span className="type-label inline-flex items-center gap-3 text-text transition-colors group-hover:text-accent">
                    Read More
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </RevealGroup>

          <Reveal delay={0.1} className="mt-12 flex justify-center md:mt-16">
            <Button href="/about" variant="secondary">
              Read Our Full Story
            </Button>
          </Reveal>
        </HeritageArchStage>
      </Container>
    </section>
  );
}
