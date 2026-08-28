import Lenis from "lenis";
import { gsap, ScrollTrigger, registerGsap } from "./utils";

/**
 * Single shared Lenis instance. Held at module scope so that UI which needs to
 * suspend scrolling (the mobile menu) can drive the *same* scroller rather than
 * fighting it with `body { overflow: hidden }`.
 */
let instance: Lenis | null = null;

/** Starts smooth scrolling and syncs it to ScrollTrigger. Returns a teardown fn. */
export function createSmoothScroll(): () => void {
  registerGsap();

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  instance = lenis;

  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
    if (instance === lenis) instance = null;
  };
}

/**
 * Bridges native scroll events to ScrollTrigger.update(). Needed regardless
 * of whether Lenis is running: verified empirically that ScrollTrigger does
 * NOT reliably re-check its triggers on its own after a scroll position
 * change it didn't cause itself (a `window.scrollTo` jump, or the hash-scroll
 * Next.js performs after a client-side navigation) — with Lenis active that
 * jump doesn't reach it via the "scroll" event above; without Lenis, nothing
 * else relays it either. One passive listener, always on.
 */
export function bridgeNativeScroll(): () => void {
  registerGsap();
  const onNativeScroll = () => ScrollTrigger.update();
  window.addEventListener("scroll", onNativeScroll, { passive: true });
  return () => window.removeEventListener("scroll", onNativeScroll);
}

/** Re-evaluates every ScrollTrigger against the current scroll position. */
export function refreshScrollTriggers(): void {
  ScrollTrigger.refresh();
}

/**
 * Suspends or resumes page scrolling.
 *
 * When Lenis is running it owns the scroll position, so we stop the instance
 * itself. When it isn't (reduced motion, or before mount) we fall back to an
 * overflow lock. Using both at once is what causes stuck-scroll bugs.
 */
export function setScrollLocked(locked: boolean): void {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
    return;
  }

  if (typeof document !== "undefined") {
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }
}
