"use client";

import { cn } from "@/lib/utils";

interface TempleArchHeroProps {
  className?: string;
  opacity?: number;
}

/**
 * ROYAL INDIAN TEMPLE PRABHAVALI ARCH
 * 
 * An intricate, ceremonial Indian Prabhavali / Temple Torana Arch framing the
 * 3D Diamond Ring in the Hero Section.
 */
export default function TempleArchHero({
  className,
  opacity = 0.55,
}: TempleArchHeroProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none overflow-hidden",
        className
      )}
      style={{ opacity }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[480px] md:w-[620px] aspect-square rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(216,165,70,0.22)_0%,rgba(180,130,50,0.08)_50%,transparent_75%)] blur-2xl pointer-events-none" />

      <svg
        viewBox="0 0 600 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[320px] sm:w-[460px] md:w-[580px] lg:w-[640px] max-w-full h-auto drop-shadow-[0_4px_24px_rgba(216,165,70,0.25)]"
      >
        <defs>
          <linearGradient id="prabhavaliGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D78A" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#D8A546" stopOpacity="0.65" />
            <stop offset="80%" stopColor="#B37E28" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8C5E1A" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        <g id="apex-kalash" transform="translate(300, 75)">
          <path d="M 0 -32 C -5 -20 -8 -10 0 0 C 8 -10 5 -20 0 -32 Z" fill="url(#prabhavaliGold)" />
          <path d="M -2 -14 C -12 -18 -18 -8 -4 -2" stroke="url(#prabhavaliGold)" strokeWidth="1.5" fill="none" />
          <path d="M 2 -14 C 12 -18 18 -8 4 -2" stroke="url(#prabhavaliGold)" strokeWidth="1.5" fill="none" />
          <ellipse cx="0" cy="4" rx="10" ry="7" fill="url(#prabhavaliGold)" />
          <rect x="-8" y="11" width="16" height="3" rx="1.5" fill="url(#prabhavaliGold)" />
          <circle cx="0" cy="-34" r="3" fill="#FFF4D0" />
        </g>

        <path
          d="M 120 480 L 120 340 C 120 220 180 120 300 120 C 420 120 480 220 480 340 L 480 480"
          stroke="url(#prabhavaliGold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M 145 460 L 145 350 
             C 145 300 160 270 190 250
             C 210 235 240 220 250 190
             C 265 170 280 150 300 145
             C 320 150 335 170 350 190
             C 360 220 390 235 410 250
             C 440 270 455 300 455 350
             L 455 460"
          stroke="url(#prabhavaliGold)"
          strokeWidth="1.8"
          strokeDasharray="4 3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
