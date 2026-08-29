"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { marquee, type MarqueeControl } from "@/animations/marquee";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * Infinite auto-scrolling rail. Adapted from React Bits' ScrollVelocity —
 * pass the row of items once as children; the component renders the second
 * copy. Hover slows it; reduced motion makes it a normal scrollable row.
 */
export default function Marquee({
  children,
  className,
  pxPerSecond = 60,
  direction = -1,
}: {
  children: ReactNode;
  className?: string;
  pxPerSecond?: number;
  direction?: 1 | -1;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    registerGsap();

    let ctl: MarqueeControl | undefined;
    const apply = () => {
      ctl?.destroy();
      ctl = undefined;
      const isReduced = prefersReducedMotion();
      setReduced(isReduced);
      if (!isReduced) ctl = marquee(track, { pxPerSecond, direction });
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    const slow = () => ctl?.setTimeScale(0.15);
    const resume = () => ctl?.setTimeScale(1);
    track.addEventListener("pointerenter", slow);
    track.addEventListener("pointerleave", resume);

    return () => {
      unsubscribe();
      track.removeEventListener("pointerenter", slow);
      track.removeEventListener("pointerleave", resume);
      ctl?.destroy();
    };
  }, [pxPerSecond, direction]);

  return (
    <div
      className={cn(
        "relative w-full",
        reduced ? "overflow-x-auto" : "overflow-hidden",
        className,
      )}
    >
      <div ref={trackRef} className="flex w-max">
        <div className="flex shrink-0 gap-6 pr-6">{children}</div>
        {!reduced ? (
          <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}
