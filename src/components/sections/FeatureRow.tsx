import Section from "./Section";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import RevealGroup from "@/components/motion/RevealGroup";
import type { AssetRef } from "@/data/assets";
import { cn } from "@/lib/utils";

/**
 * Image + text pair. Both halves appear together at the same scroll
 * position, so they share one RevealGroup (one ScrollTrigger) rather than
 * each having its own — this component alone is used 11 times across the
 * site, so that's the difference between 11 triggers and 22.
 */
export default function FeatureRow({
  id,
  eyebrow,
  title,
  description,
  media,
  reverse = false,
  divider = true,
  cta,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  media: AssetRef;
  reverse?: boolean;
  divider?: boolean;
  cta?: { href: string; label: string };
}) {
  return (
    <Section id={id} spacing="tight">
      {divider ? <div className="mb-16 h-px bg-border md:mb-24" /> : null}

      <RevealGroup
        className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16"
        stagger={0.1}
      >
        <div className={cn(reverse && "md:order-2")}>
          <Media asset={media} ratio="landscape" sizes="half" />
        </div>

        <div className={cn("flex flex-col gap-5", reverse && "md:order-1")}>
          <span className="type-label text-accent">{eyebrow}</span>
          <h2 className="type-h3 text-text md:text-[2rem]">{title}</h2>
          <p className="type-body max-w-[var(--container-prose)] text-muted">
            {description}
          </p>
          {cta ? (
            <div>
              <Button href={cta.href} variant="secondary">
                {cta.label}
              </Button>
            </div>
          ) : null}
        </div>
      </RevealGroup>
    </Section>
  );
}
