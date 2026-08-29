import { gsap } from "./utils";

export type MarqueeControl = {
  setTimeScale: (v: number) => void;
  destroy: () => void;
};

/**
 * Infinite horizontal loop. `track` holds the content rendered twice; moving
 * it by -50% of its own width lands the second copy exactly where the first
 * was, so the loop is seamless. `ease: "none"`, `repeat: -1`.
 */
export function marquee(
  track: HTMLElement,
  { pxPerSecond = 60, direction = -1 as 1 | -1 } = {},
): MarqueeControl {
  const onePassPx = () => track.scrollWidth / 2;
  const tween = gsap.fromTo(
    track,
    { xPercent: direction === -1 ? 0 : -50 },
    {
      xPercent: direction === -1 ? -50 : 0,
      duration: onePassPx() / pxPerSecond,
      ease: "none",
      repeat: -1,
    },
  );

  const onResize = () => tween.duration(onePassPx() / pxPerSecond);
  window.addEventListener("resize", onResize);

  return {
    setTimeScale: (v: number) =>
      gsap.to(tween, { timeScale: v, duration: 0.3, overwrite: true }),
    destroy: () => {
      window.removeEventListener("resize", onResize);
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
    },
  };
}
