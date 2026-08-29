import { cn } from "@/lib/utils";

/**
 * THE HERITAGE ART VOCABULARY.
 *
 * Four drawings taken from the royal-archive reference language: a peacock,
 * a palace arcade, a flowering tree, a floral spray. Together with the
 * emblem (Emblem.tsx), the brocade (CourtBrocade.tsx) and the margin pieces
 * (MarginArt.tsx) they are the whole art vocabulary of the site. Nothing
 * here is placed directly — everything goes through <HeritageBackground>,
 * which owns strength, position, cropping and fade.
 *
 * THEY ARE ALL DRAWN TO BE CROPPED. Every one of these runs off at least
 * one edge of its own viewBox, and that is the point: the art direction
 * asks for artwork that feels DISCOVERED — a mural surviving on a wall, a
 * miniature seen at the torn edge of a page — rather than an illustration
 * centred in a box. A motif that fits neatly inside its frame reads as
 * clip-art, which is the exact failure this vocabulary exists to avoid.
 *
 * LINEWORK ONLY, IN currentColor. These are drawn the way a manuscript is
 * ruled — one ink, one weight, no fills except where a shape needs to read
 * as solid at small size. That is what lets the same peacock be antique
 * gold on navy in the hero and heritage red on ivory further down without a
 * variant, and it is why they never fight a photograph.
 *
 * WHAT IS DELIBERATELY NOT HERE: FIGURES. The reference artworks carry
 * miniature-style human figures, and they are the one element that cannot
 * be rebuilt honestly in hand-authored vector at this scale — a
 * hand-drawn figure in flat linework lands as clip-art almost every time,
 * and one bad figure discredits the whole archive. Figures should come in
 * as real artwork through <HeritageBackground image=...> when the
 * paintings are supplied. Everything here is a form that vector genuinely
 * does better than a scan: it stays a hairline at any size.
 *
 * HYDRATION. Anything computed with Math.sin/Math.cos is rounded to two
 * decimals before it reaches an attribute — those two functions are
 * explicitly implementation-defined in ECMAScript and Node and the browser
 * differ in the last bit, which is invisible on screen and fatal to
 * hydration. Same fix as <EmblemCrest> and <CourtBrocade>; any new artwork
 * that reaches for trig needs it too.
 */

/** Two decimals: finer than these viewBoxes can draw, identical everywhere. */
const round2 = (value: number) => Math.round(value * 100) / 100;

/** Seeded RNG, so a scattered canopy scatters the same way on both sides
 *  of the server/client boundary. Same generator as <CourtBrocade>. */
export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Shared attributes. `non-scaling-stroke` is what keeps a hairline a
 *  hairline whether the drawing renders at 200px or 1600px — without it a
 *  peacock scaled to a band edge comes out drawn in a 6px marker pen. */
const LINE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke",
} as const;

/* ============================================================
   THE PEACOCK

   The signature motif of the reference language, and the one figure in it
   that is unmistakably Indian without being a costume.

   THE TAIL TRAILS, IT DOES NOT FAN. A fanned display peacock is the
   souvenir version; in Rajasthani painting the bird is almost always drawn
   in profile with the train sweeping behind and below it, eyes scattered
   along the length. It also happens to be the shape that crops well — the
   train runs off the bottom of the viewBox, so the bird can sit at a band
   edge and disappear into it rather than stopping mid-air.
   ============================================================ */

