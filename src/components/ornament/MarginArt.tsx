import { cn } from "@/lib/utils";

/** Side-view lotus bloom, drawn at the origin so it can be placed anywhere. */
function Lotus({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-13 0 Q0 13 13 0" />
      <path d="M0 0 C-4 -13 -2 -18 0 -21 C2 -18 4 -13 0 0" />
      <path d="M0 0 C-9 -9 -13 -12 -16 -16 C-11 -16 -5 -9 0 0" />
      <path d="M0 0 C9 -9 13 -12 16 -16 C11 -16 5 -9 0 0" />
    </g>
  );
}

/**
 * The illuminated margin of a manuscript page — a lotus vine that runs the
 * full height of a column. Belongs to WORLD 02 (the tale), and only there:
 * it must never appear beside product photography.
 */
export function LotusVine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 620"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    >
      {/* The stem, wandering the way a drawn line does */}
      <path d="M60 620 C40 540 78 470 58 400 C38 330 76 262 56 192 C40 134 66 74 60 0" />

      {/* Leaves alternating off the stem */}
      <path d="M56 520 C34 512 22 494 24 476 C44 480 56 500 56 520" />
      <path d="M66 430 C88 424 100 406 98 388 C78 392 66 410 66 430" />
      <path d="M52 330 C30 322 18 304 20 286 C40 290 52 310 52 330" />
      <path d="M64 232 C86 226 98 208 96 190 C76 194 64 212 64 232" />

      <Lotus x={44} y={566} scale={0.9} />
      <Lotus x={78} y={372} scale={1.05} />
      <Lotus x={46} y={164} scale={0.85} />
      <Lotus x={64} y={44} scale={0.7} />
    </svg>
  );
}

/**
 * A palace column with a chhatri dome — the architectural half of the tale
 * world's margin vocabulary. Pairs with LotusVine on the opposite edge.
 */
export function PalaceColumn({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 620"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    >
      {/* Finial and dome */}
      <path d="M60 8 L60 26" />
      <circle cx="60" cy="32" r="5" />
      <path d="M22 78 C22 44 42 38 60 38 C78 38 98 44 98 78 Z" />
      <path d="M16 78 L104 78" />
      <path d="M22 86 L98 86" />

      {/* Chhatri arcade */}
      <path d="M30 86 L30 150" />
      <path d="M90 86 L90 150" />
      <path d="M60 86 L60 150" />
      <path d="M30 112 C30 98 45 98 45 112" />
      <path d="M75 112 C75 98 90 98 90 112" />
      <path d="M20 150 L100 150" />

      {/* Shaft with a jaali band */}
      <path d="M46 150 L46 552" />
      <path d="M74 150 L74 552" />
      <path d="M46 250 L74 278 M74 250 L46 278" />
      <path d="M46 278 L74 306 M74 278 L46 306" />
      <path d="M46 306 L74 334 M74 306 L46 334" />

      {/* Base */}
      <path d="M36 552 L84 552" />
      <path d="M30 566 L90 566" />
      <path d="M36 552 L30 566 M84 552 L90 566" />
      <path d="M26 582 L94 582" />
    </svg>
  );
}
