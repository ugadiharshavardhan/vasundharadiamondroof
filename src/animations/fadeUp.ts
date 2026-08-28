import { gsap, DURATION, EASE, REVEAL_DISTANCE } from "./utils";
import { settle } from "./fade";

export type FadeUpOptions = {
  delay?: number;
  distance?: number;
};

/**
 * Scroll-triggered entrance for a single element: fade + short rise, fired
 * once when it enters the viewport. Animates opacity/transform only — never
 * layout. For a group of items that should stagger together as one unit
 * (a grid, a list), use sectionReveal instead — one ScrollTrigger, not one
 * per item.
 *
 * Returns a cleanup function that reverts every tween and ScrollTrigger it made.
 */
export function fadeUp(
  element: HTMLElement,
  { delay = 0, distance = REVEAL_DISTANCE }: FadeUpOptions = {},
): () => void {
  const context = gsap.context(() => {
    gsap.set(element, { opacity: 0, y: distance });
    gsap.to(element, {
      opacity: 1,
      y: 0,
      duration: DURATION.slow,
      delay,
      ease: EASE.entrance,
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true,
        invalidateOnRefresh: true,
      },
    });
  }, element);

  return () => context.revert();
}

/** Reduced-motion path: show the element immediately, no tweening. */
export function settleFadeUp(element: HTMLElement): void {
  settle(element);
}
