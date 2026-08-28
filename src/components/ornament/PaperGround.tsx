import { cn } from "@/lib/utils";

/**
 * REF B — THE COLLAGE LEAF.
 *
 * The second brand reference is a physical object: a sheet of kraft handmade
 * paper torn down the middle and laid over a cream leaf printed with a field
 * of tiny flowers. Everything here rebuilds one part of that sheet.
 *
 *   <PaperGrain>   the fibre and foxing of handmade paper
 *   <TornEdge>     the deckle where kraft gives way to cream
 *   <ButiField>    the printed flower field on the cream side
 *   <Medallion>    the brick-rose damask disc the figures sit against
 *   <Parasol>      the peacock-headed morchhal
 *
 * These belong to the storytelling chapters (.world-tale, .world-leaf).
 * Grain is the exception — paper is paper, and it may sit under any world.
 */

/* The palette turned over; these are the survivors, re-pointed. `CLAY` and
   `OLIVE` used to be their own primitives and are not any more — the two
   hues they carried existed only for <ButiField>, which nothing renders
   today, and keeping a primitive alive for one unused drawing is how a
   palette grows a tail. They now borrow from the colours that remain. */
const CLAY = "var(--color-brand-terracotta)";
const OLIVE = "var(--color-brand-teal)";
const TERRACOTTA = "var(--color-brand-heritage-red)";
const TEAL = "var(--color-brand-teal)";
const GOLD = "var(--color-brand-gold)";
const PARCHMENT = "var(--color-brand-cream)";

/**
 * Handmade-paper grain: fibre noise flattened to a single soft channel.
 *
 * `baseFrequency` is deliberately low and `numOctaves` high — high-frequency
 * turbulence reads as television static, not pulp. Keep the wrapper's opacity
 * under about 0.4 or the texture starts competing with the type over it.
 *
 * PICK THE TONE, DO NOT REACH FOR A BLEND MODE. Dark noise on a dark ground
 * is invisible, so the obvious fix looks like `mix-blend-screen` — and it
 * works right up until the section's headings animate in. Every <Reveal> is
 * a GSAP opacity+transform tween, which promotes its element to its own
 * compositing layer, and a blended element cannot resolve against a
 * composited one: the browser leaves an unblended rectangle exactly the size
 * of the promoted layer, so a hard-edged darker box appears behind every
 * animated heading in the band. `tone="light"` paints pale noise directly and
 * needs no blending at all, which is why it exists.
 *
 * `id` must be unique per instance: filter ids are document-global.
 */
export function PaperGrain({
  id,
  className,
  seed = 4,
  tone = "ink",
}: {
  id: string;
  className?: string;
  seed?: number;
  /** "ink" for light grounds, "light" for the teal and terracotta worlds. */
  tone?: "ink" | "light";
}) {
  const filterId = `grain-${id}`;

  /* Flattened to one channel with a soft alpha — coloured noise would tint
     the ground it is only meant to texture. */
  const matrix =
    tone === "light"
      ? `0 0 0 0 0.93
         0 0 0 0 0.89
         0 0 0 0 0.79
         0 0 0 0.42 0`
      : `0 0 0 0 0.16
         0 0 0 0 0.10
         0 0 0 0 0.06
         0 0 0 0.5 0`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      preserveAspectRatio="none"
    >
      <defs>
        <filter id={filterId} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.7"
            numOctaves="4"
            seed={seed}
            result="fibre"
          />
          <feColorMatrix in="fibre" type="matrix" values={matrix} />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  );
}

/**
 * The deckle. Drawn as a vertical tear so a kraft panel can sit beside a
 * cream one and meet it the way the reference does, rather than on a ruled
 * edge. `preserveAspectRatio="none"` is correct here: a tear stretches.
 */
export function TornEdge({
  className,
  fill = PARCHMENT,
  flip = false,
}: {
  className?: string;
  /** What lies on the far side of the tear. */
  fill?: string;
  /** Tear the other way — kraft on the right instead of the left. */
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M100 0 L44 0 C58 32 30 58 46 92 C62 126 28 148 38 186 C48 224 18 246 30 286
           C42 326 10 348 24 388 C38 428 6 452 20 494 C34 536 4 560 18 602
           C32 644 2 668 16 710 C30 752 0 776 14 818 C28 860 6 884 22 922
           C38 960 20 978 34 1000 L100 1000 Z"
        fill={fill}
      />
      {/* The pale fuzz along a torn edge, where the fibres pull apart */}
      <path
        d="M44 0 C58 32 30 58 46 92 C62 126 28 148 38 186 C48 224 18 246 30 286
           C42 326 10 348 24 388 C38 428 6 452 20 494 C34 536 4 560 18 602
           C32 644 2 668 16 710 C30 752 0 776 14 818 C28 860 6 884 22 922
           C38 960 20 978 34 1000"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        opacity="0.28"
      />
    </svg>
  );
}

