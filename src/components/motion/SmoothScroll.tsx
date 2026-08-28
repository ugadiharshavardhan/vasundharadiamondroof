"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  createSmoothScroll,
  bridgeNativeScroll,
  refreshScrollTriggers,
} from "@/animations/scroll";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
  hasFinePointer,
} from "@/animations/utils";

/**
 * Starts Lenis smooth scrolling for the whole document.
 *
 * `children` are passed through untouched, so everything nested inside stays a
 * Server Component — this boundary adds no client JS to the page content.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    let teardown: (() => void) | undefined;

    // Lenis is a desktop-input enhancement, not a mobile requirement — see
    // hasFinePointer. Touchscreens keep native scroll, which is already
    // smooth, and the native-scroll fallback in animations/scroll.ts still
    // keeps ScrollTrigger in sync there.
    const apply = () => {
      teardown?.();
      teardown =
        prefersReducedMotion() || !hasFinePointer() ? undefined : createSmoothScroll();
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      teardown?.();
    };
  }, []);

  // Independent of Lenis — see bridgeNativeScroll for why this can't live
  // inside createSmoothScroll.
  useEffect(() => bridgeNativeScroll(), []);

  // A route change replaces the page content and may land on a hash anchor
  // via Next.js's own scroll handling — a jump that bypasses Lenis (see
  // animations/scroll.ts). Refreshing after the new page settles re-checks
  // every trigger against wherever the page actually ended up.
  useEffect(() => {
    registerGsap();
    const id = window.setTimeout(refreshScrollTriggers, 80);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <>{children}</>;
}
