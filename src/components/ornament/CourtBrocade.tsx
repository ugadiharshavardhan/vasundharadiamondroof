import { cn } from "@/lib/utils";

/**
 * REF A — THE COURT BROCADE.
 *
 * The brand's own artwork, rebuilt as vector so it can back a full section
 * at any size without shipping a megabyte of JPEG: a parchment panel of blossom
 * trees, chhatri domes, a peacock, deer, horses and cloud scrolls, ruled
 * into columns with gold hairlines.
 *
 * It belongs to WORLD 04 (.world-court) and only there — the artwork is
 * drawn for an ivory ground and goes muddy on teal or terracotta. Inside a
 * photography section it competes with the photograph, which is the one
 * thing the design system says artwork must never do.
 *
 * Colour comes from brand tokens rather than currentColor: this is polychrome
 * artwork, not linework, so a single inherited colour cannot express it.
 */

const TERRACOTTA = "var(--color-brand-terracotta)";
const TERRACOTTA_DEEP = "var(--color-brand-red-ink)";
const TEAL = "var(--color-brand-teal)";
const GOLD = "var(--color-brand-gold)";
const SAND = "var(--color-brand-gold-soft)";
const CREAM = "var(--color-brand-ivory)";

/* ------------------------------------------------------------
   Deterministic layout

   The canopies are scattered, not hand-placed, but they must scatter the
   SAME way on the server and on the client — a Math.random canopy would
   hydrate into a different tree and React would blow the mismatch warning.

   SEEDING THE SCATTER IS ONLY HALF OF IT. mulberry32 gives the same
   sequence everywhere, but the polar-to-cartesian step below runs that
   sequence through Math.cos and Math.sin, and those two are explicitly
   implementation-defined in ECMAScript: engines may differ in the final
   bit, and Node and the browser do. A one-ULP difference is invisible on
   screen and fatal to hydration, because React compares the serialised
   attribute string. So every coordinate is rounded to two decimals before
   it reaches an attribute. Two decimals is far finer than a 1400-unit
   viewBox can render.

   This drawing only renders inside a Server Component today, where the
   client never re-renders it and a mismatch cannot occur — the rounding is
   here so that stays true the first time somebody drops it into a "use
   client" section. <EmblemCrest> is the same fix after the same bug.
   ------------------------------------------------------------ */

/** Two decimals: finer than this viewBox can draw, identical in every engine. */
const round2 = (value: number) => Math.round(value * 100) / 100;
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Bloom = { x: number; y: number; s: number };

/** Uniform scatter across a slightly flattened disc — a canopy, not a ball. */
function canopy(seed: number, cx: number, cy: number, r: number, count: number) {
  const rand = mulberry32(seed);
  const blooms: Bloom[] = [];
  for (let i = 0; i < count; i += 1) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * r;
    blooms.push({
      x: round2(cx + Math.cos(angle) * dist),
      y: round2(cy + Math.sin(angle) * dist * 0.84),
      s: round2(0.62 + rand() * 0.5),
    });
  }
  return blooms;
}

/* ------------------------------------------------------------
   Motifs
   ------------------------------------------------------------ */

/**
 * The blossom, defined once per document and stamped with <use>.
 *
 * This matters more than it looks. A canopy is ~90 blossoms and there are
 * three canopies per tile; drawing each blossom as its own six-element group
 * put roughly 7,500 SVG nodes on the homepage. As <use> stamps it is closer
 * to 250, and the renderer gets to reuse one rasterisation.
 */
function BlossomDef({ id }: { id: string }) {
  return (
    <g id={id}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-5.2"
          rx="3.5"
          ry="4.8"
          fill={TERRACOTTA}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="1.8" fill={GOLD} />
    </g>
  );
}

