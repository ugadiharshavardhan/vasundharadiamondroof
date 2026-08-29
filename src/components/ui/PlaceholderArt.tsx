import type { PlaceholderTone } from "@/data/assets";

/**
 * Stand-in artwork used until real photography is supplied — a bolt of
 * brocade in the brand palette: a jaali net with a lotus set in every
 * diamond, ruled top and bottom in gold.
 *
 * THE THING TO KNOW BEFORE EDITING THIS FILE. It has no `viewBox`, and that
 * is deliberate. These plates fill everything from a 96px thumbnail to a
 * full-bleed 2560px hero; with a viewBox the artwork scales with the box, so
 * a motif sized for a card renders six times over-scale across a hero and
 * the plate turns into one enormous flower. Without one, SVG user units are
 * CSS pixels and `patternUnits="userSpaceOnUse"` keeps the weave a constant
 * physical size at every element size — it tiles instead of magnifying.
 *
 * So: no viewBox, no percentage-positioned motifs, nothing centred. Anything
 * that must appear once rather than repeat does not belong on this plate.
 *
 * Hex is hardcoded rather than tokenised. These are swapped out the day the
 * client's photography lands, and hardcoding keeps the file self-contained
 * and obviously disposable.
 */

/**
 * FIVE TONES, AND THEY ARE THE BRAND PALETTE — nothing else.
 *
 *   night        deep oxblood; the darkest ground, and the hero
 *   teal         deep terracotta; the structural mid (name kept, see below)
 *   terracotta   dusty rose-terracotta; storytelling and cultural frames
 *   sand         soft gold; the one warm-light plate
 *   ivory        warm cream; the light plate
 *
 * THE TONE NAMES ARE A DATA CONTRACT, not a description of the hex. They
 * are set per-asset across src/data/assets.ts, so the names stay put when
 * the palette turns over and only the values here move. `night` and `teal`
 * are warm reds now, not blue and green; renaming them would mean touching
 * fifty asset records to change nothing.
 *
 * Spread these deliberately across a grid. Four `terracotta` plates in one
 * section undoes the whole point of rationing the colour.
 */
const TONE_FILL: Record<PlaceholderTone, string> = {
  night: "#eedac0",
  teal: "#f2d4be",
  terracotta: "#ebd5c3",
  sand: "#e8ddcb",
  ivory: "#f7f1e7",
};

/** Line colour, chosen for contrast against its own ground. Antique gold on
 *  every panel — gold leaf on the dark tones, and the darkened `gold-ink`
 *  value on sand and ivory, where the lighter gold would sit too close to
 *  its own ground to read as an accent at all. */
const TONE_LINE: Record<PlaceholderTone, string> = {
  night: "#b08a5a",
  teal: "#b08a5a",
  terracotta: "#b08a5a",
  sand: "#b08a5a",
  ivory: "#b08a5a",
};

/** The accent that picks out each lotus centre — the same gold as its
 *  panel's line colour; the pattern is one printed colour on one ground,
 *  not a second accent layered over it. */
const TONE_BLOOM: Record<PlaceholderTone, string> = TONE_LINE;

export default function PlaceholderArt({
  tone = "night",
  variant = 0,
  className,
}: {
  tone?: PlaceholderTone;
  variant?: number;
  className?: string;
}) {
  const line = TONE_LINE[tone];
  const bloom = TONE_BLOOM[tone];
  const uid = `plate-${tone}-${variant}`;

  /* Four weaves off one drawing, so a grid of plates has rhythm without any
     two neighbours looking identical. Tiles run large — this is meant to
     read as a quiet, oversized engraving behind a photograph, not as a
     dense repeating grid competing with it. */
  const s = [128, 150, 108, 180][variant % 4];
  const tilt = [0, 12, -8, 20][variant % 4];

  const half = s / 2;
  const petal = { rx: s / 24, ry: s / 10, cy: -s / 9 };

  return (
    <svg
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id={uid}
          width={s}
          height={s}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${tilt})`}
        >
          {/* The net — kept thin and faint: a structural connector, not a
              second motif competing with the lotus it carries. */}
          <path
            d={`M${half} 0 L${s} ${half} L${half} ${s} L0 ${half} Z`}
            fill="none"
            stroke={line}
            strokeWidth="0.7"
            opacity="0.26"
          />
          {/* A lotus in every diamond — this is the emblem, printed at
              full textile strength rather than faded into the net. */}
          <g transform={`translate(${half} ${half})`} opacity="0.82">
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy={petal.cy}
                rx={petal.rx}
                ry={petal.ry}
                fill="none"
                stroke={line}
                strokeWidth="0.6"
                transform={`rotate(${i * 45})`}
              />
            ))}
            <circle cx="0" cy="0" r={s / 26} fill={bloom} />
          </g>
          {/* Gold points where the net crosses */}
          <circle cx={half} cy="0" r="1" fill={line} opacity="0.4" />
          <circle cx="0" cy={half} r="1" fill={line} opacity="0.4" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill={TONE_FILL[tone]} />
      <rect width="100%" height="100%" fill={`url(#${uid})`} />

      {/* Selvedge — the gold rules a length of brocade is bounded by.
          Drawn as <rect>, not <path>: path `d` takes numbers only, so a
          percentage width has to come from an element that accepts one. The
          bottom pair is placed at y=100% and pulled back up by a transform,
          which is what anchors it to the edge at any height. */}
      <g fill={line} opacity="0.45">
        <rect x="0" y="10" width="100%" height="1" />
        <rect x="0" y="14.5" width="100%" height="0.6" />
      </g>
      <g fill={line} opacity="0.45" transform="translate(0 -11)">
        <rect x="0" y="100%" width="100%" height="1" />
      </g>
      <g fill={line} opacity="0.45" transform="translate(0 -15.5)">
        <rect x="0" y="100%" width="100%" height="0.6" />
      </g>
    </svg>
  );
}
