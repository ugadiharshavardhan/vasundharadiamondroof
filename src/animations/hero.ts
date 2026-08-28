import { gsap, DURATION, EASE } from "./utils";
import { scaleImage, settleScaleImage } from "./scaleImage";
import { settle } from "./fade";

export type HeroTargets = {
  /** The full-bleed backdrop that settles out of a subtle overscale. */
  backdrop: HTMLElement | null;
  /** Text elements that stagger in, in DOM order. */
  content: (HTMLElement | null)[];
};

/**
 * The one cinematic moment on the site: the hero backdrop relaxes from a
 * slight overscale while the copy staggers up beneath it. Runs on mount only.
 */
export function createHeroIntro({ backdrop, content }: HeroTargets): () => void {
  const targets = content.filter((el): el is HTMLElement => el !== null);
  const timeline = gsap.timeline({ defaults: { ease: EASE.entrance } });

  if (backdrop) scaleImage(backdrop, timeline, 0, { duration: 2.2 });

  if (targets.length > 0) {
    timeline.fromTo(
      targets,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: DURATION.slow, stagger: 0.14 },
      0.3,
    );
  }

  return () => {
    timeline.kill();
  };
}

/** Reduced-motion path: present the hero fully formed. */
export function settleHero({ backdrop, content }: HeroTargets): void {
  const all = [backdrop, ...content].filter((el): el is HTMLElement => el !== null);
  if (backdrop) settleScaleImage(backdrop);
  if (all.length > 0) settle(all);
}

/**
 * Scroll-linked parallax, desktop only. Gated with gsap.matchMedia so the
 * tween and its ScrollTrigger simply don't exist below the breakpoint,
 * rather than being created and left idle on mobile.
 *
 * The backdrop lags behind scroll as the hero leaves, tying its position to
 * scroll progress — transform-only, scrubbed, no rAF loop of its own.
 * `backdrop` must be sized taller than its container (see Hero.tsx) so this
 * travel never exposes an edge.
 *
 * A "Scroll" cue used to live here too: a small looping arrow pinned to the
 * bottom of the hero. It was removed with the markup that carried it. A
 * full-height hero on a page that obviously continues does not need to be
 * told to scroll, and the cue sat in the one part of the frame where the
 * composition wanted nothing at all.
 *
 * matchMedia's own revert() tears down everything created inside it, so a
 * single cleanup call is enough.
 */
export function createHeroScrollEffects(
  container: HTMLElement,
  backdrop: HTMLElement,
): () => void {
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    gsap.to(backdrop, {
      yPercent: 10,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });

  return () => mm.revert();
}
