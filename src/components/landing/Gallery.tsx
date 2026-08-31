import Container from "@/components/ui/Container";
import InfiniteCanvasGallery from "@/components/gallery/InfiniteCanvasGallery";
import driveAssets from "@/data/driveAssets.json";
import summerAssets from "@/data/summerAssets.json";

export default function Gallery() {
  const royal = driveAssets.map((a) => ({
    src: a.src,
    alt: a.alt || "Royal collection piece",
  }));
  const summer = summerAssets.map((a) => ({
    src: a.src,
    alt: a.alt || "Summer jewellery piece",
  }));

  return (
    <section
      id="gallery"
      className="scroll-mt-24 bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container className="max-w-[1440px] px-4 md:px-8">
        <InfiniteCanvasGallery royal={royal} summer={summer} />
      </Container>
    </section>
  );
}

