import Link from "next/link";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import Ornament from "@/components/ornament/Ornament";
import HeritageBackground from "@/components/ornament/HeritageBackground";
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
          strength="quiet"
          scale={{ base: 26, md: 34, lg: 40 }}
          fade="top"
          className="text-accent"
        />
      </div>

      <Container className="relative">
        <Reveal className="flex max-w-2xl flex-col gap-6">
          <span className="type-label text-accent">Our Tale</span>
          <h2 className="type-tale-title text-text">A tale in four chapters.</h2>
          <p className="type-tale-body text-muted">
            Twenty-five years, a family, and a great deal of work nobody was meant to see.
            Start anywhere.
          </p>
          <Ornament className="mt-4 w-36" size="sm" />
        </Reveal>

        <RevealGroup
          as="ol"
          className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 md:mt-24 md:grid-cols-2"
          stagger={0.1}
        >
          {TALE_CHAPTERS.map((chapter) => (
            <li key={chapter.numeral}>
              <Link href={chapter.href} className="group flex flex-col gap-5">
                <div className="overflow-hidden border border-border transition-colors duration-[var(--duration-fast)] group-hover:border-[var(--color-brand-gold)]">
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
                    <h3 className="type-h3 text-text">{chapter.title}</h3>
                    <span className="type-label text-accent">{chapter.subtitle}</span>
                  </div>
                </div>

                <p className="type-tale-body text-muted">{chapter.excerpt}</p>

                <span className="type-label inline-flex items-center gap-3 text-text">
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

        <Reveal delay={0.1} className="mt-16 md:mt-20">
          <Button href="/about" variant="secondary">
            Read Our Full Story
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
