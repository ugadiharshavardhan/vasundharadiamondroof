import Link from "next/link";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import ClipReveal from "@/components/motion/ClipReveal";
import { MASTERPIECES } from "@/data/landing";

const NUMERALS = ["I", "II", "III", "IV", "V", "VI"];

/**
 * 08 — MASTERPIECES.
 *
 * WORLD 01, on the teal-night ground the hero opened on. Six pieces, and
 * the brief's one hard requirement is that it must NOT read as a product
 * grid — so it deliberately breaks the two things that make a grid a grid:
 *
 *   1. The lead piece is given a full-bleed landscape frame with its name
 *      set over the image, the way a plate is captioned in a catalogue
 *      raisonne rather than a shop.
 *   2. The remaining five are numbered I to VI and carry no price, no
 *      swatch, no "add to" — the only action is to look closer.
 *
 * Five items in a three-column grid leaves a deliberate gap on the last
 * row. That hole is the point; filling it with a sixth piece would square
 * the layout off and hand the grid straight back.
 */
export default function Masterpieces() {
  const [lead, ...rest] = MASTERPIECES;

  return (
    <section
      id="masterpieces"
      className="world-jewel scroll-mt-24 py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container>
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <span className="type-label text-accent">Masterpieces</span>
          <h2 className="type-h2 text-text">
            Pieces we would rather show you than describe.
          </h2>
          <p className="type-lead text-muted">
            A handful of commissions the house keeps coming back to. Each one took longer
            than it should have, for reasons we would defend.
          </p>
        </Reveal>

        {/* The lead plate */}
        <Reveal delay={0.1} className="mt-14 md:mt-20">
          <Link href={lead.href} className="group relative block">
            <ClipReveal direction="bottom" className="block" innerClassName="block">
              <Media asset={lead.media} ratio="wide" sizes="full" />
            </ClipReveal>

            {/* Scrim only under the caption, not across the whole plate —
                the piece is the subject and must not be greyed to read a
                label that sits in one corner of it. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(to_top,rgba(7,28,28,0.94),transparent)]"
            />

            <div className="absolute right-6 bottom-6 left-6 flex flex-col gap-2 md:right-12 md:bottom-12 md:left-12">
              <span className="type-label text-accent-light">
                {NUMERALS[0]} &middot; {lead.category}
              </span>
              <h3 className="type-h2 text-text-inverse">{lead.name}</h3>
              <p className="type-body max-w-xl text-muted-inverse">{lead.description}</p>
              <span className="type-label mt-2 inline-flex items-center gap-3 text-text-inverse">
                View Masterpiece
                <span
                  aria-hidden="true"
                  className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </span>
            </div>
          </Link>
        </Reveal>

        <RevealGroup
          as="ul"
          className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-24 lg:grid-cols-3 lg:gap-x-10"
          stagger={0.1}
        >
          {rest.map((piece, index) => (
            <li key={piece.id}>
              <Link href={piece.href} className="group flex flex-col gap-5">
                <div className="overflow-hidden">
                  <Media
                    asset={piece.media}
                    ratio="portrait"
                    sizes="gridThree"
                    className="transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="type-label text-accent">
                    {NUMERALS[index + 1]} &middot; {piece.category}
                  </span>
                  <h3 className="type-h3 text-text">{piece.name}</h3>
                  <p className="type-small text-muted">{piece.description}</p>
                  <span className="type-label mt-2 inline-flex items-center gap-3 text-text">
                    View Masterpiece
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-16 md:mt-20">
          <Button href="/collections" variant="secondary">
            See Every Piece
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