export function Peacock({ className }: { className?: string }) {
  /* Five feathers of the train, each ending in an eye. Hand-placed rather
     than generated: the spacing has to open up toward the outside of the
     sweep, which a loop gets wrong and an eye gets right. */
  const train: { d: string; eye: [number, number]; a: number }[] = [
    { d: "M262 266 C318 292 358 356 374 452", eye: [374, 452], a: 14 },
    { d: "M258 277 C306 310 340 374 350 468", eye: [350, 468], a: 8 },
    { d: "M253 287 C292 324 318 388 322 482", eye: [322, 482], a: 2 },
    { d: "M247 295 C278 336 296 400 294 492", eye: [294, 492], a: -4 },
    { d: "M240 302 C264 346 274 410 266 500", eye: [266, 500], a: -10 },
  ];

  return (
    <svg
      viewBox="0 0 420 520"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      {...LINE}
    >
      {/* THE TRAIN FIRST, so the body overlaps it rather than the other way
          round — the bird sits in front of its own tail. */}
      <g opacity="0.85">
        {train.map((feather) => (
          <path key={feather.d} d={feather.d} strokeWidth="0.9" />
        ))}

        {/* The eyes. Three rings and a pupil is the whole motif; any more
            detail closes up into a blob the moment this renders small. */}
        {train.map((feather) => (
          <g
            key={`eye-${feather.eye[0]}`}
            transform={`translate(${feather.eye[0]} ${feather.eye[1]}) rotate(${feather.a})`}
          >
            <ellipse cx="0" cy="0" rx="12" ry="15" strokeWidth="0.9" />
            <ellipse cx="0" cy="0" rx="7" ry="9" strokeWidth="0.9" />
            <ellipse cx="0" cy="0" rx="3" ry="4" fill="currentColor" stroke="none" />
          </g>
        ))}

        {/* Barbs — a few short strokes off each shaft. They are what stop
            the train reading as five bent wires. */}
        {train.slice(0, 4).map((feather, i) => (
          <g key={`barb-${i}`} opacity="0.5" strokeWidth="0.7">
            <path d={`M${292 + i * 8} ${338 + i * 6} l${16 - i * 3} -13`} />
            <path d={`M${304 + i * 6} ${386 + i * 5} l${17 - i * 3} -12`} />
          </g>
        ))}
      </g>

      {/* THE BODY. One closed curve, deliberately plump — a peacock drawn
          slim reads as a pheasant. */}
      <path
        d="M170 206 C132 214 112 250 124 282 C137 316 190 330 232 312
           C270 296 282 254 264 226 C248 200 210 198 170 206 Z"
        strokeWidth="1.2"
      />

      {/* The folded wing, set into the body */}
      <path
        d="M166 236 C196 216 236 224 254 250 C232 274 190 278 166 260"
        strokeWidth="0.9"
        opacity="0.8"
      />
      <g opacity="0.45" strokeWidth="0.7">
        <path d="M182 240 C198 232 218 234 230 244" />
        <path d="M178 252 C196 244 216 246 230 256" />
      </g>

      {/* THE NECK — two tapering lines rather than a stroked path, so it
          narrows toward the head the way a drawn neck does. */}
      <path d="M170 208 C158 172 158 132 168 104" strokeWidth="1.2" />
      <path d="M204 200 C196 168 190 132 192 106" strokeWidth="1.2" />

      {/* THE HEAD. Small — this is the whole trick with peacocks; a head
          drawn to a comfortable size makes the bird look like a duck. */}
      <path
        d="M168 104 C164 88 172 76 186 76 C200 76 208 86 206 100
           C205 108 200 112 192 112 L170 112 Z"
        strokeWidth="1.2"
      />
      <path d="M166 96 L142 100 L167 106" strokeWidth="1" />
      <circle cx="188" cy="92" r="2.6" fill="currentColor" stroke="none" />

      {/* THE CREST. Three stalks with a bud on each — the detail that names
          the bird from across a page. */}
      {[
        { d: "M180 76 C177 62 174 54 170 46", c: [170, 43] },
        { d: "M188 75 C188 61 188 53 188 44", c: [188, 41] },
        { d: "M196 76 C199 62 203 54 208 47", c: [208, 44] },
      ].map((stalk) => (
        <g key={stalk.d}>
          <path d={stalk.d} strokeWidth="0.9" />
          <circle cx={stalk.c[0]} cy={stalk.c[1]} r="3.4" strokeWidth="0.9" />
        </g>
      ))}

      {/* Legs and the perch line they stand on. The perch is what puts the
          bird ON something instead of floating in the band. */}
      <g strokeWidth="1">
        <path d="M176 322 L172 356 M172 356 L158 368 M172 356 L186 368 M172 356 L172 370" />
        <path d="M214 320 L216 356 M216 356 L202 368 M216 356 L230 368 M216 356 L216 370" />
      </g>
      <path d="M96 370 L324 370" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}

/* ============================================================
   THE PALACE ARCADE

   A run of cusped arches on columns with three chhatri domes above — the
   skyline of a Rajput palace, drawn to be anchored to the BOTTOM of a band
   and cropped by it.

   THE CUSPS ARE GENERATED, NOT DRAWN. A multifoil arch is a semicircle
   scalloped into an odd number of lobes, and hand-writing that path is
   both unreadable and impossible to retune. `cuspedArch` walks the
   underlying semicircle, then joins consecutive points with a quadratic
   whose control point is pulled TOWARD the arch centre — which is what
   makes the lobes bulge into the opening and leaves the cusps pointing
   out. Pulling the other way gives a scalloped edge that looks Moorish
   rather than Rajput, which is the wrong archive.
   ============================================================ */

/** One multifoil arch outline, springing line to springing line. */
export function cuspedArch(x0: number, x1: number, ySpring: number, rise: number, foils = 9) {
  const cx = (x0 + x1) / 2;
  const rx = (x1 - x0) / 2;
  const points = Array.from({ length: foils + 1 }, (_, i) => {
    const angle = Math.PI - (Math.PI * i) / foils;
    return [round2(cx + rx * Math.cos(angle)), round2(ySpring - rise * Math.sin(angle))];
  });

  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < foils; i += 1) {
    const [ax, ay] = points[i];
    const [bx, by] = points[i + 1];
    // Midpoint of the chord, pulled 18% of the way toward the arch centre.
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    d += ` Q${round2(mx + (cx - mx) * 0.18)} ${round2(my + (ySpring - my) * 0.18)} ${bx} ${by}`;
  }
  return d;
}

