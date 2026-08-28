"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  imageReveal,
  settleImageReveal,
  type ClipDirection,
} from "@/animations/imageReveal";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * Wraps an image frame in a one-time clip-path wipe reveal. The frame
 * (outer) clips; the inner element settles out of a slight overscale at the
 * same time — that pairing is the "subtle image movement" for this section.
 */
export default function ClipReveal({
  children,
  className,
  innerClassName,
  direction = "left",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  direction?: ClipDirection;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer) return;

    registerGsap();

    let cleanup: (() => void) | undefined;

    const apply = () => {
      cleanup?.();
      if (prefersReducedMotion()) {
        settleImageReveal(outer, inner);
        cleanup = undefined;
      } else {
        cleanup = imageReveal(outer, direction, inner);
      }
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, [direction]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className={innerClassName}>
        {children}
      </div>
    </div>
  );
}