/** A blossom tree: gold armature, then the canopy scattered over it. */
export function BlossomTree({
  x,
  y,
  r,
  seed,
  bloomId,
  trunk = 0,
}: {
  x: number;
  y: number;
  r: number;
  seed: number;
  /** id of the <BlossomDef> to stamp. */
  bloomId: string;
  /** Height of the visible stem below the canopy. 0 draws a floating bough. */
  trunk?: number;
}) {
  /* Density is tuned by eye against the reference, where the canopies are
     solid masses of blossom. Below about 0.012·r² the cluster goes gappy and
     reads as scattered flowers rather than as a tree. */
  const blooms = canopy(seed, 0, 0, r, Math.round(r * r * 0.015));

  return (
    <g transform={`translate(${x} ${y})`}>
      {trunk > 0 ? (
        <g fill="none" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round">
          <path
            d={`M0 ${r * 0.5} C -6 ${r * 0.5 + trunk * 0.45} 8 ${
              r * 0.5 + trunk * 0.7
            } 2 ${r * 0.5 + trunk}`}
          />
          <path
            d={`M0 ${r * 0.66} C -${r * 0.5} ${r * 0.62} -${r * 0.62} ${
              r * 0.3
            } -${r * 0.7} ${r * 0.05}`}
          />
          <path
            d={`M0 ${r * 0.6} C ${r * 0.5} ${r * 0.58} ${r * 0.64} ${
              r * 0.26
            } ${r * 0.72} 0`}
          />
        </g>
      ) : null}
      {blooms.map((bloom, i) => (
        <use
          key={i}
          href={`#${bloomId}`}
          transform={`translate(${bloom.x.toFixed(1)} ${bloom.y.toFixed(
            1,
          )}) scale(${bloom.s.toFixed(2)})`}
        />
      ))}
    </g>
  );
}

/** Peacock in profile: teal body, gold crest, tail trailing into eye-spots. */
export function Peacock({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Tail — the long sweep, drawn first so the body sits over its root */}
      <path
        d="M-6 6 C-70 30 -132 78 -166 150 C-150 156 -128 150 -110 138 C-78 116 -34 62 -2 26 Z"
        fill={TEAL}
      />
      <path
        d="M-6 6 C-58 34 -108 84 -134 148"
        fill="none"
        stroke={GOLD}
        strokeWidth="1"
      />
      {/* Eye-spots down the tail */}
      {[
        [-38, 44],
        [-64, 70],
        [-88, 98],
        [-108, 128],
        [-56, 42],
        [-82, 68],
        [-104, 96],
      ].map(([ex, ey], i) => (
        <g key={i}>
          <ellipse cx={ex} cy={ey} rx="6.5" ry="5" fill={TERRACOTTA} />
          <circle cx={ex} cy={ey} r="2.2" fill={GOLD} />
        </g>
      ))}
      {/* Trailing filaments */}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${-96 - i * 16} ${132 + i * 6} C${-98 - i * 16} ${168 + i * 8} ${
            -92 - i * 16
          } ${196 + i * 10} ${-96 - i * 16} ${222 + i * 12}`}
          fill="none"
          stroke={TEAL}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      {/* Body, neck, head */}
      <path
        d="M-4 4 C14 -6 30 -4 38 8 C44 18 38 30 24 32 C10 34 -2 22 -4 4 Z"
        fill={TEAL}
      />
      <path
        d="M30 4 C34 -14 32 -30 24 -40 C18 -46 10 -44 10 -36 C10 -26 18 -14 22 2 Z"
        fill={TEAL}
      />
      <circle cx="18" cy="-42" r="7" fill={TEAL} />
      <circle cx="15" cy="-44" r="1.6" fill={CREAM} />
      <path d="M11 -44 L2 -41 L11 -38 Z" fill={GOLD} />
      {/* Crest */}
      {[-6, 0, 6].map((d) => (
        <g key={d}>
          <path
            d={`M${18 + d * 0.5} -49 L${19 + d} -60`}
            stroke={GOLD}
            strokeWidth="1.2"
            fill="none"
          />
          <circle cx={19 + d} cy={-61} r="1.8" fill={GOLD} />
        </g>
      ))}
      {/* Wing */}
      <path
        d="M4 8 C16 2 28 6 32 16 C24 24 10 24 4 8 Z"
        fill={TERRACOTTA}
        opacity="0.9"
      />
    </g>
  );
}

/** Chhatri: striped dome on a pillared base, with a gold finial. */
export function Chhatri({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Finial */}
      <path d="M0 -104 L0 -92" stroke={GOLD} strokeWidth="2" />
      <circle cx="0" cy="-88" r="5" fill={GOLD} />
      <path d="M-7 -80 C-7 -86 7 -86 7 -80 Z" fill={GOLD} />
      {/* Dome, alternating cream and terracotta gores */}
      <path d="M-52 -6 C-52 -60 -26 -80 0 -80 C26 -80 52 -60 52 -6 Z" fill={CREAM} />
      {[-38, -12, 14, 40].map((gx) => (
        <path
          key={gx}
          d={`M${gx} -6 C${gx} -52 ${gx + 6} -72 ${gx + 12} -78 L${gx + 12} -6 Z`}
          fill={TERRACOTTA}
          opacity="0.92"
        />
      ))}
      <path
        d="M-52 -6 C-52 -60 -26 -80 0 -80 C26 -80 52 -60 52 -6 Z"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.4"
      />
      {/* Teal cornice band with a gold key */}
      <rect x="-58" y="-6" width="116" height="16" fill={TEAL} />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M${-52 + i * 13} 8 L${-46 + i * 13} -4 L${-40 + i * 13} 8`}
          fill="none"
          stroke={GOLD}
          strokeWidth="1"
        />
      ))}
      {/* Cusped arch below */}
      <path
        d="M-34 92 L-34 34 C-34 14 -18 8 -8 14 C-3 17 3 17 8 14 C18 8 34 14 34 34 L34 92"
        fill="none"
        stroke={GOLD}
        strokeWidth="1.4"
      />
      {/* Twin columns */}
      {[-46, 46].map((cx) => (
        <g key={cx}>
          <rect
            x={cx - 6}
            y="10"
            width="12"
            height="82"
            fill="none"
            stroke={GOLD}
            strokeWidth="1.2"
          />
          <path d={`M${cx - 11} 92 L${cx + 11} 92`} stroke={GOLD} strokeWidth="1.6" />
          <path d={`M${cx - 11} 14 L${cx + 11} 14`} stroke={GOLD} strokeWidth="1.6" />
        </g>
      ))}
    </g>
  );
}

