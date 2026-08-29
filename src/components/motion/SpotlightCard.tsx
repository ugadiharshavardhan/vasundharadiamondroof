"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  prefersReducedMotion,
  hasFinePointer,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * Glassmorphic surface with a cursor-following gold highlight. Mouse only;
 * degrades to a plain translucent panel. Adapted from React Bits'
 * SpotlightCard.
 */
export default function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
      el.style.setProperty("--s-opacity", "1");
    };
    const onLeave = () => el.style.setProperty("--s-opacity", "0");

    const apply = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.setProperty("--s-opacity", "0");
      if (!prefersReducedMotion() && hasFinePointer()) {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
      }
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden border border-border backdrop-blur-sm",
        "bg-[color-mix(in_srgb,var(--color-surface)_82%,transparent)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: "var(--s-opacity,0)",
          background:
            "radial-gradient(340px circle at var(--sx,50%) var(--sy,50%), color-mix(in srgb, var(--color-brand-gold) 20%, transparent), transparent 60%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
