import { gsap } from "./utils";

/**
 * "THE LEGACY UNVEILED" — the hero entrance.
 *
 * A single GSAP timeline that plays once on mount. It reads like a room being
 * lit: the chamber is dark, the emblem catches light, the panels part, the
 * words arrive line by line, the architecture draws itself around them, and
 * finally the scroll cue settles in.
 *
 * WHAT THIS ANIMATES, AND WHY ONLY THIS. Every tween below moves `opacity`,
 * a `transform` (x/y/xPercent/yPercent/scale) or `strokeDashoffset` — all
 * compositor-friendly, none of them triggering layout. The wine ground, the
 * vignette gradient and the panel edges are static CSS; the timeline only
 * changes their opacity/transform, never the paint itself.
 *
 * The component owns the refs and the reduced-motion decision (see
 * LegacyUnveiledHero.tsx). This module is framework-free.
 */

export type LegacyHeroTargets = {
  /** Full-bleed near-black layer that lifts as the room is "lit". */
  overlay: HTMLElement | null;
  /** Radial darkening at the frame edges. */
  vignette: HTMLElement | null;
  /** Lotus mark + wordmark in the top bar. */
  emblem: HTMLElement | null;
  /** Nav links / mobile menu button. */
  navItems: HTMLElement[];
  /** Kicker line above the headline. */
  eyebrow: HTMLElement | null;
  /** The two architectural panels that part like doors. */
  panelLeft: HTMLElement | null;
  panelRight: HTMLElement | null;
  /** Inner span of each headline line, clipped by an overflow-hidden parent. */
  headlineLines: HTMLElement[];
  /** Each line of the supporting sentence. */
  supportLines: HTMLElement[];
  /** The call to action. */
  cta: HTMLElement | null;
  /** SVG paths/rects of the frame, each with pathLength=1 + dasharray=1. */
  drawn: HTMLElement[];
};

const DUR = {
  emblem: 0.9,
  curtain: 1.5,
  line: 0.95,
  draw: 1.7,
} as const;

/** Filters a list down to the elements that actually exist. */
const present = <T,>(list: (T | null | undefined)[]): T[] =>
  list.filter((el): el is T => el != null);

/**
 * Builds and plays the entrance. Returns the timeline so the caller can snap
 * it to the end (`.progress(1)`) the moment the scroll sequence engages, or
 * `.kill()` it; a `gsap.context` around this also reverts every inline style
 * the timeline set.
 */
export function createLegacyHeroIntro(t: LegacyHeroTargets): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // Explicit start state
  if (t.emblem) gsap.set(t.emblem, { opacity: 0, y: 8 });
  if (t.navItems.length) gsap.set(t.navItems, { opacity: 0, y: 6 });
  if (t.eyebrow) gsap.set(t.eyebrow, { opacity: 0, y: 10 });
  if (t.headlineLines.length) gsap.set(t.headlineLines, { yPercent: 110 });
  if (t.supportLines.length) gsap.set(t.supportLines, { opacity: 0, y: 12 });
  if (t.cta) gsap.set(t.cta, { opacity: 0, y: 10 });

  const promoted = present<HTMLElement>([...t.headlineLines]);
  if (promoted.length) gsap.set(promoted, { willChange: "transform" });

  // Immediate, elegant reveal
  if (t.emblem)
    tl.to(t.emblem, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.05);

  if (t.navItems.length)
    tl.to(
      t.navItems,
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" },
      0.1,
    );

  if (t.eyebrow)
    tl.to(t.eyebrow, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.1);

  if (t.headlineLines.length)
    tl.to(
      t.headlineLines,
      { yPercent: 0, duration: 0.75, ease: "power3.out", stagger: 0.1 },
      0.15,
    );

  if (t.supportLines.length)
    tl.to(
      t.supportLines,
      { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", stagger: 0.08 },
      0.3,
    );

  if (t.cta)
    tl.to(t.cta, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.4);

  tl.eventCallback("onComplete", () => {
    if (promoted.length) gsap.set(promoted, { willChange: "auto" });
  });

  return tl;
}

/** Reduced-motion path: present everything immediately with no motion. */
export function settleLegacyHero(t: LegacyHeroTargets): void {
  const shown = present<HTMLElement>([
    t.emblem,
    t.eyebrow,
    t.cta,
    ...t.navItems,
    ...t.supportLines,
  ]);
  if (shown.length)
    gsap.set(shown, { opacity: 1, x: 0, y: 0, scale: 1, clearProps: "transform,opacity" });

  if (t.headlineLines.length)
    gsap.set(t.headlineLines, { yPercent: 0, clearProps: "transform" });
}
