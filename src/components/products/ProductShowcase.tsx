import Section from "@/components/sections/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Media from "@/components/ui/Media";
import Reveal from "@/components/motion/Reveal";
import TiltCard from "@/components/motion/TiltCard";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";

/**
 * Reusable product showcase — one piece at a time, framed like a gallery
 * print rather than tiled into an e-commerce grid. No price, no "add to
 * cart"; "View" leads to an enquiry, since there's no product catalogue
 * behind this.
 */
export default function ProductShowcase({
  products,
  eyebrow,
  title,
  intro,
  tilt = false,
}: {
  products: Product[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  tilt?: boolean;
}) {
  return (
    <Section spacing="large">
      {title ? (
        <div className="mb-20 md:mb-28">
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        </div>
      ) : null}

      <ul className="flex flex-col gap-24 md:gap-32">
        {products.map((product, index) => {
          const reverse = index % 2 === 1;
          return (
            <li key={product.id}>
              <Reveal className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center md:gap-10">
                <div className={cn("md:col-span-7", reverse && "md:order-2")}>
                  {tilt ? (
                    <TiltCard max={5} className="ring-1 ring-border">
                      <Media asset={product.media} ratio="portrait" sizes="half" />
                    </TiltCard>
                  ) : (
                    <Media
                      asset={product.media}
                      ratio="portrait"
                      sizes="half"
                      className="ring-1 ring-border"
                    />
                  )}
                </div>

                <div
                  className={cn(
                    "flex flex-col gap-4 md:col-span-4",
                    reverse ? "md:order-1 md:col-start-1" : "md:col-start-9",
                  )}
                >
                  <span className="type-label text-accent">{product.category}</span>
                  <h3 className="type-h2 text-text">{product.name}</h3>
                  {product.description ? (
                    <p className="type-body text-muted">{product.description}</p>
                  ) : null}
                  <div>
                    <Button href="/contact" variant="link">
                      View Piece
                    </Button>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
