"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  gsap,
  prefersReducedMotion,
  hasFinePointer,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * Magnetic hover: the wrapped element eases toward the cursor while the
 * pointer is inside it, springs back on leave. Mouse only. Adapted from
 * React Bits' Magnet.
 */
export default function MagneticButton({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    const apply = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (!prefersReducedMotion() && hasFinePointer()) {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
      } else {
        gsap.set(el, { x: 0, y: 0 });
      }
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}
