"use client";

import { useEffect, useRef } from "react";
import {
  gsap,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * One continuous gold line down the timeline that fills as you scroll it.
 * Absolutely positioned by the parent <ol> (which must be `relative`).
 */
export default function TimelineSpine() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    registerGsap();
    let context: gsap.Context | undefined;

    const apply = () => {
      context?.revert();
      context = undefined;
      if (prefersReducedMotion()) {
        gsap.set(el, { scaleY: 1 });
        return;
      }
      context = gsap.context(() => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top 80%",
              end: "bottom 60%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }, el);
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);
    return () => {
      unsubscribe();
      context?.revert();
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="absolute top-2 bottom-8 left-[10px] w-px origin-top bg-[var(--color-brand-gold)] opacity-40 md:left-[10px]"
    />
  );
}