/** Leaping antelope — camel body, gold hooves, the ref's twin straight horns. */
export function Antelope({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M-42 4 C-30 -12 -4 -18 18 -12 C30 -9 38 -14 44 -24 C48 -18 46 -6 36 0 C24 8 4 12 -12 12 C-26 12 -36 10 -42 4 Z"
        fill={SAND}
      />
      {/* Legs, mid-stride */}
      <g stroke={SAND} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M-28 10 C-34 24 -42 32 -52 38" />
        <path d="M-14 12 C-16 28 -12 38 -4 46" />
        <path d="M14 8 C20 22 18 34 10 42" />
        <path d="M26 4 C36 16 44 22 54 24" />
      </g>
      {/* Horns */}
      <path d="M44 -26 C48 -44 52 -56 58 -68" fill="none" stroke={TEAL} strokeWidth="2" />
      <path d="M40 -26 C42 -44 44 -58 48 -70" fill="none" stroke={TEAL} strokeWidth="2" />
      <circle cx="46" cy="-20" r="1.6" fill={TEAL} />
      <path d="M-44 2 C-52 0 -56 6 -50 10" fill={SAND} />
    </g>
  );
}

/** Caparisoned horse with a rider — teal saddle-cloth, terracotta trim. */
export function HorseAndRider({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Body */}
      <path
        d="M-52 0 C-38 -18 -6 -24 22 -18 C34 -15 44 -22 50 -34 C56 -25 54 -8 40 -2 C24 6 0 10 -18 10 C-36 10 -46 8 -52 0 Z"
        fill={SAND}
      />
      {/* Saddle-cloth */}
      <path d="M-40 -8 C-22 -20 4 -22 22 -16 L18 16 C-4 16 -26 12 -40 6 Z" fill={TEAL} />
      <path
        d="M-40 6 C-26 12 -4 16 18 16"
        fill="none"
        stroke={TERRACOTTA}
        strokeWidth="4"
      />
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={-32 + i * 12} cy={-2} r="2.4" fill={GOLD} />
      ))}
      {/* Legs */}
      <g stroke={SAND} strokeWidth="5.5" strokeLinecap="round" fill="none">
        <path d="M-40 8 C-46 24 -54 32 -64 38" />
        <path d="M-18 10 C-20 28 -16 40 -8 48" />
        <path d="M16 8 C22 24 20 36 12 44" />
        <path d="M34 0 C44 14 52 20 62 22" />
      </g>
      {/* Head and bridle */}
      <path d="M50 -34 C58 -46 58 -58 50 -64 C42 -60 38 -46 40 -32 Z" fill={TEAL} />
      <path d="M44 -46 L56 -50" stroke={GOLD} strokeWidth="1.4" />
      <circle cx="49" cy="-54" r="1.8" fill={CREAM} />
      {/* Plume */}
      <path
        d="M52 -64 C50 -76 54 -84 60 -88"
        fill="none"
        stroke={TERRACOTTA}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Rider */}
      <path d="M-8 -20 C-8 -34 4 -40 10 -34 C16 -28 14 -18 8 -14 Z" fill={TERRACOTTA} />
      <circle cx="2" cy="-44" r="8" fill={SAND} />
      <path d="M-6 -48 C-4 -58 8 -58 10 -48 Z" fill={GOLD} />
      <path
        d="M8 -30 C18 -30 24 -26 26 -20"
        fill="none"
        stroke={TERRACOTTA}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Lotus bloom with teal pads — the ref's waterline motif. */
