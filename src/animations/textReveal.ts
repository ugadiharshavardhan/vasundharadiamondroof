import { gsap, DURATION, EASE } from "./utils";
import { settle } from "./fade";

export type TextRevealOptions = {
  delay?: number;
  stagger?: number;
  /** If given, the reveal is scroll-triggered instead of firing immediately. */
  trigger?: HTMLElement;
};

/**
 * Reveals pre-split word elements in a cascade — fade + a quarter-line rise,
 * word by word. Operates on already-split spans (see components/motion/
 * TextReveal.tsx) rather than doing any DOM splitting itself.
 */
export function textReveal(
  words: HTMLElement[],
  { delay = 0, stagger = 0.035, trigger }: TextRevealOptions = {},
): () => void {
  if (words.length === 0) return () => {};

  const context = gsap.context(() => {
    gsap.set(words, { opacity: 0, y: "0.4em" });
    gsap.to(words, {
      opacity: 1,
      y: 0,
      duration: DURATION.medium,
      delay,
      stagger,
      ease: EASE.entrance,
      ...(trigger
        ? {
            scrollTrigger: {
              trigger,
              start: "top 88%",
              once: true,
              invalidateOnRefresh: true,
            },
          }
        : {}),
    });
  });

  return () => context.revert();
}

/** Reduced-motion path: show every word immediately, no cascade. */
export function settleTextReveal(words: HTMLElement[]): void {
  if (words.length > 0) settle(words);
}
