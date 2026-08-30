import Link from "next/link";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import ClipReveal from "@/components/motion/ClipReveal";
import { SketchNecklace } from "@/components/ornament/SketchMotifs";
import HeritageBackground from "@/components/ornament/HeritageBackground";
import TemplePillars from "@/components/ornament/TemplePillars";
import { CRAFT_PROCESS } from "@/data/landing";
import { craftAssets } from "@/data/assets";

const NUMERALS = ["I", "II", "III", "IV"];

/**
 * 04 — CRAFTSMANSHIP. The brand keyword is CRAFTSMANSHIP itself.
 *
 * ON WARM CREAM. The jeweller's drawing runs in gold line on the raised
 * light surface — a plate laid out to be looked at rather than worked on —
 * and the section is the light beat between Our Tale's rust and the
 * archive's oxblood.
 *
 * FOUR STAGES, AND NO LONGER FOUR PLATES. The stages are text: a numeral, a
 * title, a line. The section's imagery is one large frame under the
 * drawing — a single close study of the work, which is what "craftsmanship"
 * wants to show anyway.
 *
 * The bench grid sits behind the drawing only, never behind the
 * photograph — graph paper under a photograph reads as a printing fault.
 *
 * THE FLOWERING TREE RUNS UP THE LEFT EDGE at the lowest strength on the
 * scale — scaled past the height of the band, cropped on three sides, and
 * buried so it is a texture in the margin rather than an illustration of a
 * tree.
 */
export default function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="world-leaf relative scroll-mt-24 overflow-hidden py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <TemplePillars opacity={0.22} />
      <HeritageBackground
        art="tree"
        place="left"
        strength="buried"
        scale={{ base: 62, md: 40, lg: 34 }}
        fade="right"
        className="text-accent"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal className="flex flex-col gap-6">
              <span className="type-label text-accent">Craftsmanship</span>
              <h2 className="type-h2 text-text">How a jewel comes to life.</h2>
              <p className="type-lead max-w-md text-muted">
                Four stages, none of them automated. A piece does not move to the next
                bench until the last one is satisfied with it.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-6">
              <Button href="/craftsmanship" variant="link">
                Inside the workshop
              </Button>
            </Reveal>

            <Reveal delay={0.15} className="mt-14">
              <div className="relative border border-border p-6 md:p-10">
                {/* Bench grid. Behind the drawing, never over it. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:26px_26px] text-accent opacity-[0.08]"
                />
                {/* The SVG sizes to its box, so the box needs a ratio of its
                    own — h-full against an auto-height parent resolves to 0.
                    Inked in `accent` (gold) rather than `text`: on this
                    ground an ivory drawing reads as a wireframe, a gold one
                    reads as a jeweller's plate. */}
                <div className="relative aspect-[4/5] text-accent opacity-80">
                  <SketchNecklace />
                </div>
              </div>
              <p className="type-label mt-6 text-accent">
                Sketch &rarr; Stone &rarr; Bench &rarr; Jewel
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            {/* THE ONE IMAGE. Large, landscape, and above the stage list so
                the eye lands on the work before it reads about it. */}
            <Reveal>
              <Link href="/craftsmanship" className="group block">
                <ClipReveal direction="bottom" className="block" innerClassName="block">
                  <Media
                    asset={craftAssets.setting}
                    ratio="landscape"
                    sizes="half"
                    treatment="warm"
                    className="transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.02]"
                  />
                </ClipReveal>
              </Link>
              <p className="type-meta mt-4 text-muted">{craftAssets.setting.alt}</p>
            </Reveal>

            <RevealGroup as="ol" className="mt-16 flex flex-col" stagger={0.1}>
              {CRAFT_PROCESS.map((stage, index) => (
                <li
                  key={stage.step}
                  className="flex gap-6 border-t border-border py-9 first:border-t-0 first:pt-0 md:gap-8"
                >
                  {/* The numeral in the serif — the same chapter mark the
                      collections and the tale use, so the stages read as
                      part of one numbering system rather than as a list. */}
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl leading-none text-accent"
                  >
                    {NUMERALS[index]}
                  </span>

                  <div className="flex flex-col gap-3">
                    <h3 className="type-h3 text-text">{stage.title}</h3>
                    <p className="type-body text-muted">{stage.description}</p>
                  </div>
                </li>
              ))}
            </RevealGroup>

            <Reveal delay={0.1} className="mt-12">
              <Button href="/craftsmanship" variant="secondary">
                View the full process
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
