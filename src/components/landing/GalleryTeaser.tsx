import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { img } from "@/data/assets";
import driveAssets from "@/data/driveAssets.json";

export default function GalleryTeaser() {
  const previewImages = driveAssets.slice(0, 3);

  return (
    <section
      id="gallery-teaser"
      className="relative overflow-hidden bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container>
        <div className="flex flex-col items-center text-center">
          <Reveal className="flex max-w-2xl flex-col items-center gap-4">
            <span className="type-label text-accent">The Archival Gallery</span>
            <h2 className="type-h2 text-text">A Glimpse into Our Masterpieces</h2>
            <p className="type-body text-muted max-w-xl">
              Explore our full collection of royal heritage ornaments, summer jewellery, and archival craftsmanship.
            </p>
          </Reveal>

          {previewImages.length > 0 && (
            <div className="mt-12 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
              {previewImages.map((preview, idx) => (
                <div key={idx} className="overflow-hidden rounded-sm border border-border">
                  <Media
                    asset={img(preview.src, preview.alt || "Gallery preview")}
                    ratio="portrait"
                    sizes="gridThree"
                    treatment="warm"
                    className="transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          )}

          <Reveal delay={0.2} className="mt-10">
            <Button href="/gallery" variant="primary">
              View Full Gallery &rarr;
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
