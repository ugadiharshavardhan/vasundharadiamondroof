import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type Surface = "background" | "surface" | "inverse" | "accent";

/**
 * `inverse` is deep navy — the night ground, for a band that closes a page.
 * `accent` is deep heritage teal, for a band that interrupts one. They are
 * the site's two working darks; a band that wants to feel different picks
 * between them rather than reaching for a third hue.
 *
 * There is deliberately no burgundy surface here. Burgundy is the emotional
 * chapter's ground and appears once on the landing page; making it
 * available as a generic band would put it on four pages by next week and
 * it would stop meaning anything. A section that genuinely needs it takes
 * the `.world-ember` class directly and inherits the accessible token set
 * with it.
 *
 * These set a background but do NOT re-point the palette, so children still
 * need `inverse` on <Button>. That is the opposite of a `.world-*` class —
 * see the gotcha note in globals.css.
 */
const SURFACE_CLASS: Record<Surface, string> = {
  background: "",
  surface: "bg-surface",
  inverse: "on-inverse bg-surface-inverse text-text-inverse",
  accent: "on-inverse bg-[var(--color-brand-teal)] text-text-inverse",
};

/**
 * Standard vertical rhythm for every band on the site. Sections should not
 * set their own py-* values — pass a spacing keyword instead.
 */
export default function Section({
  children,
  surface = "background",
  spacing = "normal",
  id,
  className,
  contained = true,
}: {
  children: ReactNode;
  surface?: Surface;
  spacing?: "normal" | "large" | "tight";
  id?: string;
  className?: string;
  contained?: boolean;
}) {
  const padding =
    spacing === "large"
      ? "py-[var(--spacing-section-lg)]"
      : spacing === "tight"
        ? "py-12 md:py-16"
        : "py-[var(--spacing-section)]";

  return (
    <section
      id={id}
      className={cn("scroll-mt-24", padding, SURFACE_CLASS[surface], className)}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
