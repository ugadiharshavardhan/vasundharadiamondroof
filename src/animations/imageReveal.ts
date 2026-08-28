import { gsap, DURATION, EASE } from "./utils";
import { scaleImage, settleScaleImage } from "./scaleImage";

export type ClipDirection = "left" | "bottom";

const HIDDEN_CLIP: Record<ClipDirection, string> = {
  left: "inset(0 100% 0 0)",
  bottom: "inset(0 0 100% 0)",
};

const OPEN_CLIP = "inset(0 0 0 0)";

/**
 * Editorial image reveal: the frame wipes open from one edge, once, on
 * scroll-in, while the image inside settles out of a slight overscale (via
 * scaleImage) — clip-path is composited, so this stays smooth without
 * touching layout.
 */
export function imageReveal(
  element: HTMLElement,
  direction: ClipDirection = "left",
  inner?: HTMLElement | null,
): () => void {
  const context = gsap.context(() => {
    gsap.set(element, { clipPath: HIDDEN_CLIP[direction] });

    const timeline = gsap.timeline({
      defaults: { duration: DURATION.slow * 1.3, ease: EASE.entrance },
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        once: true,
        invalidateOnRefresh: true,
      },
    });

    timeline.to(element, { clipPath: OPEN_CLIP }, 0);
    if (inner) scaleImage(inner, timeline, 0);
  }, element);

  return () => context.revert();
}

/** Reduced-motion path: show the frame fully open, no wipe or scale. */
export function settleImageReveal(
  element: HTMLElement,
  inner?: HTMLElement | null,
): void {
  gsap.set(element, { clipPath: OPEN_CLIP });
  if (inner) settleScaleImage(inner);
}
