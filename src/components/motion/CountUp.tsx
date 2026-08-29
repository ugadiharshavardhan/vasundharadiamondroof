"use client";

import { useEffect, useRef } from "react";
import {
  gsap,
  ScrollTrigger,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * A number that ramps to its value the first time it scrolls into view.
 * Adapted from React Bits' CountUp. Integer output.
 */
export default function CountUp({
  to,
  from = 0,
  duration = 2,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    registerGsap();

    const write = (v: number) => {
      el.textContent = `${prefix}${Math.round(v)}${suffix}`;
    };

    let tween: gsap.core.Tween | undefined;
    let trigger: ScrollTrigger | undefined;

    const apply = () => {
      tween?.kill();
      trigger?.kill();
      if (prefersReducedMotion()) {
        write(to);
        return;
      }
      write(from);
      const obj = { v: from };
      tween = gsap.to(obj, {
        v: to,
        duration,
        ease: "power2.out",
        paused: true,
        onUpdate: () => write(obj.v),
      });
      trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => tween?.play(),
      });
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      tween?.kill();
      trigger?.kill();
    };
  }, [to, from, duration, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {from}
      {suffix}
    </span>
  );
}
