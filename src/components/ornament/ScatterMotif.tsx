import { mulberry32 } from "./HeritageArt";
import { cn } from "@/lib/utils";

/**
 * A scattered field of three tiny motifs — a paisley, a five-petal sprig and
 * a peahen silhouette — tiled the way the business card scatters them across
 * its cream. Linework in `currentColor`; set the colour and the opacity
 * (`strength`) on the wrapper. Placement is scattered from a seed so the
 * server and client draw the same field (same technique as CourtBrocade /
 * FloweringTree).
 *
 * NO viewBox on the outer <svg> — like EmblemField, the tile must hold a
 * constant physical size however large the band gets (`patternUnits=
 * "userSpaceOnUse"`), not magnify with it.
 */
export default function ScatterMotif({
  id,
  scale = 108,
  strength = 0.06,
  className,
}: {
  id: string;
  scale?: number;
  strength?: number;
  className?: string;
}) {
  const patternId = `scatter-${id}`;
  const s = scale;
  const rand = mulberry32(id.split("").reduce((a, c) => a + c.charCodeAt(0), 7));

  // four motifs per tile, jittered
  const marks = Array.from({ length: 4 }, () => ({
    x: Math.round(rand() * s * 100) / 100,
    y: Math.round(rand() * s * 100) / 100,
    r: Math.round(rand() * 360),
    k: Math.floor(rand() * 3), // which motif
    z: Math.round((0.7 + rand() * 0.5) * 100) / 100,
  }));

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ opacity: strength }}
    >
      <svg className="h-full w-full" aria-hidden="true" focusable="false" preserveAspectRatio="none">
        <defs>
          <pattern id={patternId} width={s} height={s} patternUnits="userSpaceOnUse">
            {marks.map((m, i) => (
              <g
                key={i}
                transform={`translate(${m.x} ${m.y}) rotate(${m.r}) scale(${m.z})`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              >
                {m.k === 0 ? (
                  /* paisley */
                  <path d="M0 0 C10 -2 12 -12 4 -18 C-6 -24 -16 -16 -12 -6 C-9 1 -4 1 0 0 Z M-2 -8 C0 -10 2 -8 1 -5" />
                ) : m.k === 1 ? (
                  /* five-petal sprig */
                  <g>
                    {[0, 72, 144, 216, 288].map((a) => (
                      <ellipse key={a} cx="0" cy="-5" rx="2.4" ry="4" transform={`rotate(${a})`} />
                    ))}
                    <circle cx="0" cy="0" r="1.2" fill="currentColor" stroke="none" />
                    <path d="M0 4 L0 12" strokeWidth="0.7" />
                  </g>
                ) : (
                  /* peahen silhouette — profile body + short trailing tail */
                  <path d="M-8 4 C-12 -2 -6 -8 0 -7 C4 -6 6 -3 5 0 C4 3 0 5 -3 4 C0 8 8 10 16 8 M-6 -6 C-7 -12 -3 -16 0 -14" />
                )}
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
