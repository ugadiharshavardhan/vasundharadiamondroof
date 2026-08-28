import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "link";

/**
 * Top Crown Ornament matching exact user reference image:
 * Double horizontal lines with 4-stem scrolled emblem crossing them.
 */
function TopCrownOrnament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 36"
      preserveAspectRatio="none"
      className={cn("w-full h-5 block pointer-events-none text-current transition-colors duration-300", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      vectorEffect="non-scaling-stroke"
    >
      {/* Top solid line */}
      <line x1="0" y1="8" x2="200" y2="8" />
      {/* Lower broken line */}
      <line x1="0" y1="18" x2="72" y2="18" />
      <line x1="128" y1="18" x2="200" y2="18" />
      
      <g transform="translate(100, 0)">
        {/* Crown sprouting from y=18 upwards */}
        {/* Inner left */}
        <path d="M -6 18 L -6 8 C -6 2, -14 2, -15 6 C -16 9, -12 11, -10 9" />
        {/* Inner right */}
        <path d="M 6 18 L 6 8 C 6 2, 14 2, 15 6 C 16 9, 12 11, 10 9" />
        {/* Outer left */}
        <path d="M -18 18 L -18 12 C -18 6, -26 6, -27 10 C -28 13, -24 15, -22 13" />
        {/* Outer right */}
        <path d="M 18 18 L 18 12 C 18 6, 26 6, 27 10 C 28 13, 24 15, 22 13" />
      </g>
    </svg>
  );
}

/**
 * Bottom Crown Ornament matching exact user reference image:
 * Double horizontal lines with 4-stem scrolled emblem crossing them.
 */
function BottomCrownOrnament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 36"
      preserveAspectRatio="none"
      className={cn("w-full h-5 block pointer-events-none text-current transition-colors duration-300", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      vectorEffect="non-scaling-stroke"
    >
      {/* Upper broken line */}
      <line x1="0" y1="18" x2="72" y2="18" />
      <line x1="128" y1="18" x2="200" y2="18" />
      {/* Bottom solid line */}
      <line x1="0" y1="28" x2="200" y2="28" />
      
      <g transform="translate(100, 0)">
        {/* Crown sprouting from y=18 downwards */}
        {/* Inner left */}
        <path d="M -6 18 L -6 28 C -6 34, -14 34, -15 30 C -16 27, -12 25, -10 27" />
        {/* Inner right */}
        <path d="M 6 18 L 6 28 C 6 34, 14 34, 15 30 C 16 27, 12 25, 10 27" />
        {/* Outer left */}
        <path d="M -18 18 L -18 24 C -18 30, -26 30, -27 26 C -28 23, -24 21, -22 23" />
        {/* Outer right */}
        <path d="M 18 18 L 18 24 C 18 30, 26 30, 27 26 C 28 23, 24 21, 22 23" />
      </g>
    </svg>
  );
}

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
  const isLink = variant === "link";

  if (isLink) {
    return (
      <Link
        href={href}
        className={cn(
          "group type-label inline-flex items-center gap-3 transition-colors duration-300 font-medium tracking-wider uppercase text-[var(--color-brand-gold)] hover:text-[var(--color-brand-terracotta)] underline-offset-4 hover:underline",
          inverse && "text-[var(--color-brand-gold-soft)] hover:text-[var(--color-brand-ivory)]",
          className,
        )}
      >
        <span>{children}</span>
      </Link>
    );
  }

  const isSecondary = variant === "secondary";
  const mainColor = isSecondary
    ? "text-[var(--color-brand-terracotta)]"
    : inverse
    ? "text-[var(--color-brand-gold-soft)]"
    : "text-[var(--color-brand-gold)]";

  const hoverBgClass = isSecondary
    ? "group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white"
    : "group-hover:bg-[var(--color-brand-gold)] group-hover:text-[#ffffff]";

  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex flex-col items-center justify-between text-center transition-all duration-300 ease-in-out min-w-[240px]",
        mainColor,
        className,
      )}
    >
      {/* Top Double Line & Crown Ornament */}
      <TopCrownOrnament className="z-10 relative -mb-[1px]" />

      {/* Central Text Box — Rest State: Transparent, Hover State: Solid Gold Fill with White Text */}
      <div
        className={cn(
          "w-full px-8 py-3 bg-transparent transition-colors duration-300 flex items-center justify-center text-center",
          hoverBgClass,
        )}
      >
        <span className="type-label tracking-[0.2em] font-futura uppercase font-medium text-[13px] md:text-[15px] whitespace-nowrap">
          {children}
        </span>
      </div>

      {/* Bottom Double Line & Crown Ornament */}
      <BottomCrownOrnament className="z-10 relative -mt-[1px]" />
    </Link>
  );
}
