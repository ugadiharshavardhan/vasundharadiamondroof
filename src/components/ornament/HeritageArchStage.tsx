import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface HeritageArchStageProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  variant?: "scalloped" | "temple" | "royal";
}

/**
 * HERITAGE ARCH STAGE
 * 
 * An ornate Indian heritage archway (scalloped royal mehrab / temple mandap)
 * inspired by royal South Indian & Rajasthani palace architecture.
 * Frames the central content with golden foil trims, cusped foils,
 * corner floral filigree, and a warm luminous reading stage in the middle.
 */
export default function HeritageArchStage({
  children,
  className,
  innerClassName,
  variant = "scalloped",
}: HeritageArchStageProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-10", className)}>
      {/* Outer ornate background & arch framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[2rem] sm:rounded-[3rem] border border-[var(--color-brand-gold)] bg-[radial-gradient(ellipse_at_top,rgba(250,245,235,0.95)_0%,rgba(244,232,216,0.85)_60%,rgba(235,216,194,0.9)_100%)] shadow-[0_24px_64px_-20px_rgba(183,138,76,0.25)]"
      >
        {/* Top Decorative Cusped Arch SVG */}
        <svg
          className="absolute -top-1 left-1/2 -translate-x-1/2 w-48 sm:w-64 md:w-80 h-10 text-[var(--color-brand-gold)] opacity-80"
          viewBox="0 0 320 40"
          fill="none"
          stroke="currentColor"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Central finial */}
          <path d="M160 0 L160 12 M156 12 L164 12 M160 12 L160 20" strokeWidth="1.5" />
          <circle cx="160" cy="5" r="3" fill="currentColor" />
          
          {/* Scalloped top crown */}
          <path
            d="M30 38 C70 38 100 24 130 18 C145 15 155 12 160 12 C165 12 175 15 190 18 C220 24 250 38 290 38"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M50 38 C85 38 110 28 135 24 C148 21 155 18 160 18 C165 18 172 21 185 24 C210 28 235 38 270 38"
            strokeWidth="0.9"
            strokeDasharray="3 3"
            opacity="0.6"
          />
          
          {/* Hanging lotus buds */}
          <circle cx="130" cy="22" r="2.5" fill="currentColor" />
          <circle cx="190" cy="22" r="2.5" fill="currentColor" />
        </svg>

        {/* Four Corner Lotus Ornaments */}
        <div className="absolute top-3 left-3 h-8 w-8 text-[var(--color-brand-gold)] opacity-70">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 28 C4 14 14 4 28 4" />
            <path d="M8 28 C8 17 17 8 28 8" strokeDasharray="2 2" />
            <circle cx="28" cy="4" r="2" fill="currentColor" />
            <circle cx="4" cy="28" r="2" fill="currentColor" />
            <path d="M14 14 C18 10 22 10 26 14 C22 18 18 18 14 14 Z" fill="currentColor" opacity="0.4" />
          </svg>
        </div>

        <div className="absolute top-3 right-3 h-8 w-8 -scale-x-100 text-[var(--color-brand-gold)] opacity-70">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 28 C4 14 14 4 28 4" />
            <path d="M8 28 C8 17 17 8 28 8" strokeDasharray="2 2" />
            <circle cx="28" cy="4" r="2" fill="currentColor" />
            <circle cx="4" cy="28" r="2" fill="currentColor" />
            <path d="M14 14 C18 10 22 10 26 14 C22 18 18 18 14 14 Z" fill="currentColor" opacity="0.4" />
          </svg>
        </div>

        <div className="absolute bottom-3 left-3 h-8 w-8 -scale-y-100 text-[var(--color-brand-gold)] opacity-70">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 28 C4 14 14 4 28 4" />
            <path d="M8 28 C8 17 17 8 28 8" strokeDasharray="2 2" />
            <circle cx="28" cy="4" r="2" fill="currentColor" />
            <circle cx="4" cy="28" r="2" fill="currentColor" />
          </svg>
        </div>

        <div className="absolute bottom-3 right-3 h-8 w-8 -scale-100 text-[var(--color-brand-gold)] opacity-70">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 28 C4 14 14 4 28 4" />
            <path d="M8 28 C8 17 17 8 28 8" strokeDasharray="2 2" />
            <circle cx="28" cy="4" r="2" fill="currentColor" />
            <circle cx="4" cy="28" r="2" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Inner Central Content Stage */}
      <div className={cn("relative z-10 p-4 sm:p-6 md:p-8", innerClassName)}>
        {children}
      </div>
    </div>
  );
}
