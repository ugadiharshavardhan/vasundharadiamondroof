import Image from "next/image";
import { HERITAGE_ART, type HeritageArtName } from "./HeritageArt";
import { cn } from "@/lib/utils";

/**
 * THE HERITAGE BACKGROUND LAYER.
 *
 * One component for every piece of archival artwork that sits behind
 * content anywhere on the site. Sections should never position artwork
 * themselves — that is how a system turns into fourteen slightly different
 * absolutely-positioned divs with fourteen different opacities.
 *
 * THE IDEA IT EXISTS TO PROTECT. The artwork should feel DISCOVERED, not
 * pasted on: a mural surviving on a palace wall, a miniature glimpsed at
 * the torn edge of a page, a botanical form so oversized you only see a
 * third of it. Everything in the API pushes that way — art is cropped by
 * default, faded at a seam by default, and capped well below the strength
 * at which it would read as a picture.
 *
 * WHAT IT TAKES:
 *
 *   art        a drawing from the vocabulary in HeritageArt.tsx, inked in
 *              currentColor — set the colour on this component's own
 *              className (usually a .pattern-* family class).
 *   image      OR a real artwork file. This is the path for the reference
 *              paintings when they land: figures, polychrome, painted
 *              texture — everything vector cannot do honestly.
 *   strength   how loud. See the scale below.
 *   place      where in the band, with the crop that implies.
 *   scale      how big, as a % of the band's width. Responsive.
 *   fade       which edge it dissolves into.
 *   mask       raw CSS mask-image, when `fade` is not the shape you want.
 *   blend      a mix-blend-mode. Read the warning before using one.
 *   hideBelow  drop it entirely on small screens.
 *
 * USAGE. The section must be `relative` and `overflow-hidden`, and the
 * CONTENT next to this must be `relative` so it stacks above:
 *
 *   <section className="relative overflow-hidden">
 *     <HeritageBackground art="peacock" place="right" strength="quiet"
 *                         scale={38} fade="left" className="pattern-red" />
 *     <Container className="relative"> ... </Container>
 *   </section>
 *
 * Forget the `relative` on the content and the artwork paints over it —
 * this component is deliberately NOT negatively z-indexed, because a
 * negative z-index escapes the section's stacking context and slides the
 * artwork behind the page background entirely, where it vanishes.
 */

/* ------------------------------------------------------------
   STRENGTH

   The whole art direction lives in this table. 8–25% is the working band
   for anything with text near it; the top of the scale is only for artwork
   that has been deliberately isolated away from copy.

   `exposed` at 34% is the ceiling and it is not a starting point. If a
   drawing needs to be louder than `present` to be seen, the drawing is in
   the wrong place — move it to an empty margin instead of turning it up.
   ------------------------------------------------------------ */
const STRENGTH_CLASS = {
  /** 8% — directly behind body copy. A texture you feel, not a shape. */
  buried: "art-buried",
  /** 14% — behind a heading, or in a wide margin. The default. */
  quiet: "art-quiet",
  /** 22% — beside content, in a column of its own. */
  present: "art-present",
  /** 34% — isolated, nothing over it. The only strength that may read as a picture. */
  exposed: "art-exposed",
} as const;

/* ------------------------------------------------------------
   PLACEMENT

   Every preset anchors the artwork to an edge, because artwork anchored to
   an edge gets cropped by it and cropped artwork is the entire look. There
   is deliberately no "centred, fully visible" placement: that is a stock
   background, and it is what this system exists to prevent.

   WHAT `scale` MEANS DEPENDS ON THE PLACEMENT, and the rule is simply
   "the axis the placement did not already pin":

     left / right          pinned top and bottom, so scale is a WIDTH
     the four corners      pinned on one corner only, so scale is a WIDTH
                           and the drawing's own ratio supplies the height
     top / bottom          pinned left and right, so scale is a HEIGHT
     fill                  pinned on all four sides; scale is ignored

   Getting this wrong is not a subtle bug. A band placement with a width
   and no height resolves to a zero-height box and the artwork silently
   does not render at all, which is exactly what the AXIS table prevents.
   ------------------------------------------------------------ */
const PLACE_CLASS = {
  left: "inset-y-0 left-0",
  right: "inset-y-0 right-0",
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0",
  "bottom-left": "bottom-0 left-0",
  "bottom-right": "bottom-0 right-0",
  bottom: "inset-x-0 bottom-0",
  top: "inset-x-0 top-0",
  fill: "inset-0",
} as const;

type Place = keyof typeof PLACE_CLASS;

/** Which dimension `scale` sizes. See the note above. */
const PLACE_AXIS: Record<Place, "width" | "height" | "none"> = {
  left: "width",
  right: "width",
  "top-left": "width",
  "top-right": "width",
  "bottom-left": "width",
  "bottom-right": "width",
  bottom: "height",
  top: "height",
  fill: "none",
};

/* ------------------------------------------------------------
   FADE

   Named for where the artwork DISAPPEARS, not where it is solid — `fade
   ="left"` is artwork that dissolves toward the left edge of its box.

   `seam` is the one to reach for behind a full band: it softens top and
   bottom so the artwork never stops on a hard horizontal line at the join
   between two sections. A printed ground has no visible border.
   ------------------------------------------------------------ */
const FADE_MASK = {
  left: "linear-gradient(to right, transparent 0%, black 58%)",
  right: "linear-gradient(to left, transparent 0%, black 58%)",
  top: "linear-gradient(to bottom, transparent 0%, black 58%)",
  bottom: "linear-gradient(to top, transparent 0%, black 58%)",
  edges: "radial-gradient(ellipse at center, black 38%, transparent 76%)",
  seam: "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
} as const;

