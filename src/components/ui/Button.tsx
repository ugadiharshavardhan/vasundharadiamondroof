import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "link";

/**
 * The house's one button.
 *
 * THREE VARIANTS, AND THEY ARE A HIERARCHY:
 *
 *   primary    a filled rectangle — ink on the light grounds, ivory on the
 *              dark ones. The single most important action in a band.
 *   secondary  a gold hairline outline that fills on hover. Everything that
 *              is an action but not THE action.
 *   link       gold text and an arrow. Inline, weightless, for "read more".
 *
 * TOKEN-DRIVEN, SO IT NEEDS NO PER-WORLD VARIANT. `primary` paints
 * `bg-text / text-background`, so inside `.world-night` it comes out ivory
 * on oxblood without anyone passing a prop. `inverse` is only for a dark
 * ground that is NOT a world (the hero's scrim, a photo overlay) — passing
 * it inside a `.world-*` section inverts twice and the button disappears.
 *
 * No crown, no double rule, no flourish. The old button carried a
 * hand-drawn crown ornament top and bottom; it read as costume rather than
 * as a control, and the client asked for the professional cut.
 */

const BASE =
  "group inline-flex items-center justify-center gap-3 whitespace-nowrap " +
  "type-label text-[13px] md:text-[14px] transition-colors " +
  "duration-[var(--duration-medium)] ease-[var(--ease-standard)]";

export default function Button({
  href,
  children,
  variant = "primary",
  inverse = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  inverse?: boolean;
  className?: string;
}) {
  if (variant === "link") {
    return (
      <Link
        href={href}
        className={cn(
          BASE,
          "underline-offset-4 hover:underline",
          inverse
            ? "text-[var(--color-accent-light)] hover:text-[var(--color-brand-ivory)]"
            : "text-[var(--color-accent)] hover:text-[var(--color-brand-red-ink)]",
          className,
        )}
      >
        <span>{children}</span>
        <span
          aria-hidden="true"
          className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
        >
          &rarr;
        </span>
      </Link>
    );
  }

  if (variant === "secondary") {
    return (
      <Link
        href={href}
        className={cn(
          BASE,
          "border px-8 py-4",
          inverse
            ? "border-[var(--color-border-inverse)] text-[var(--color-brand-ivory)] hover:bg-[var(--color-brand-ivory)] hover:text-[var(--color-brand-oxblood)]"
            : "border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-text)] hover:text-[var(--color-background)]",
          className,
        )}
      >
        <span>{children}</span>
        <span
          aria-hidden="true"
          className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
        >
          &rarr;
        </span>
      </Link>
    );
  }

  // primary
  return (
    <Link
      href={href}
      className={cn(
        BASE,
        "border px-8 py-4",
        inverse
          ? "border-transparent bg-[var(--color-brand-ivory)] text-[var(--color-brand-oxblood)] hover:bg-[var(--color-brand-gold-leaf)]"
          : "border-[color-mix(in_srgb,var(--color-brand-gold)_50%,transparent)] bg-[var(--color-text)] text-[var(--color-background)] hover:bg-[var(--color-accent)]",
        className,
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
      >
        &rarr;
      </span>
    </Link>
  );
}
