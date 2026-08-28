import { gsap, DURATION, EASE } from "./utils";

const OVERSCALE = 1.08;

export type ScaleImageOptions = {
  duration?: number;
  delay?: number;
};

/**
 * An image settles from a slight overscale to its resting size. Shared by
 * the hero intro and imageReveal — transform-only, so it composites for free
 * and never triggers layout.
 *
 * Takes a GSAP timeline position label/offset so callers can run it alongside
 * another tween (e.g. imageReveal's clip-path wipe) without a second timeline.
 */
export function scaleImage(
  target: gsap.TweenTarget,
  timeline: gsap.core.Timeline,
  position: gsap.Position = 0,
  { duration = DURATION.slow * 1.3, delay = 0 }: ScaleImageOptions = {},
): void {
  gsap.set(target, { scale: OVERSCALE });
  timeline.to(target, { scale: 1, duration, delay, ease: EASE.entrance }, position);
}

/** Reduced-motion path: rest at scale 1, no overscale. */
export function settleScaleImage(target: gsap.TweenTarget): void {
  gsap.set(target, { scale: 1 });
}
