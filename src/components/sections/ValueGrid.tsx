import Section from "./Section";
import RevealGroup from "@/components/motion/RevealGroup";
import type { ValueItem } from "@/data/house";

/** Three-across list of short claims — used for values and certifications. */
export default function ValueGrid({
  items,
  surface = "surface",
}: {
  items: ValueItem[];
  surface?: "background" | "surface";
}) {
  return (
    <Section surface={surface}>
      <RevealGroup className="grid gap-12 sm:grid-cols-3 sm:gap-8">
        {items.map((item) => (
          <div key={item.title} className="flex flex-col gap-3">
            <div className="h-px w-10 bg-[var(--color-brand-gold)]" />
            <h3 className="type-h3 text-text">{item.title}</h3>
            <p className="type-small text-muted">{item.description}</p>
          </div>
        ))}
      </RevealGroup>
    </Section>
  );
}
