import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Motion system — mirrors the --duration-* / --ease-* tokens in globals.css.
 * Components consume these instead of inventing per-component timings.
 */
export const DURATION = {
  fast: 0.2,
  medium: 0.4,
  slow: 0.9,
} as const;

export const EASE = {
  entrance: "power3.out",
  standard: "power2.inOut",
} as const;

/** Default vertical offset for entrance animations, in px. */
export const REVEAL_DISTANCE = 28;

let registered = false;

/** Registers GSAP plugins exactly once, on the client only. */
export function registerGsap(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  // Mobile browsers fire resize when the address bar shows/hides on scroll —
  // that's a height change, not a real layout change, and refreshing every
  // trigger in response is wasted work (and can cause visible jumps).
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

/** Current reduced-motion preference. Safe to call during SSR (returns false). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * True on devices whose primary input is a mouse/trackpad. Touchscreens
 * already have good native momentum scrolling — Lenis's wheel-smoothing is a
 * desktop benefit, not a mobile one, so it's gated on this rather than
 * screen size (a touch laptop and a mouse-equipped desktop should behave
 * like what they are, regardless of viewport width).
 */
export function hasFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

/**
 * Subscribes to reduced-motion changes so a user toggling the OS setting
 * takes effect without a page reload. Returns an unsubscribe function.
 */
export function onReducedMotionChange(handler: (reduced: boolean) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listener = (event: MediaQueryListEvent) => handler(event.matches);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export { gsap, ScrollTrigger };
