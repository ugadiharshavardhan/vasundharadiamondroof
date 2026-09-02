import { gsap, registerGsap, prefersReducedMotion } from "./utils";

/**
 * "THE STORY BEHIND THE CRAFT" — the settle-in on the far side of the hero
 * transition.
 *
 * The hero's exit opens a circle of warm light into this section; this makes
 * the arrival read as *emerging* from it: the section starts a touch
 * over-exposed, softly blurred and a hair oversized, and resolves to rest as
 * it scrolls in. Desktop only — mobile gets a plain opacity + rise so there's
 * no full-section `filter` to pay for. Reduced motion: nothing, it's just
 * there.
 *
 * One ScrollTrigger, scrubbed to the section's own entrance — independent of
 * the hero's pinned timeline, which has already ended by this point.
 */

export type StoryRevealTargets = {
  /** The whole section — carries the exposure / blur / scale settle. */
  section: HTMLElement;
  /** The content wrapper — a small independent rise + fade. */
  inner: HTMLElement;
};

export function buildStoryReveal(t: StoryRevealTargets): () => void {
  registerGsap();

  if (prefersReducedMotion()) {
    gsap.set([t.section, t.inner], { clearProps: "all" });
    return () => {};
  }

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: t.section,
        start: "top 82%",
        end: "top 40%",
        scrub: 0.6,
      },
    });
    tl.fromTo(
      t.section,
      { filter: "brightness(1.7) blur(6px)", scale: 1.03 },
      { filter: "brightness(1) blur(0px)", scale: 1, ease: "power2.out" },
      0,
    );
    tl.fromTo(
      t.inner,
      { autoAlpha: 0, y: 34 },
      { autoAlpha: 1, y: 0, ease: "power2.out" },
      0.12,
    );
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  });

  mm.add("(max-width: 767px)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: t.section,
        start: "top 88%",
        end: "top 58%",
        scrub: 0.5,
      },
    });
    tl.fromTo(
      t.inner,
      { autoAlpha: 0, y: 22 },
      { autoAlpha: 1, y: 0, ease: "power2.out" },
      0,
    );
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  });

  return () => mm.revert();
}
