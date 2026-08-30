import Section from "./Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Ornament from "@/components/ornament/Ornament";
import EmblemField from "@/components/ornament/Emblem";
import TempleArch from "@/components/ornament/TempleArch";

/**
 * Opening block for pages that lead with type rather than a full-bleed hero.
 *
 * IT IS DARK ON PURPOSE. Every inner page used to open on the same ivory as
 * the bands beneath it, so the pages had no front door — you arrived
 * already inside the document. Opening on a deep warm ground (terracotta,
 * via `.world-tale`) gives each one the same moment the homepage gets from
 * its hero, and it does it in a quarter of the height.
 *
 * IT ALSO CLEARS THE HEADER. The header is `fixed`, so it takes no space
 * in the flow and page content starts at the very top of the viewport
 * underneath it. Pages that open with a full-bleed <Hero> want exactly
 * that; a page that opens with a heading does not, so this band adds the
 * header's height back as top padding. Any future band that can be the
 * first thing on a page needs the same.
 *
 * `.world-tale` rather than `surface="inverse"`: the world class re-points
 * the whole token set, so SectionHeading's eyebrow, title and lead all pick
 * up their dark-ground values without a single `inverse` prop being threaded
 * through. Section's own `inverse` surface only paints a background, and the
 * gold eyebrow would come out at its light-ground value on top of it.
 */
export default function PageIntro({
  eyebrow,
  title,
  intro,
  frame = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  frame?: boolean;
}) {
  return (
    <Section
      className="world-tale relative overflow-hidden pt-[calc(var(--header-height)+3rem)]"
      spacing="tight"
      contained={false}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-accent"
      >
        {/* Masked to the right so the headline keeps a plain ground. The
            emblem is quiet here for the same reason it is quiet in the
            hero: this band's job is to introduce a page, not to display a
            pattern. */}
        <EmblemField
          id="page-intro"
          scale={118}
          strength="quiet"
          className="[mask-image:linear-gradient(to_left,black_0%,transparent_45%)]"
        />
      </div>

      {frame ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 h-[130%] w-[min(680px,92vw)] -translate-x-1/2 text-[var(--color-brand-gold-leaf)] opacity-[0.16] [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_82%)]"
        >
          <TempleArch columns={false} />
        </div>
      ) : null}

      {/* Section already owns the vertical rhythm (`spacing="tight"`); this
          wrapper exists only for the gutters, which Container would
          otherwise have applied before the emblem could run full-bleed. */}
      <div className="relative mx-auto w-full max-w-[var(--container-content)] px-6 py-4 md:px-10 md:py-8 lg:px-16">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        <Ornament className="mt-10 w-40" size="sm" />
      </div>
    </Section>
  );
}
