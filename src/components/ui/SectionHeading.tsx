import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  inverse = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  inverse?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
      )}
    >
      {eyebrow ? (
        <span className={cn("type-label", inverse ? "text-accent-light" : "text-accent")}>
          {eyebrow}
        </span>
      ) : null}

      <Tag
        className={cn(
          Tag === "h1" ? "type-h1" : "type-h2",
          inverse ? "text-text-inverse" : "text-text",
        )}
      >
        {title}
      </Tag>

      {/* `type-lead`, not `type-body`. The sentence under a chapter heading
          is the only paragraph in a band that has to be read before anything
          else, and at body size it competes with every other paragraph on
          the page instead of leading them. */}
      {intro ? (
        <p
          className={cn(
            "type-lead max-w-[var(--container-prose)]",
            inverse ? "text-muted-inverse" : "text-muted",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
