import { gsap } from "./utils";

export type ParallaxOptions = {
  /** Total travel in px across the element's full scroll pass. Default 80. */
  distance?: number;
  /** Axis of travel. Default "y". */
  axis?: "x" | "y";
  /** Constant overscale applied for the whole pass, to hide edges revealed
   *  by the translate. Default 1 (none). */
  scale?: number;
};

/**
 * Ties a transform to scroll position: the element sits at -distance/2 when it
 * enters the viewport and +distance/2 when it leaves, interpolated linearly
 * (`scrub`). Transform-only, so it composites and never touches layout.
 * Returns a cleanup that reverts the tween and its ScrollTrigger.
 */
export function parallax(
  element: HTMLElement,
  { distance = 80, axis = "y", scale = 1 }: ParallaxOptions = {},
): () => void {
  const context = gsap.context(() => {
    const key = axis === "y" ? "y" : "x";
    gsap.fromTo(
      element,
      { [key]: -distance / 2, ...(scale !== 1 ? { scale } : {}) },
      {
        [key]: distance / 2,
        ...(scale !== 1 ? { scale } : {}),
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  }, element);

  return () => context.revert();
}

/** Reduced-motion path: rest at origin, no transform. */
export function settleParallax(element: HTMLElement): void {
  gsap.set(element, { x: 0, y: 0, scale: 1, clearProps: "transform" });
}