/** A chhatri: the domed kiosk that tops a Rajput roofline. */
function Chhatri({ x, y, w }: { x: number; y: number; w: number }) {
  const h = w * 0.62;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Finial */}
      <path d={`M0 ${-h - 26} L0 ${-h - 10}`} strokeWidth="1" />
      <circle cx="0" cy={-h - 30} r="4" strokeWidth="1" />
      {/* Dome — a shallow onion, not a hemisphere */}
      <path
        d={`M${-w / 2} 0 C${-w / 2} ${-h * 0.9} ${-w * 0.22} ${-h - 10} 0 ${-h - 10}
            C${w * 0.22} ${-h - 10} ${w / 2} ${-h * 0.9} ${w / 2} 0 Z`}
        strokeWidth="1.1"
      />
      <path d={`M${-w * 0.62} 0 L${w * 0.62} 0`} strokeWidth="1" />
      <path d={`M${-w * 0.54} 9 L${w * 0.54} 9`} strokeWidth="0.8" opacity="0.7" />
      {/* The four posts the kiosk stands on */}
      {[-0.42, -0.14, 0.14, 0.42].map((f) => (
        <path key={f} d={`M${w * f} 9 L${w * f} ${w * 0.72}`} strokeWidth="0.9" />
      ))}
      <path d={`M${-w * 0.6} ${w * 0.72} L${w * 0.6} ${w * 0.72}`} strokeWidth="1" />
    </g>
  );
}

