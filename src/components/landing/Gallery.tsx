import Container from "@/components/ui/Container";
import GalleryGrid from "./GalleryGrid";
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
      <Container>
        <GalleryGrid royal={royal} summer={summer} />
      </Container>
    </section>
  );
}
