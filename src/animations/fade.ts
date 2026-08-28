import { gsap, DURATION, EASE } from "./utils";

/** Settles an element into its resting state with no animation. */
export function settle(target: gsap.TweenTarget): void {
  gsap.set(target, { opacity: 1, y: 0, scale: 1, clearProps: "transform" });
}

/** A plain opacity fade-in. Used where vertical movement would be noise. */
export function fadeIn(
  target: gsap.TweenTarget,
  { delay = 0, duration = DURATION.slow } = {},
): gsap.core.Tween {
  return gsap.fromTo(
    target,
    { opacity: 0 },
    { opacity: 1, duration, delay, ease: EASE.entrance },
  );
}
