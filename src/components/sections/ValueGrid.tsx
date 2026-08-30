import Section from "./Section";
import RevealGroup from "@/components/motion/RevealGroup";
import SpotlightCard from "@/components/motion/SpotlightCard";
import type { ValueItem } from "@/data/house";

/** Three-across list of short claims — used for values and certifications.
 *  `variant="spotlight"` renders each item as a glass SpotlightCard. */
export default function ValueGrid({
  items,
  surface = "surface",
  variant = "plain",
}: {
  items: ValueItem[];
  surface?: "background" | "surface";
  variant?: "plain" | "spotlight";
}) {
  return (
    <Section surface={surface}>
      <RevealGroup className="grid gap-12 sm:grid-cols-3 sm:gap-8">
        {items.map((item) => {
          const body = (
            <div className="flex h-full flex-col gap-3">
              <div className="h-px w-10 bg-[var(--color-brand-gold)]" />
              <h3 className="type-h3 text-text">{item.title}</h3>
              <p className="type-small text-muted">{item.description}</p>
            </div>
          );
          return variant === "spotlight" ? (
            <SpotlightCard key={item.title} className="h-full p-8">
              {body}
            </SpotlightCard>
          ) : (
            <div key={item.title}>{body}</div>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
