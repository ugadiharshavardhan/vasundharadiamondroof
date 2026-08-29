"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  parallax,
  settleParallax,
  type ParallaxOptions,
} from "@/animations/parallax";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * Depth layer: translates its subtree against scroll. Give a background
 * image `scale={1.15}` so the translate never reveals an edge. Purely
 * presentational — GSAP logic lives in @/animations/parallax.
 */
export default function Parallax({
  children,
  className,
  distance = 80,
  axis = "y",
  scale = 1,
}: { children: ReactNode; className?: string } & ParallaxOptions) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    registerGsap();
    let cleanup: (() => void) | undefined;

    const apply = () => {
      cleanup?.();
      if (prefersReducedMotion()) {
        settleParallax(element);
        cleanup = undefined;
      } else {
        cleanup = parallax(element, { distance, axis, scale });
      }
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, [distance, axis, scale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