export function Lotus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Pads */}
      <path d="M-46 6 C-64 -6 -60 -26 -42 -30 C-34 -16 -36 -2 -46 6 Z" fill={TEAL} />
      <path
        d="M-40 8 C-40 -8 -28 -18 -18 -14 C-20 0 -30 8 -40 8 Z"
        fill={TERRACOTTA}
        opacity="0.85"
      />
      {/* Bloom */}
      {[-58, -30, 0, 30, 58].map((angle) => (
        <path
          key={angle}
          d="M0 0 C-11 -14 -8 -30 0 -40 C8 -30 11 -14 0 0 Z"
          fill={TERRACOTTA}
          transform={`rotate(${angle})`}
        />
      ))}
      <path d="M-20 0 C-8 10 8 10 20 0 Z" fill={TERRACOTTA_DEEP} />
      <circle cx="0" cy="-14" r="4" fill={GOLD} />
      {/* Stems */}
      <path d="M0 2 C2 22 -4 38 -2 56" fill="none" stroke={GOLD} strokeWidth="1.2" />
    </g>
  );
}

/** The gold cloud-scroll that punctuates the reference's right margin. */
export function CloudScroll({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      fill="none"
      stroke={GOLD}
      strokeWidth="1.4"
      strokeLinecap="round"
    >
      <path d="M-4 -46 L-4 -14" />
      <path d="M-30 -6 C-46 -6 -52 6 -46 16 C-40 26 -22 26 -14 16 C-6 6 -12 -6 -30 -6 Z" />
      <path d="M-32 4 C-38 4 -40 10 -36 13 C-32 16 -25 14 -25 9" />
      <path d="M-14 16 C-4 26 14 26 20 16 C26 6 20 -6 4 -6" />
      <path d="M8 4 C14 4 16 10 12 13" />
      <path d="M-4 26 L-4 54" />
    </g>
  );
}

