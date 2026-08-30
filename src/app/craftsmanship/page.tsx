import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Section from "@/components/sections/Section";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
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
