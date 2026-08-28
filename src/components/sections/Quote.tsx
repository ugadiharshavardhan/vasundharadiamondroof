import Section from "./Section";
import Reveal from "@/components/motion/Reveal";

export default function Quote({
  text,
  name,
  role,
  surface = "background",
}: {
  text: string;
  name: string;
  role: string;
  surface?: "background" | "surface";
}) {
  return (
    <Section surface={surface}>
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <figure className="flex flex-col items-center gap-8">
          <span
            aria-hidden="true"
            className="font-display text-6xl leading-none text-[var(--color-brand-gold)]"
          >
            &ldquo;
          </span>
          <blockquote className="type-h3 text-text md:text-[1.75rem]">{text}</blockquote>
          <figcaption className="flex flex-col items-center gap-1">
            <span className="text-sm font-semibold text-text">{name}</span>
            <span className="text-xs tracking-[0.2em] text-muted uppercase">{role}</span>
          </figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}
