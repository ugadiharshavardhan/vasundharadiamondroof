"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { fadeUp, settleFadeUp } from "@/animations/fadeUp";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
  REVEAL_DISTANCE,
} from "@/animations/utils";

/**
 * Wraps content in a scroll-triggered entrance. Purely presentational —
 * all GSAP logic lives in @/animations/reveal.
 */
export default function Reveal({
  children,
  className,
  id,
  delay = 0,
  distance = REVEAL_DISTANCE,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    registerGsap();

    let cleanup: (() => void) | undefined;

    const apply = () => {
      cleanup?.();
      if (prefersReducedMotion()) {
        settleFadeUp(element);
        cleanup = undefined;
      } else {
        cleanup = fadeUp(element, { delay, distance });
      }
    };

    apply();
    // Re-evaluate if the user toggles reduced motion mid-session.
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, [delay, distance]);

  return (
    <div ref={ref} id={id} className={className}>
      {children}
    </div>
  );
}
