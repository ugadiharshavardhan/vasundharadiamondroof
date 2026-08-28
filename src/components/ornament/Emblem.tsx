import { cn } from "@/lib/utils";

/**
 * THE VASUNDHARA EMBLEM AS A REPEATING FIELD.
 *
 * The brand identity is carried by one mark — the eight-petal lotus — and
 * by that mark repeated. Everything else on this site is a ground, a
 * photograph or a piece of type; this is the only thing that is *the
 * brand*, so it is the one motif allowed to recur.
 *
 * The mark on its own is <Rosette> in ./Ornament.tsx, and it is the same
 * eight petals drawn there. Do not add a third lotus to this codebase: a
 * signature that exists in three slightly different drawings is not a
 * signature.
 *
 * THE RULE THAT KEEPS IT ONE. A signature stops meaning anything the moment
 * it becomes wallpaper. So the field is never applied at a uniform
 * strength: it is graded down the page by the four .emblem-* classes in
 * globals.css — whisper in the hero, quiet along the introduction's margin,
 * present behind the archive, signature in the footer — and it is almost
 * always masked to an edge rather than flooded across a band. Reach for
 * `strength="quiet"` and a mask first; `signature` is the footer's, and the
 * footer's alone.
 *
 * It inherits `currentColor` rather than naming a colour, so the same
 * component is gold-light on teal and gold-ink on ivory without a variant —
 * set the colour on the wrapper, usually `text-accent`.
 *
 * NO viewBox, deliberately — the same reasoning as <PlaceholderArt>. These
 * fields stretch from a 200px margin strip to a full-bleed 2560px band;
 * with a viewBox the motif would scale with the box and one emblem would
 * fill a hero. Without one, SVG user units are CSS pixels and
 * `patternUnits="userSpaceOnUse"` holds the emblem at a constant physical
 * size however large the element gets — it tiles instead of magnifying.
 *
 * `id` must be unique per instance: pattern ids are document-global, and a
 * collision silently renders the wrong tile.
 */
export default function EmblemField({
  id,
  scale = 120,
  strength = "quiet",
  className,
}: {
  id: string;
  /** Tile size in CSS pixels. Below ~90 the lotus closes up into a dot. */
  scale?: number;
  strength?: "whisper" | "quiet" | "present" | "signature";
  className?: string;
}) {
  const patternId = `emblem-${id}`;
  const s = scale;
  const half = s / 2;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        `emblem-${strength}`,
        className,
      )}
    >
      <svg
        className="h-full w-full"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id={patternId} width={s} height={s} patternUnits="userSpaceOnUse">
            {/* The jaali net the emblems are set into — a single thin
                diamond, kept fainter than the motif it carries so the
                lotus stays the subject and the net stays the join. */}
            <path
              d={`M${half} 0 L${s} ${half} L${half} ${s} L0 ${half} Z`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              opacity="0.35"
            />

            {/* The emblem, centred in the diamond */}
            <g
              transform={`translate(${half} ${half}) scale(${s / 150})`}
              stroke="currentColor"
              strokeWidth={1.4 * (150 / s)}
              fill="none"
            >
              {Array.from({ length: 8 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="0"
                  cy="-17"
                  rx="5.4"
                  ry="12"
                  transform={`rotate(${i * 45})`}
                />
              ))}
              <circle cx="0" cy="0" r="3.4" fill="currentColor" stroke="none" />
            </g>

            {/* Gold points where the net crosses — the brocade's tack
                stitches. They are what stops the field reading as a
                machine-drawn grid. */}
            <circle cx={half} cy="0" r="1.4" fill="currentColor" opacity="0.55" />
            <circle cx="0" cy={half} r="1.4" fill="currentColor" opacity="0.55" />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * THE CREST — the emblem drawn once, very large, as artwork rather than as
 * texture.
 *
 * This exists because of a specific failure: a hero that is a dark ground, a
 * headline and a 5% pattern is *restrained*, but it is also empty, and empty
 * reads as unfinished UI rather than as a luxury opening. A heritage house
 * opens on an image. Until the client's photography lands there is no image,
 * so the house's own mark is drawn at architectural scale to be one — a
 * mehrab arch, a jaali fan, and a twelve-petal lotus at the springing point.
 *
 * IT IS SIZED TO BE CROPPED. The crest is meant to run off the bottom and
 * the right of its frame, the way a carved panel is cropped by a doorway.
 * `preserveAspectRatio="xMidYMax slice"` does that; a fully visible crest
 * floating inside the hero looks like a logo, not architecture.
 *
 * When real photography arrives this comes out of the hero and the
 * photograph takes the same slot. Nothing else changes.
 */
export function EmblemCrest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 560"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      fill="none"
      stroke="currentColor"
    >
      {/* The mehrab, three times: an outer arch and two inset echoes. The
          echoes are what give a flat vector arch the depth of a carved one. */}
      {[0, 26, 52].map((inset, i) => (
        <path
          key={inset}
          d={`M${40 + inset} 560 L${40 + inset} ${250 + inset * 0.55}
              C${40 + inset} ${120 + inset * 0.7} ${120 + inset * 0.5} ${40 + inset} 200 ${40 + inset}
              C${280 - inset * 0.5} ${40 + inset} ${360 - inset} ${120 + inset * 0.7} ${360 - inset} ${250 + inset * 0.55}
              L${360 - inset} 560`}
          strokeWidth={i === 0 ? 2 : 1}
          opacity={i === 0 ? 1 : 0.55}
        />
      ))}

      {/* The jaali fan filling the arch head — radial ribs from the lotus
          out to the arch, which is how the light actually falls through a
          pierced screen.

          ROUNDED, AND IT HAS TO BE. Math.sin and Math.cos are explicitly
          implementation-defined in ECMAScript — they are allowed to differ
          in the last bit between engines, and Node and the browser do
          differ. React renders the server's number into the HTML and then
          recomputes it on the client, so an unrounded rib serialises as
          y2="125.2795581546182" on the server and 125.27955815461819 on the
          client, and the whole tree fails to hydrate. Two decimal places is
          well past what a 400-unit viewBox can express and is identical
          everywhere. Any new artwork that reaches for a trig function needs
          the same treatment. */}
      <g opacity="0.42" strokeWidth="0.9">
        {Array.from({ length: 17 }, (_, i) => {
          const angle = (Math.PI * i) / 16;
          const round = (value: number) => Math.round(value * 100) / 100;
          return (
            <line
              key={i}
              x1={200}
              y1={250}
              x2={round(200 - Math.cos(angle) * 150)}
              y2={round(250 - Math.sin(angle) * 150)}
            />
          );
        })}
        {[60, 100, 140].map((r) => (
          <path key={r} d={`M${200 - r} 250 A${r} ${r} 0 0 1 ${200 + r} 250`} />
        ))}
      </g>

      {/* The lotus at the springing point — twelve petals here rather than
          the field's eight, because at this size eight reads as a daisy. */}
      <g transform="translate(200 250)">
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-34"
            rx="10"
            ry="24"
            strokeWidth="1.4"
            transform={`rotate(${i * 30})`}
          />
        ))}
        <circle cx="0" cy="0" r="13" strokeWidth="1.4" />
        <circle cx="0" cy="0" r="5" fill="currentColor" stroke="none" />
      </g>

      {/* Finial and the plinth line the whole thing stands on */}
      <path d="M200 40 L200 14" strokeWidth="1.6" />
      <circle cx="200" cy="8" r="6" strokeWidth="1.4" />
      <path d="M0 470 L400 470" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