export function PalaceArcade({ className }: { className?: string }) {
  const BAYS = 6;
  const x0 = -40;
  const span = 260;
  const ySpring = 300;

  return (
    <svg
      viewBox="0 0 1440 460"
      /* `slice`, and anchored bottom: this is architecture, so it should be
         cut off by the edge of the band rather than letterboxed inside it. */
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      {...LINE}
    >
      {/* The arcade */}
      {Array.from({ length: BAYS }, (_, i) => {
        const left = x0 + i * span;
        const right = left + span;
        return (
          <g key={i}>
            {/* Outer arch, then an inset echo. The echo is what gives a flat
                vector arch the depth of a carved one — one line reads as a
                cut-out, two read as a moulding. */}
            <path d={cuspedArch(left + 26, right - 26, ySpring, 156)} strokeWidth="1.2" />
            <path
              d={cuspedArch(left + 42, right - 42, ySpring, 138)}
              strokeWidth="0.8"
              opacity="0.5"
            />
            {/* Columns down to the plinth */}
            <path d={`M${left + 26} ${ySpring} L${left + 26} 430`} strokeWidth="1.2" />
            <path d={`M${right - 26} ${ySpring} L${right - 26} 430`} strokeWidth="1.2" />
            {/* Capital and base */}
            <path
              d={`M${left + 14} ${ySpring} L${left + 38} ${ySpring} M${left + 16} ${ySpring + 12} L${left + 36} ${ySpring + 12}`}
              strokeWidth="0.9"
              opacity="0.75"
            />
            <path
              d={`M${left + 14} 418 L${left + 38} 418`}
              strokeWidth="0.9"
              opacity="0.75"
            />
          </g>
        );
      })}

      {/* The cornice the kiosks stand on */}
      <path d="M0 138 L1440 138" strokeWidth="1.1" opacity="0.8" />
      <path d="M0 148 L1440 148" strokeWidth="0.7" opacity="0.45" />

      {/* Three chhatris, unevenly spaced and unevenly sized. An even rhythm
          reads as a fence; a palace roofline never is one. */}
      <Chhatri x={250} y={138} w={104} />
      <Chhatri x={720} y={138} w={132} />
      <Chhatri x={1150} y={138} w={96} />

      {/* Jaali infill in the spandrels — the pierced screen between arches,
          kept faint so it stays masonry rather than becoming pattern. */}
      <g opacity="0.3" strokeWidth="0.7">
        {Array.from({ length: BAYS - 1 }, (_, i) => {
          const cx = x0 + span * (i + 1);
          return (
            <g key={cx}>
              <path d={`M${cx} 168 L${cx + 16} 186 L${cx} 204 L${cx - 16} 186 Z`} />
              <circle cx={cx} cy="186" r="5" />
            </g>
          );
        })}
      </g>

      <path d="M0 430 L1440 430" strokeWidth="1.1" opacity="0.8" />
    </svg>
  );
}

/* ============================================================
   THE FLOWERING TREE

   The single most common device in Rajasthani textile and mural work: a
   slim curving trunk, a handful of branches, and a canopy of small
   blossoms. It is the piece of the vocabulary that does "oversized
   botanical form" — it is meant to be scaled up past the band and cropped
   hard, not shown whole.

   The canopy is SCATTERED FROM A SEED rather than hand-placed, because 60
   hand-placed blossoms is unmaintainable and 60 random ones would hydrate
   into a different tree than the server drew. See mulberry32 above.
   ============================================================ */

function Blossom({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-4.6"
          rx="2.6"
          ry="4.2"
          strokeWidth="0.8"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="1.5" fill="currentColor" stroke="none" />
    </g>
  );
}

export function FloweringTree({ className }: { className?: string }) {
  /* Three canopies rather than one, at different heights — a single disc of
     blossom reads as a lollipop. */
  const canopies: { cx: number; cy: number; r: number; n: number; seed: number }[] = [
    { cx: 196, cy: 176, r: 118, n: 34, seed: 11 },
    { cx: 292, cy: 268, r: 84, n: 22, seed: 23 },
    { cx: 118, cy: 288, r: 76, n: 20, seed: 37 },
  ];

  const blooms = canopies.flatMap(({ cx, cy, r, n, seed }) => {
    const rand = mulberry32(seed);
    return Array.from({ length: n }, () => {
      const angle = rand() * Math.PI * 2;
      // sqrt keeps the scatter uniform across the disc instead of clumping
      // in the middle, which is what a real canopy does.
      const dist = Math.sqrt(rand()) * r;
      return {
        x: round2(cx + Math.cos(angle) * dist),
        y: round2(cy + Math.sin(angle) * dist * 0.86),
        s: round2(0.7 + rand() * 0.6),
      };
    });
  });

  return (
    <svg
      viewBox="0 0 420 620"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      {...LINE}
    >
      {/* Trunk — two lines that converge, so it tapers upward. A single
          stroked line gives a tree made of pipe. */}
      <path
        d="M186 620 C176 520 172 440 190 366 C202 316 208 268 202 214"
        strokeWidth="1.3"
      />
      <path
        d="M212 620 C216 522 214 442 208 368 C204 318 210 268 214 216"
        strokeWidth="1.3"
      />

      {/* Branches, alternating, each ending inside a canopy */}
      <g strokeWidth="1">
        <path d="M200 356 C240 336 274 306 292 272" />
        <path d="M198 340 C160 326 132 306 118 284" />
        <path d="M204 280 C232 262 252 240 262 214" />
        <path d="M200 262 C172 250 154 232 146 210" />
      </g>

      {/* Bark — three short strokes, no more. Texture on a background
          drawing is noise the moment it repeats. */}
      <g opacity="0.4" strokeWidth="0.7">
        <path d="M194 560 C198 540 196 524 192 508" />
        <path d="M204 470 C208 452 206 438 202 424" />
      </g>

      <g opacity="0.9">
        {blooms.map((bloom) => (
          <Blossom key={`${bloom.x}-${bloom.y}`} x={bloom.x} y={bloom.y} s={bloom.s} />
        ))}
      </g>

      {/* The ground the tree stands in — a hillock, the way a miniature
          always plants one, rather than a ruled line. */}
      <path
        d="M40 604 C96 578 150 590 200 600 C252 610 314 600 380 578"
        strokeWidth="0.9"
        opacity="0.55"
      />
    </svg>
  );
}

