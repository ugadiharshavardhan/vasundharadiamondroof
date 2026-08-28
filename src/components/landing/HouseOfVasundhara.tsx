import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import ClipReveal from "@/components/motion/ClipReveal";
import Ornament from "@/components/ornament/Ornament";
import EmblemField from "@/components/ornament/Emblem";
import HeritageBackground from "@/components/ornament/HeritageBackground";
import { HOUSE_INTRO } from "@/data/landing";

export default function HouseOfVasundhara() {
  return (
    <section
      id="house"
      className="relative scroll-mt-24 overflow-hidden py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <EmblemField
          id="house"
          scale={116}
          strength="quiet"
          className="pattern-red [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_86%,transparent_100%)]"
        />

        <HeritageBackground
          art="spray"
          place="bottom-left"
          strength="buried"
          scale={{ base: 30, lg: 24 }}
          fade="top"
          hideBelow="lg"
          className="pattern-rule"
        />
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal className="flex flex-col gap-5">
              <span className="type-label text-accent">{HOUSE_INTRO.eyebrow}</span>
              <h2 className="type-h2 text-text">{HOUSE_INTRO.title}</h2>
              <Ornament className="my-2 w-32" size="sm" />
              {HOUSE_INTRO.body.map((paragraph) => (
                <p key={paragraph} className="type-body text-muted">
                  {paragraph}
                </p>
              ))}
              <Button
                href={HOUSE_INTRO.cta.href}
                variant="secondary"
                className="mt-4 self-start"
              >
                {HOUSE_INTRO.cta.label}
              </Button>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <ClipReveal direction="bottom" className="block" innerClassName="block">
              <Media asset={HOUSE_INTRO.heritageMedia} ratio="portrait" sizes="half" />
            </ClipReveal>

            <Reveal
              delay={0.2}
              className="mt-6 w-2/3 md:absolute md:-bottom-10 md:-left-10 md:mt-0 md:w-[46%] lg:-left-16"
            >
              <div className="border border-[var(--color-brand-gold)] bg-background p-2 shadow-[0_18px_48px_-24px_rgba(12,46,45,0.45)]">
                <Media
                  asset={HOUSE_INTRO.archivalMedia}
                  ratio="portrait"
                  sizes="gridFour"
                />
              </div>
              <span className="type-label mt-3 block text-accent">
                {HOUSE_INTRO.archivalCaption}
              </span>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
