import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import { COLLECTIONS, collectionHref } from "@/data/collections";
import { cn } from "@/lib/utils";

const NUMERALS = ["I", "II", "III", "IV", "V"];

/**
 * The five occasion collections, told as a scroll. On md+ the image column
 * is `position: sticky` and holds while the copy scrolls past it, with a
 * Parallax drift inside the frame for depth — no GSAP pin, no Lenis
 * fighting, no CLS. Below md it is a plain stack.
 *
 * Alternating sides: odd panels image-left, even panels image-right.
 */
export default function OccasionPanels() {
  return (
    <section className="scroll-mt-24 bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]">
      <Container>
        <Reveal className="mb-16 flex flex-col gap-4 md:mb-24">
          <span className="type-label text-accent">By Occasion</span>
          <h2 className="type-h2 text-text">Five lives the jewellery is for.</h2>
        </Reveal>

        <div className="flex flex-col gap-24 md:gap-0">
          {COLLECTIONS.map((collection, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={collection.slug}
                id={collection.slug}
                className="scroll-mt-28 grid gap-8 md:min-h-[92vh] md:grid-cols-2 md:items-center md:gap-16"
              >
                <div
                  className={cn(
                    "md:sticky md:top-[calc(var(--header-height)+3rem)] md:h-[70vh] md:self-start md:overflow-hidden",
                    reverse && "md:order-2",
                  )}
                >
                  <Parallax className="h-full" distance={70} scale={1.12}>
                    <Media
                      asset={collection.media}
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
                    {collection.name}
                  </span>
                  <h3 className="type-h2 text-text md:text-[2.25rem]">{collection.tagline}</h3>
                  <p className="type-body max-w-[var(--container-prose)] text-muted">
                    {collection.description}
                  </p>
                  <div className="pt-2">
                    <Button href={collection.href ? collectionHref(collection) : "/contact"} variant="secondary">
                      {collection.href ? `Visit ${collection.name}` : `Enquire about ${collection.name}`}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
