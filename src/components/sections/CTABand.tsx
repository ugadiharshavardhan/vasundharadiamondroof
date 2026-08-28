import Section from "./Section";
import Button from "@/components/ui/Button";
import RevealGroup from "@/components/motion/RevealGroup";

export default function CTABand({
  title = "Visit the showroom, or book a private viewing at home.",
}: {
  title?: string;
}) {
  return (
    <Section surface="accent" spacing="tight" className="py-20 md:py-24">
      <RevealGroup
        className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between"
        stagger={0.1}
      >
        <h2 className="type-h2 max-w-xl text-text-inverse md:text-[2.25rem]">{title}</h2>
        <div className="flex flex-wrap gap-4">
          <Button href="/contact" variant="primary" inverse>
            Book a Viewing
          </Button>
          <Button href="/collections" variant="secondary" inverse>
            Browse Collections
          </Button>
        </div>
      </RevealGroup>
    </Section>
  );
}