/** A dancing court figure in a flared lehenga — the ref's top-left panel. */
export function CourtFigure({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Flared skirt, pleated */}
      <path
        d="M-4 -30 C-40 -18 -60 6 -66 34 C-40 44 -6 44 14 34 C10 6 6 -16 -4 -30 Z"
        fill={TERRACOTTA}
      />
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          d={`M${-6 - i * 2} -26 C${-24 - i * 6} -12 ${-40 - i * 4} 10 ${-46 - i * 3} 32`}
          fill="none"
          stroke={GOLD}
          strokeWidth="0.9"
          opacity="0.75"
        />
      ))}
      <path d="M-66 34 C-40 44 -6 44 14 34" fill="none" stroke={GOLD} strokeWidth="1.6" />
      {/* Torso and veil */}
      <path
        d="M-2 -32 C6 -46 4 -58 -4 -62 C-14 -58 -16 -44 -10 -32 Z"
        fill={TERRACOTTA_DEEP}
      />
      <circle cx="-6" cy="-68" r="9" fill={SAND} />
      <path d="M-15 -70 C-13 -82 1 -82 3 -70 Z" fill={TEAL} />
      {/* Arms, one raised */}
      <path
        d="M-8 -50 C-24 -50 -34 -42 -38 -32"
        fill="none"
        stroke={SAND}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M-2 -52 C10 -58 16 -66 18 -76"
        fill="none"
        stroke={SAND}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="19" cy="-79" r="3" fill={GOLD} />
    </g>
  );
}

/* ------------------------------------------------------------
   The panel
   ------------------------------------------------------------ */

const TILE_W = 600;
const TILE_H = 1120;

/**
 * One repeat of the brocade. Exported so a section can show a single panel
 * rather than a field of them.
 *
 * `idPrefix` namespaces the blossom definition. SVG ids are document-global,
 * and this renders on the server where useId is unavailable — two panels
 * sharing a prefix would have the second one's <use> resolve to the first
 * one's blossom, which happens to look identical but breaks the moment the
 * two are given different palettes.
 */
export function CourtPanelContents({ idPrefix }: { idPrefix: string }) {
  const bloomId = `${idPrefix}-bloom`;

  return (
    <>
      <defs>
        <BlossomDef id={bloomId} />
      </defs>

      {/* The gold rules that divide the reference into columns */}
      <g stroke={GOLD} strokeWidth="1.2" opacity="0.55">
        <path d={`M2 0 L2 ${TILE_H}`} />
        <path d={`M${TILE_W - 2} 0 L${TILE_W - 2} ${TILE_H}`} />
      </g>

      <CourtFigure x={92} y={150} s={1.05} />
      <Chhatri x={470} y={168} s={1} />
      <BlossomTree x={290} y={112} r={104} seed={1} bloomId={bloomId} />

      <Peacock x={452} y={330} s={1} />
      <HorseAndRider x={112} y={404} s={0.82} />
      <Lotus x={78} y={556} s={1} />
      <BlossomTree x={492} y={624} r={82} seed={7} bloomId={bloomId} />

      <Antelope x={286} y={716} s={1.05} />
      <BlossomTree x={72} y={836} r={98} seed={13} bloomId={bloomId} />
      <Chhatri x={352} y={1000} s={0.92} />
      <HorseAndRider x={150} y={1036} s={0.9} />

      <CloudScroll x={556} y={252} s={0.95} />
      <CloudScroll x={556} y={640} s={0.95} />
      <CloudScroll x={556} y={1004} s={0.95} />
    </>
  );
}

/**
 * The brocade as a tiling backdrop.
 *
 * `id` must be unique per instance — SVG pattern ids are document-global and
 * this renders on the server, where useId is unavailable.
 *
 * `scale` is the tile width in px; the height follows the artwork's ratio.
 * Below ~420 the motifs stop being readable and it turns into noise.
 */
export default function CourtBrocade({
  id,
  className,
  scale = 600,
}: {
  id: string;
  className?: string;
  scale?: number;
}) {
  const patternId = `court-${id}`;
  const height = (scale * TILE_H) / TILE_W;

  return (
    <svg aria-hidden="true" focusable="false" className={cn("h-full w-full", className)}>
      <defs>
        <pattern
          id={patternId}
          width={scale}
          height={height}
          patternUnits="userSpaceOnUse"
        >
          <g transform={`scale(${scale / TILE_W})`}>
            <CourtPanelContents idPrefix={patternId} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