/** One printed flower: coral bloom, a stem, two sage leaves. */
function Buti({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-4.4"
          rx="2.2"
          ry="3.6"
          fill={CLAY}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="1.5" fill={TERRACOTTA} />
      <path d="M0 4 C1 12 -1 18 0 24" fill="none" stroke={OLIVE} strokeWidth="1.1" />
      <path d="M0 11 C-6 9 -9 13 -8 17 C-3 17 0 15 0 11 Z" fill={OLIVE} />
      <path d="M0 16 C6 14 9 18 8 22 C3 22 0 20 0 16 Z" fill={OLIVE} />
    </g>
  );
}

/**
 * The printed flower field on the cream half of the leaf — a half-drop
 * repeat, which is how block-printed cloth actually lays out (a straight
 * grid reads as wallpaper and gives away that it is machine-made).
 */
export function ButiField({
  id,
  className,
  scale = 52,
}: {
  id: string;
  className?: string;
  scale?: number;
}) {
  const patternId = `buti-${id}`;
  const h = scale * 1.42;

  return (
    <svg aria-hidden="true" focusable="false" className={cn("h-full w-full", className)}>
      <defs>
        <pattern id={patternId} width={scale} height={h} patternUnits="userSpaceOnUse">
          <Buti x={scale * 0.28} y={h * 0.26} s={scale / 52} />
          <Buti x={scale * 0.78} y={h * 0.74} s={scale / 52} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * The brick-rose disc the reference sets its seated figure against — a
 * damask ground, tone-on-tone. It is a halo, so it wants to sit BEHIND a
 * subject; on its own it is just a circle.
 */
export function Medallion({ id, className }: { id: string; className?: string }) {
  const patternId = `damask-${id}`;

  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
    >
      <defs>
        <pattern id={patternId} width="34" height="34" patternUnits="userSpaceOnUse">
          {/* A paisley-ish sprig, repeated tone-on-tone at low contrast */}
          <g fill="#ffffff" opacity="0.16">
            <path d="M17 6 C25 10 26 20 19 25 C13 29 7 25 8 19 C9 13 15 12 17 16 C18 19 15 21 13 19" />
            <circle cx="6" cy="28" r="1.6" />
            <circle cx="28" cy="9" r="1.6" />
          </g>
        </pattern>
      </defs>
      <circle cx="100" cy="100" r="100" fill={TERRACOTTA} />
      <circle cx="100" cy="100" r="100" fill={`url(#${patternId})`} />
    </svg>
  );
}

/** The peacock-headed morchhal — teal shaft, twin discs, a crowned finial. */
export function Parasol({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 300"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
    >
      {/* Shaft, banded */}
      <path d="M60 300 L60 96" stroke={TEAL} strokeWidth="7" />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M54 ${112 + i * 20} L66 ${112 + i * 20}`}
          stroke={GOLD}
          strokeWidth="2"
        />
      ))}
      {/* Twin discs */}
      {[
        [30, 108],
        [90, 132],
      ].map(([cx, cy]) => (
        <g key={cx}>
          <ellipse cx={cx} cy={cy} rx="22" ry="26" fill={TEAL} />
          <ellipse
            cx={cx}
            cy={cy}
            rx="12"
            ry="15"
            fill="none"
            stroke={GOLD}
            strokeWidth="1.6"
          />
          <circle cx={cx} cy={cy} r="4" fill={GOLD} />
        </g>
      ))}
      <path d="M60 116 L30 108 M60 138 L90 132" stroke={TEAL} strokeWidth="5" />
      {/* Peacock head finial */}
      <path d="M60 96 C60 62 72 44 60 26 C44 34 40 62 48 84 Z" fill={TEAL} />
      <circle cx="57" cy="34" r="8" fill={TEAL} />
      <circle cx="54" cy="32" r="1.8" fill={PARCHMENT} />
      <path d="M50 34 L38 38 L50 42 Z" fill={GOLD} />
      {[0, 7, 14].map((d) => (
        <path
          key={d}
          d={`M${57 + d * 0.3} 26 C${58 + d * 0.4} ${16 - d * 0.3} ${62 + d} ${
            10 - d * 0.4
          } ${64 + d} ${6 - d * 0.3}`}
          fill="none"
          stroke={GOLD}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
