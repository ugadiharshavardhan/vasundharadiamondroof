import { gsap } from "./utils";

/**
 * Scroll-scrubbed word cascade: words start faint and low, and each lifts to
 * full as the container scrolls from 80% to 55% of the viewport. Linked to
 * scroll position (`scrub`), unlike textReveal which fires once.
 */
export function scrollText(container: HTMLElement, words: HTMLElement[]): () => void {
  if (words.length === 0) return () => {};

  const context = gsap.context(() => {
    gsap.set(words, { opacity: 0.18, y: "0.16em" });
    gsap.to(words, {
      opacity: 1,
      y: 0,
      ease: "none",
      stagger: 0.4,
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        end: "bottom 55%",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  }, container);

  return () => context.revert();
}

/** Reduced-motion path: every word at rest. */
export function settleScrollText(words: HTMLElement[]): void {
  if (words.length > 0) gsap.set(words, { opacity: 1, y: 0 });
}
