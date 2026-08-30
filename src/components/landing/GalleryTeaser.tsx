"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import HoverImageReveal from "@/components/gallery/HoverImageReveal";

export default function GalleryTeaser() {
  return (
    <section
      id="gallery-teaser"
      className="relative overflow-hidden bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container>
        <div className="flex flex-col items-center text-center">
          <Reveal className="flex max-w-2xl flex-col items-center gap-4">
            <span className="type-label text-accent uppercase tracking-[0.2em]">The Archival Gallery</span>
            <h2 className="type-h2 text-text">A Glimpse into Our Masterpieces</h2>
            <p className="type-body text-muted max-w-xl">
              Hover over each collection below to reveal our royal heritage creations, bridal suites, and summer fine jewellery.
            </p>
          </Reveal>

          <div className="my-10 w-full">
            <HoverImageReveal
              align="center"
              rowGap={28}
              imageWidth={340}
              imageHeight={440}
              rounded={20}
              offsetX={180}
            />
          </div>

          <Reveal delay={0.2} className="mt-4">
            <Button href="/gallery" variant="primary">
              View Full Gallery &rarr;
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
