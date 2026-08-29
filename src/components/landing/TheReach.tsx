"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { ReachingHand } from "@/components/ornament/Hands";
import { createReachScroll, settleReach } from "@/animations/reach";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { reachAssets } from "@/data/assets";
import { SITE_TAGLINE } from "@/lib/site";

/**
 * 09 — THE REACH. The page's closing statement, and the only band on the
 * site whose subject is empty space.
 *
 * WHAT IT REPLACED, AND WHY. "Visit the House" closed the page with a
 * two-column block of address, opening hours, phone and email — a contact
 * card, at the exact moment the page should be making its last and largest
 * impression. All of that already exists twice over, on /contact and in the
 * footer directly beneath, so the page was ending on its third printing of
 * the same information. The showroom pathway survives as the one action
 * below; everything else moved out of the way.
 *
 * THE COMPOSITION IS THE CONTENT. Two hands reach in from the edges toward
 * the wordmark and never touch it. There is no card, no grid and no image
 * frame — the ground is the lightest one in the palette and most of the
 * band is nothing at all. That emptiness is doing the work: after eight
 * dense chapters it reads as a held breath, and it is what makes the
 * wordmark land.
 *
 * THE GROUND IS `ivory`, AND THE GALLERY ABOVE IS `cream`. Two adjacent
 * light bands only read as two bands if their values are a clear step
 * apart — see the alternation note in globals.css. Running the canvas
 * ivory here also means the page closes on the colour it is mostly made
 * of, which is the right note for a band whose subject is empty space.
 * The silhouettes are cut from oxblood, the ground the hero opened on.
 *
 * NO HERITAGE ARTWORK IN THIS BAND, and that is the point of it. After
 * eight chapters of pattern, arcade, tree and bird, the closing statement
 * is two hands, a wordmark and nothing else. Emptiness only reads as
 * deliberate if it is genuinely empty; a faded peacock behind this would
 * turn a held breath into one more decorated section.
 *
 * PHOTOGRAPHY REPLACES THE DRAWING WITH NO CODE CHANGE. Fill in
 * `reachAssets.left.src` / `.right.src` and the <Image> branch takes over.
 * Those files must be cut-outs with real transparency — see the note in
 * src/data/assets.ts about why a JPEG cannot work in this one band.
 */
export default function TheReach() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let cleanup: (() => void) | undefined;

    const apply = () => {
      cleanup?.();
      const targets = {
        left: leftRef.current,
        right: rightRef.current,
        mark: markRef.current,
      };
      if (prefersReducedMotion()) {
        settleReach(targets);
        cleanup = undefined;
      } else {
        registerGsap();
        cleanup = createReachScroll(section, targets);
      }
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reach"
      className="relative flex min-h-[92dvh] scroll-mt-24 items-center overflow-hidden bg-[var(--color-brand-ivory)] py-[var(--spacing-section)]"
    >
      {/* Deep oxblood, not charcoal: this is the ground the page opened on,
          so the closing silhouettes are cut from the same dark the hero
          used. On ivory it reads as a rich near-black with a wine cast. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-[var(--color-brand-oxblood)]"
      >
        {/* Each hand is wrapped in its own positioned box and the ANIMATION
            TRANSFORMS THE BOX, never the artwork inside it. Keeping the
            transform off the <svg>/<Image> means the drawing can be swapped
            for a photograph without the motion needing to know.

            THE BOXES ARE CENTRED WITH FLEX, NOT WITH `-translate-y-1/2`,
            and that is not a style preference. GSAP writes a complete
            `transform` into the inline style, which replaces the utility's
            transform outright — the hands would lose their vertical
            centring the instant the scrub touched them and hang from the
            middle of the section. Any element GSAP transforms has to be
            positioned by something other than a transform. */}
        <div
          ref={leftRef}
          className="absolute inset-y-0 left-0 flex w-[54%] items-center opacity-30 sm:w-[46%] md:w-[38%] md:opacity-100 lg:w-[34%]"
        >
          <HandFrame asset={reachAssets.left} />
        </div>

        {/* Mirrored, and then tipped a further 4 degrees. A pure mirror is
            perfectly symmetrical, which reads as a logo rather than as two
            people — the small disagreement is what makes it a gesture. */}
        <div
          ref={rightRef}
          className="absolute inset-y-0 right-0 flex w-[54%] items-center opacity-30 sm:w-[46%] md:w-[38%] md:opacity-100 lg:w-[34%]"
        >
          <div className="w-full -scale-x-100 rotate-[4deg]">
            <HandFrame asset={reachAssets.right} />
          </div>
        </div>
      </div>

      <div
        ref={markRef}
        className="relative mx-auto flex w-full max-w-[var(--container-content)] flex-col items-center gap-8 px-6 text-center md:px-10"
      >
        {/* The wordmark, letter-spaced wide and set at a size the hands can
            frame rather than one that fills the gap between them. */}
        <p className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-none tracking-[0.22em] text-[var(--color-brand-oxblood)] uppercase">
          Vasundhara
        </p>

        <p className="type-lead max-w-sm text-muted">{SITE_TAGLINE}</p>

        {/* The single action the removed band was really carrying. */}
        <Button href="/contact" variant="secondary" className="mt-2">
          Visit the House
        </Button>
      </div>
    </section>
  );
}

/**
 * One hand: the client's cut-out photograph if it exists, the drawing until
 * then. `sizes` is generous because this renders at roughly a third of the
 * viewport on desktop and half of it on a phone.
 */
function HandFrame({ asset }: { asset: (typeof reachAssets)["left"] }) {
  if (!asset.src) return <ReachingHand />;

  return (
    <Image
      src={asset.src}
      alt=""
      width={2000}
      height={2400}
      sizes="(min-width: 1024px) 34vw, (min-width: 768px) 38vw, 54vw"
      className="h-auto w-full object-contain"
    />
  );
}
