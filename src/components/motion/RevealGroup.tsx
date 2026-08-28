"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { sectionReveal, settleSectionReveal } from "@/animations/sectionReveal";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * Staggers its direct children in together under ONE ScrollTrigger. Use this
 * for anything built from a `.map()` — a grid of values, a timeline, a set
 * of steps — instead of wrapping each item in its own <Reveal>, which would
 * create one ScrollTrigger per item for content that all appears at once.
 *
 * Each child must render as a single top-level DOM element (a <li>, a <div>)
 * — this reads `container.children` directly rather than walking React's
 * element tree, so it works regardless of Fragments or component wrapping.
 */
export default function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.08,
  distance,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  stagger?: number;
  distance?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    registerGsap();
    const items = Array.from(container.children) as HTMLElement[];

    let cleanup: (() => void) | undefined;

    const apply = () => {
      cleanup?.();
      if (prefersReducedMotion()) {
        settleSectionReveal(items);
        cleanup = undefined;
      } else {
        cleanup = sectionReveal(container, items, { stagger, distance });
      }
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, [stagger, distance]);

  if (as === "ul") {
    return (
      <ul ref={ref as RefObject<HTMLUListElement>} className={className}>
        {children}
      </ul>
    );
  }

  if (as === "ol") {
    return (
      <ol ref={ref as RefObject<HTMLOListElement>} className={className}>
        {children}
      </ol>
    );
  }

  return (
    <div ref={ref as RefObject<HTMLDivElement>} className={className}>
      {children}
    </div>
  );
}
