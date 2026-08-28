import { gsap, DURATION, EASE } from "./utils";

/**
 * Staggered reveal for a full-screen nav panel's items. The panel's own
 * open/close is a plain CSS opacity transition (see Header.tsx) — this only
 * choreographs the items inside it, once the panel starts showing.
 */
export function revealMenuItems(items: HTMLElement[]): gsap.core.Tween | null {
  if (items.length === 0) return null;
  return gsap.fromTo(
    items,
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: DURATION.medium,
      stagger: 0.05,
      delay: 0.08,
      ease: EASE.entrance,
      overwrite: true,
    },
  );
}

/** Reduced-motion / close path: no stagger, just present or hide instantly. */
export function settleMenuItems(items: HTMLElement[], visible: boolean): void {
  if (items.length === 0) return;
  gsap.set(items, { opacity: visible ? 1 : 0, y: visible ? 0 : 16 });
}
