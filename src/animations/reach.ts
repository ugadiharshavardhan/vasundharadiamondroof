import { gsap, EASE } from "./utils";
import { settle } from "./fade";

export type ReachTargets = {
  left: HTMLElement | null;
  right: HTMLElement | null;
  mark: HTMLElement | null;
};

/**
 * THE REACH — the closing band's scroll-linked motion.
 *
 * Two hands converge on the wordmark as the section comes up the viewport,
 * hold at their closest as it crosses the middle, then draw apart and leave
 * as it exits into the footer. The whole thing is scrubbed: nothing plays on
 * a timer, so the hands are wherever the reader's scroll position puts them
 * and scrolling back up reverses it exactly.
 *
 * TWO PHASES, ONE TIMELINE. The band is worth roughly two viewport heights
 * of scroll, and the timeline is mapped across all of it:
 *
 *   0.00 → 0.55   converge. Hands come in from beyond the frame edges; the
 *                 wordmark fades up between them.
 *   0.55 → 1.00   part. Hands withdraw further than they started and fade,
 *                 handing the page to the footer.
 *
 * The near-touch at 0.55 rather than 0.5 is deliberate: it puts the closest
 * moment just past the section's midpoint, so it lands while the band is
 * still centred in the viewport rather than while it is already leaving.
 *
 * NO PIN. Pinning would hold the band still and play the motion in place,
 * which is the more obvious way to build this, and it fights Lenis: a pinned
 * section rewrites scroll height, and every ScrollTrigger below it has to be
 * refreshed on resize or its start position drifts. Scrubbed transforms give
 * the same read — the hands move as you scroll — with none of that, and they
 * degrade to a static composition if the animation never initialises.
 *
 * TRANSFORMS ONLY (xPercent, rotation, opacity). Nothing here touches
 * layout, so the scrub cannot trigger reflow on a scroll frame.
 */
export function createReachScroll(
  container: HTMLElement,
  { left, right, mark }: ReachTargets,
): () => void {
  const mm = gsap.matchMedia();

  // Desktop only. The composition collapses to a single narrow column below
  // `md`, where two hands travelling sideways would cross the wordmark
  // instead of framing it — see <TheReach> for the mobile fallback.
  mm.add("(min-width: 768px)", () => {
    const timeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });

    if (left) {
      timeline
        .fromTo(
          left,
          { xPercent: -46, rotate: -7, opacity: 0.55 },
          { xPercent: 0, rotate: 0, opacity: 1, duration: 0.55 },
          0,
        )
        .to(left, { xPercent: -62, rotate: -10, opacity: 0.35, duration: 0.45 }, 0.55);
    }

    if (right) {
      timeline
        .fromTo(
          right,
          { xPercent: 46, rotate: 7, opacity: 0.55 },
          { xPercent: 0, rotate: 0, opacity: 1, duration: 0.55 },
          0,
        )
        .to(right, { xPercent: 62, rotate: 10, opacity: 0.35, duration: 0.45 }, 0.55);
    }

    if (mark) {
      // The wordmark is the still point: it only breathes. Moving it as well
      // would leave nothing for the hands to be reaching towards.
      timeline
        .fromTo(
          mark,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.45, ease: EASE.entrance },
          0.1,
        )
        .to(mark, { opacity: 0.25, duration: 0.4 }, 0.6);
    }
  });

  return () => mm.revert();
}

/**
 * Reduced-motion path: the composition as it looks at the moment the hands
 * are closest, with no travel at all. This is the frame the section was
 * designed around, so nothing is lost by presenting it directly.
 */
export function settleReach({ left, right, mark }: ReachTargets): void {
  const targets = [left, right, mark].filter((el): el is HTMLElement => el !== null);
  if (targets.length === 0) return;
  // settle() already clears every transform and sets opacity to 1, which is
  // exactly the closest-approach frame — nothing to zero out by hand.
  settle(targets);
}
