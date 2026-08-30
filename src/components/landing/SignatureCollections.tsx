import Link from "next/link";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import TiltCard from "@/components/motion/TiltCard";
import Parallax from "@/components/motion/Parallax";
import { SIGNATURE_COLLECTIONS } from "@/data/landing";

/** Chapter numerals. Four collections, four chapters — see the note below. */
const NUMERALS = ["I", "II", "III", "IV"];

/**
 * SIGNATURE COLLECTIONS — the heritage cut of the catalogue.
 *
 * THIS BAND LIVES ON /collections, not on the landing page. It was cut from
 * the landing page when that page had grown four separate card grids; here
 * it is the first thing under the page intro, which is where four
 * collection cards actually belong. It kept its `id="collections"` so any
 * old deep link still lands on it.
 *
 * It carries no "View All Collections" button any more — on this page that
 * was a link to itself, and the practical cut of the catalogue follows
 * immediately below it.
 *
 * Four collections, and the one section on the page with no ornament at all
 * — no arch, no brocade, no line art. The photography is the argument here,
 * and artwork behind a photograph only ever costs it contrast.
 *
 * THESE ARE CHAPTERS, NOT PRODUCTS, and three things enforce that:
 *
 *   The numeral. A card that opens with "I · Courts of Rajasthan" is a
 *   chapter head; the same card without it is a category tile, however
 *   good the photograph is.
 *
 *   The period line above the name — the collection is placed in a court
 *   and a century before it is named at all.
 *
 *   No price, no swatch, no "shop". The only action is to read further.
 *
 * The columns are offset rather than aligned: every second card drops by a
 * third of its own height, which is what stops four portrait crops in a row
 * from reading as a product grid. The offset is `lg` only, because at two
 * columns it just makes the page longer for no gain.
 */
export default function SignatureCollections() {
  return (
    <section
      id="collections"
      className="scroll-mt-24 bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container>
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <span className="type-label text-accent">Signature Collections</span>
          <h2 className="type-h2 text-text">
            Four houses of jewellery, one hand behind them.
          </h2>
          <p className="type-lead text-muted">
            Each collection answers to a different court and a different century. What
            they share is the bench they were made at.
          </p>
        </Reveal>

        <RevealGroup
          as="ul"
          className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-24 lg:gap-x-12"
          stagger={0.12}
        >
          {SIGNATURE_COLLECTIONS.map((collection, index) => (
            <li
              key={collection.slug}
              className={index % 2 === 1 ? "lg:mt-24" : undefined}
            >
              <Link href={collection.href} className="group flex flex-col gap-6">
                <TiltCard className="overflow-hidden" max={6}>
                  <Parallax distance={40} scale={1.08}>
                    <Media
                      asset={collection.media}
                      ratio="portrait"
                      sizes="half"
                      treatment="warm"
                      className="transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.03]"
                    />
                  </Parallax>
                </TiltCard>

                <div className="flex flex-col gap-3">
                  <span className="type-label flex items-center gap-3 text-accent">
                    {/* The numeral sits in the serif, not the label sans —
                        it is a chapter number borrowed from the tale and
                        the archive, and it has to read as the same mark. */}
                    <span
                      aria-hidden="true"
                      className="font-display text-base leading-none"
                    >
                      {NUMERALS[index]}
                    </span>
                    <span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
                    {collection.period}
                  </span>
                  <h3 className="type-h3 text-text">{collection.name}</h3>
                  <p className="type-body text-muted">{collection.description}</p>
                  <span className="type-label mt-2 inline-flex items-center gap-3 text-text">
                    Explore Collection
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
      </Container>
    </section>
  );
}
