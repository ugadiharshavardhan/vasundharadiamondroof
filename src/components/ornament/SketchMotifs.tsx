import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

/**
 * WORLD 03 — THE CRAFT. Bench drawings, not photographs: these are what a
 * piece looks like before it exists. They carry the craftsmanship sections
 * on their own, so those sections read correctly even before the client's
 * process photography lands.
 *
 * Stroke-only by design — colour comes from `currentColor`, weight from
 * `non-scaling-stroke`, so one drawing works at 80px or 800px.
 */
const SKETCH_PROPS: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 200 200",
  preserveAspectRatio: "xMidYMid meet",
  "aria-hidden": true,
  focusable: "false",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke",
};

/** A brilliant cut in side profile — table, crown, girdle, pavilion. */
export function SketchGem({ className }: { className?: string }) {
  return (
    <svg {...SKETCH_PROPS} className={cn("h-full w-full", className)}>
      {/* Table and crown */}
      <path d="M70 52 L130 52 L170 92 L30 92 Z" />
      <path d="M86 52 L58 92 M114 52 L142 92 M100 52 L100 92" />

      {/* Girdle */}
      <path d="M30 92 L170 92 M32 99 L168 99" />

      {/* Pavilion */}
      <path d="M32 99 L100 172 L168 99" />
      <path d="M58 99 L100 172 M142 99 L100 172 M100 99 L100 172" />
    </svg>
  );
}

/** A neckpiece laid flat: two strands, a centre pendant, three drops. */
export function SketchNecklace({ className }: { className?: string }) {
  return (
    <svg {...SKETCH_PROPS} className={cn("h-full w-full", className)}>
      <path d="M24 38 C24 118 60 148 100 148 C140 148 176 118 176 38" />
      <path d="M40 40 C40 106 66 132 100 132 C134 132 160 106 160 40" />

      {/* Centre pendant */}
      <path d="M100 148 L100 158" />
      <path d="M88 166 L112 166 L100 190 Z" />
      <path d="M88 166 L100 174 L112 166 M100 174 L100 190" />

      {/* Flanking drops */}
      <path d="M66 140 L66 150 M60 156 A6 7 0 1 0 72 156 A6 7 0 1 0 60 156" />
      <path d="M134 140 L134 150 M128 156 A6 7 0 1 0 140 156 A6 7 0 1 0 128 156" />

      {/* Clasp rings */}
      <circle cx="24" cy="34" r="5" />
      <circle cx="176" cy="34" r="5" />
    </svg>
  );
}

/** A solitaire on the bench: band in perspective, claw-set stone above. */
export function SketchRing({ className }: { className?: string }) {
  return (
    <svg {...SKETCH_PROPS} className={cn("h-full w-full", className)}>
      {/* Band, drawn as two rims so it reads as a solid, not a hoop */}
      <ellipse cx="100" cy="126" rx="50" ry="58" />
      <ellipse cx="100" cy="126" rx="40" ry="47" />

      {/* Shoulders rising to the setting */}
      <path d="M64 86 C74 62 126 62 136 86" />

      {/* Claw setting and stone */}
      <path d="M76 62 L124 62 L100 24 Z" />
      <path d="M76 62 L100 46 L124 62 M100 46 L100 24" />
      <path d="M76 62 L70 74 M124 62 L130 74 M100 62 L100 76" />
    </svg>
  );
}
