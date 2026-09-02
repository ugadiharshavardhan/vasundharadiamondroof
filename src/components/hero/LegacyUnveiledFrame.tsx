/**
 * The royal architectural frame for "The Legacy Unveiled".
 *
 * Two separate drawings, not one scaled down: the desktop frame is a full
 * mehrab arch on a double border rule with pilasters and a plinth, sized to
 * sit *around* a centred column of text. The mobile frame is pared right
 * back to a single shallow jharokha crown near the top — a lintel over a
 * lower-third composition, not a squashed version of the desktop arch.
 *
 * Every stroke carries `pathLength={1}` and the `lu-draw` class, so the
 * entrance timeline can draw each one on by tweening `stroke-dashoffset`
 * from 1 to 0. Colour comes from `.lu-frame` (antique gold); weight is kept
 * to a hairline and every path is well under half opacity — the frame
 * should be felt at the edge of vision, not read as a graphic.
 *
 * All path data uses fixed decimals. Nothing here calls a trig function, so
 * there is no server/client rounding drift to break hydration.
 */
export default function LegacyUnveiledFrame() {
  return (
    <>
      <DesktopFrame />
      <MobileFrame />
    </>
  );
}

function Rosette({
  x,
  y,
  scale,
  opacity,
}: {
  x: number;
  y: number;
  scale: number;
  opacity: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      strokeOpacity={opacity}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-12"
          rx="3.4"
          ry="8"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="2.2" />
    </g>
  );
}

function DesktopFrame() {
  return (
    <svg
      className="hidden md:block"
      viewBox="0 0 1300 860"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* Double border rule, inset from the viewport edge. */}
      <rect
        className="lu-draw"
        pathLength={1}
        x="30"
        y="30"
        width="1240"
        height="800"
        strokeOpacity="0.32"
      />
      <rect
        className="lu-draw"
        pathLength={1}
        x="44"
        y="44"
        width="1212"
        height="772"
        strokeOpacity="0.16"
      />

      {/* The mehrab, and one echo inside it — the echo is what gives a flat
          vector arch the depth of a carved one. */}
      <path
        className="lu-draw"
        pathLength={1}
        strokeOpacity="0.4"
        d="M390 486 L390 360 C390 250 470 200 560 180 C620 166 650 120 650 96 C650 120 680 166 740 180 C830 200 910 250 910 360 L910 486"
      />
      <path
        className="lu-draw"
        pathLength={1}
        strokeOpacity="0.22"
        d="M404 486 L404 362 C404 258 478 214 566 194 C622 181 650 138 650 116 C650 138 678 181 734 194 C822 214 896 258 896 362 L896 486"
      />

      {/* Pilasters dropping alongside the text column, and the plinth it
          stands on. */}
      <path
        className="lu-draw"
        pathLength={1}
        strokeOpacity="0.3"
        d="M390 486 L390 662"
      />
      <path
        className="lu-draw"
        pathLength={1}
        strokeOpacity="0.3"
        d="M910 486 L910 662"
      />
      <path
        className="lu-draw"
        pathLength={1}
        strokeOpacity="0.3"
        d="M330 686 L970 686"
      />
      <path
        className="lu-draw"
        pathLength={1}
        strokeOpacity="0.3"
        d="M330 676 L330 696"
      />
      <path
        className="lu-draw"
        pathLength={1}
        strokeOpacity="0.3"
        d="M970 676 L970 696"
      />

      {/* Lotus at the springing point of the arch. Static — too small to
          benefit from being drawn on, and it reads as part of the masonry. */}
      <g strokeWidth="1.1">
        <Rosette x={650} y={96} scale={0.92} opacity={0.5} />
      </g>
    </svg>
  );
}

function MobileFrame() {
  // Deliberately spare: one shallow jharokha crown near the top, and nothing
  // else — no side rules, no plinth, no rosette. The jewellery carries the
  // frame on mobile.
  return (
    <svg
      className="block md:hidden"
      viewBox="0 0 440 300"
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="lu-draw"
        pathLength={1}
        strokeOpacity="0.36"
        d="M70 150 L70 96 C70 52 118 34 168 26 C196 21 220 12 220 6 C220 12 244 21 272 26 C322 34 370 52 370 96 L370 150"
      />
    </svg>
  );
}
