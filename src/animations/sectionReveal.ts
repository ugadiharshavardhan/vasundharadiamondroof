import { gsap, DURATION, EASE, REVEAL_DISTANCE } from "./utils";
import { settle } from "./fade";

export type SectionRevealOptions = {
  stagger?: number;
  distance?: number;
};

/**
 * Staggers a group of items in together under ONE ScrollTrigger, instead of
 * one per item. Use this for anything rendered from a `.map()` — a value
 * grid, a timeline, a set of process steps — where every item appears in the
 * same viewport at the same time and doesn't need its own independently
 * computed trigger point.
 *
 * This is the fix for "dozens of separate GSAP instances": a 4-item grid
 * built from four <Reveal>s is four ScrollTriggers; built from one
 * sectionReveal, it's one.
 */
export function sectionReveal(
  container: HTMLElement,
  items: HTMLElement[],
  { stagger = 0.08, distance = REVEAL_DISTANCE }: SectionRevealOptions = {},
): () => void {
  if (items.length === 0) return () => {};

  const context = gsap.context(() => {
    gsap.set(items, { opacity: 0, y: distance });
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: DURATION.slow,
      stagger,
      ease: EASE.entrance,
      scrollTrigger: {
        trigger: container,
        start: "top 88%",
        once: true,
        invalidateOnRefresh: true,
      },
    });
  }, container);

  return () => context.revert();
}

/** Reduced-motion path: show every item immediately, no stagger. */
export function settleSectionReveal(items: HTMLElement[]): void {
  if (items.length > 0) settle(items);
}
