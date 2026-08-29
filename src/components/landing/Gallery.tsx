import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";

import driveAssets from "@/data/driveAssets.json";
import summerAssets from "@/data/summerAssets.json";

export default function Gallery() {
  const royalItems = driveAssets.map((asset, i) => ({
    id: `royal-${i}`,
    caption: asset.alt || "Royal Collection",
    media: { src: asset.src, alt: asset.alt || "Royal Collection image" },
    ratio: i % 3 === 0 ? "landscape" : i % 2 === 0 ? "portrait" : "square",
  })) as any[];

  const summerItems = summerAssets.map((asset, i) => ({
    id: `summer-${i}`,
    caption: asset.alt || "Summer Jewellery",
    media: { src: asset.src, alt: asset.alt || "Summer Jewellery image" },
    ratio: i % 3 === 0 ? "square" : i % 2 === 0 ? "portrait" : "landscape",
  })) as any[];

  return (
    <section
      id="gallery"
      className="scroll-mt-24 bg-surface py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container>
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <span className="type-label text-accent">Royal Collection</span>
          <h2 className="type-h2 text-text">The heritage pieces of the house.</h2>
        </Reveal>

        <RevealGroup
          className="mt-14 mb-24 gap-8 md:mt-20 md:columns-2 lg:columns-3"
          stagger={0.09}
        >
          {royalItems.map((item) => (
            <figure key={item.id} className="mb-8 flex break-inside-avoid flex-col gap-3">
              <div className="overflow-hidden">
                <Media
                  asset={item.media}
                  ratio={item.ratio}
                  sizes="gridThree"
                  treatment="warm"
                  className="transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] hover:scale-[1.02]"
                />
              </div>
            </figure>
          ))}
        </RevealGroup>

        <Reveal className="flex max-w-2xl flex-col gap-4">
          <span className="type-label text-accent">Summer Jewellery</span>
          <h2 className="type-h2 text-text">Lighter pieces for the modern wearer.</h2>
        </Reveal>

        <RevealGroup
          className="mt-14 gap-8 md:mt-20 md:columns-2 lg:columns-3"
          stagger={0.09}
        >
          {summerItems.map((item) => (
            <figure key={item.id} className="mb-8 flex break-inside-avoid flex-col gap-3">
              <div className="overflow-hidden">
                <Media
                  asset={item.media}
                  ratio={item.ratio}
                  sizes="gridThree"
                  treatment="warm"
                  className="transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] hover:scale-[1.02]"
                />
              </div>
            </figure>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