/** The natural proportions of each drawing, so a box sized only by width
 *  comes out the right height and the artwork never letterboxes inside it. */
const ART_RATIO: Record<HeritageArtName, string> = {
  peacock: "420 / 520",
  arcade: "1440 / 460",
  tree: "420 / 620",
  spray: "360 / 360",
};

const HIDE_BELOW_CLASS = {
  sm: "hidden sm:block",
  md: "hidden md:block",
  lg: "hidden lg:block",
} as const;

/* Spelled out rather than interpolated. Tailwind scans source text for
   class names, so a template literal like `mix-blend-${blend}` produces a
   class that is never generated and silently does nothing. */
const BLEND_CLASS = {
  multiply: "mix-blend-multiply",
  screen: "mix-blend-screen",
  overlay: "mix-blend-overlay",
  "soft-light": "mix-blend-soft-light",
} as const;

/** A width in % of the band, optionally stepping up at md and lg. */
type Scale = number | { base: number; md?: number; lg?: number };

export default function HeritageBackground({
  art,
  image,
  imageRatio = "4 / 3",
  strength = "quiet",
  opacity,
  place = "right",
  scale = 40,
  fade,
  mask,
  blend,
  hideBelow,
  flip = false,
  antique = false,
  imagePosition,
  className,
}: {
  /** A drawing from the vocabulary. Ignored when `image` is set. */
  art?: HeritageArtName;
  /** A real artwork file — the path for the reference paintings. */
  image?: string;
  /** Aspect ratio for `image`, as a CSS aspect-ratio value. */
  imageRatio?: string;
  strength?: keyof typeof STRENGTH_CLASS;
  /**
   * Overrides `strength` with an exact value, for the rare band that needs
   * to land between two steps. Prefer the named strengths: five bands each
   * hand-tuned to 0.11, 0.13 and 0.16 is not a system.
   */
  opacity?: number;
  place?: Place;
  /**
   * How big, as a % of the band. Which dimension it sizes depends on
   * `place` — width for the side and corner placements, height for the
   * `top`/`bottom` bands, ignored by `fill`. See PLACE_AXIS.
   */
  scale?: Scale;
  fade?: keyof typeof FADE_MASK;
  /** Raw CSS mask-image. Wins over `fade`. */
  mask?: string;
  /**
   * A mix-blend-mode, e.g. "multiply".
   *
   * READ THIS FIRST. Blend modes break against GSAP-animated siblings: every
   * <Reveal> promotes its element to its own compositing layer, a blended
   * element cannot resolve against a composited one, and the browser leaves
   * an unblended rectangle exactly the size of the promoted layer — a hard
   * box behind every heading that animates in. The same bug is documented
   * on <PaperGrain>. Only use a blend in a band with no reveals over the
   * artwork; otherwise pick a lower strength, which is what you wanted.
   */
  blend?: keyof typeof BLEND_CLASS;
  hideBelow?: keyof typeof HIDE_BELOW_CLASS;
  /** Mirror horizontally — gives the opposite corner off one drawing. */
  flip?: boolean;
  /** Warm the image toward the house's antique light + neutralise stray
   *  blue/green. Only for the two client reference artworks. */
  antique?: boolean;
  /** object-position for `image`, e.g. "center 30%". */
  imagePosition?: string;
  className?: string;
}) {
  const Art = art ? HERITAGE_ART[art] : null;
  const axis = PLACE_AXIS[place];

  const maskImage = mask ?? (fade ? FADE_MASK[fade] : undefined);

  const size: Exclude<Scale, number> =
    typeof scale === "number" ? { base: scale } : scale;
  const steps = {
    base: `${size.base}%`,
    md: `${size.md ?? size.base}%`,
    lg: `${size.lg ?? size.md ?? size.base}%`,
  };

  /* The drawing's own proportions. Only the corner placements actually use
     it — the side and band placements pin one axis outright, and an
     explicit inset beats aspect-ratio — but setting it unconditionally is
     harmless and means a corner placement never has to be told twice. */
  const ratio = image ? imageRatio : art ? ART_RATIO[art] : undefined;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute overflow-hidden",
        PLACE_CLASS[place],
        // An exact opacity is applied inline; otherwise take the named step.
        opacity === undefined && STRENGTH_CLASS[strength],
        blend && BLEND_CLASS[blend],
        hideBelow && HIDE_BELOW_CLASS[hideBelow],
        // The variables are set inline; the breakpoints have to be real
        // classes, because Tailwind cannot generate a responsive rule from
        // a value that only exists at runtime.
        axis === "width" &&
          "w-[var(--art-size)] md:w-[var(--art-size-md)] lg:w-[var(--art-size-lg)]",
        axis === "height" &&
          "h-[var(--art-size)] md:h-[var(--art-size-md)] lg:h-[var(--art-size-lg)]",
        className,
      )}
      style={{
        ...(opacity === undefined ? null : { opacity }),
        ...(axis === "none"
          ? null
          : ({
              "--art-size": steps.base,
              "--art-size-md": steps.md,
              "--art-size-lg": steps.lg,
              aspectRatio: ratio,
            } as React.CSSProperties)),
        ...(maskImage ? { maskImage, WebkitMaskImage: maskImage } : null),
      }}
    >
      <div className={cn("relative h-full w-full", flip && "-scale-x-100")}>
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            loading="lazy"
            sizes={axis === "width" ? "60vw" : "100vw"}
            className={cn("object-cover", antique && "filter-antique")}
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
        ) : Art ? (
          <Art />
        ) : null}
      </div>
    </div>
  );
}
