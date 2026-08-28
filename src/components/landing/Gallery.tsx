import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import { GALLERY_ITEMS } from "@/data/landing";

/**
 * 12 — GALLERY.
 *
 * A masonry column flow, not a grid. The frames deliberately mix portrait,
 * landscape and square, and in a row-based grid that mix is fatal: every row
 * is as tall as its tallest item, so a landscape sitting beside a portrait
 * leaves a void the height of the difference. Three of those voids and the
 * section reads as broken rather than editorial.
 *
 * CSS columns size each column independently and close those gaps for free.
 * The trade is reading order — column-major, not row-major — which is the
 * right trade for a set of captioned images with no sequence to them.
 *
 * `break-inside-avoid` is load-bearing: without it a frame will be sliced in
 * half across a column boundary.
 */
export default function Gallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-24 bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container>
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <span className="type-label text-accent">Gallery</span>
            <h2 className="type-h2 text-text">The house, its work, and its people.</h2>
          </div>
          <Button href="/stories" variant="link" className="shrink-0">
            View Gallery
          </Button>
        </Reveal>

        <RevealGroup
          className="mt-14 gap-8 md:mt-20 md:columns-2 lg:columns-3"
          stagger={0.09}
        >
          {GALLERY_ITEMS.map((item) => (
            <figure key={item.id} className="mb-8 flex break-inside-avoid flex-col gap-3">
              <div className="overflow-hidden">
                <Media
                  asset={item.media}
                  ratio={item.ratio}
                  sizes="gridThree"
                  className="transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] hover:scale-[1.02]"
                />
              </div>
              <figcaption className="type-meta text-muted">{item.caption}</figcaption>
            </figure>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