/* ============================================================
   THE FLORAL SPRAY

   The corner piece — a curving stem with three blooms and a pair of leaves,
   drawn to sit in the corner of a band the way a manuscript illuminates the
   head of a page. The smallest and most reusable thing in the vocabulary.

   It grows from the BOTTOM-LEFT of its viewBox and reaches up and right,
   so mirroring it with `-scale-x-100` gives the opposite corner for free.
   ============================================================ */

export function FloralSpray({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      {...LINE}
    >
      {/* The main stem and two offshoots */}
      <path d="M14 356 C60 300 84 246 96 186 C104 144 122 108 152 82" strokeWidth="1.2" />
      <path d="M92 210 C132 196 168 176 196 144" strokeWidth="1" />
      <path d="M76 268 C112 264 146 250 174 226" strokeWidth="1" />

      {/* Leaves — the pointed almond leaf of a block print, in pairs */}
      {[
        "M96 186 C70 178 52 156 52 132 C78 138 94 160 96 186 Z",
        "M100 168 C126 156 142 132 140 108 C114 118 100 142 100 168 Z",
        "M84 244 C60 240 44 222 42 200 C66 206 82 224 84 244 Z",
      ].map((d) => (
        <path key={d} d={d} strokeWidth="0.9" opacity="0.85" />
      ))}

      {/* Three blooms at the tips, at three sizes. Equal blooms read as a
          diagram; a spray is always graded. */}
      {[
        { x: 158, y: 74, s: 1.5 },
        { x: 202, y: 138, s: 1.1 },
        { x: 180, y: 220, s: 0.85 },
      ].map((bloom) => (
        <g
          key={`${bloom.x}`}
          transform={`translate(${bloom.x} ${bloom.y}) scale(${bloom.s})`}
        >
          {/* Outer petals */}
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <path
              key={angle}
              d="M0 -6 C7 -14 12 -24 0 -34 C-12 -24 -7 -14 0 -6 Z"
              strokeWidth="0.8"
              transform={`rotate(${angle})`}
            />
          ))}
          {/* Inner ring and centre */}
          <circle cx="0" cy="0" r="7.5" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="3" fill="currentColor" stroke="none" />
        </g>
      ))}

      {/* Two buds, closed */}
      {[
        { x: 128, y: 128, r: -24 },
        { x: 166, y: 250, r: 18 },
      ].map((bud) => (
        <g key={bud.x} transform={`translate(${bud.x} ${bud.y}) rotate(${bud.r})`}>
          <path d="M0 0 C-8 -8 -8 -20 0 -26 C8 -20 8 -8 0 0 Z" strokeWidth="0.9" />
          <path d="M0 0 L0 8" strokeWidth="0.8" opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}

/** The vocabulary, keyed for <HeritageBackground art="...">. Adding a
 *  drawing here is the only thing needed to make it available to a band. */
export const HERITAGE_ART = {
  peacock: Peacock,
  arcade: PalaceArcade,
  tree: FloweringTree,
  spray: FloralSpray,
} as const;

export type HeritageArtName = keyof typeof HERITAGE_ART;
