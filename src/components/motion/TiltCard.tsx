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
 * Pointer-driven 3D tilt with a moving glare. Mouse only — on a coarse
 * pointer or under reduced motion it renders as a plain static box.
 * Adapted from React Bits' TiltedCard / GlareHover to the house tokens.
 */
export default function TiltCard({
  children,
  className,
  max = 8,
  glare = true,
  scale = 1.02,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rotX = gsap.quickTo(el, "rotationX", { duration: 0.4, ease: "power2.out" });
    const rotY = gsap.quickTo(el, "rotationY", { duration: 0.4, ease: "power2.out" });
    const scl = gsap.quickTo(el, "scale", { duration: 0.4, ease: "power2.out" });

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      rotX(-(py - 0.5) * 2 * max);
      rotY((px - 0.5) * 2 * max);
      scl(scale);
      if (glare && glareRef.current) {
        glareRef.current.style.setProperty("--gx", `${px * 100}%`);
        glareRef.current.style.setProperty("--gy", `${py * 100}%`);
        gsap.to(glareRef.current, { opacity: 1, duration: 0.3, ease: "power2.out", overwrite: "auto" });
      }
    };
    const onLeave = () => {
      rotX(0);
      rotY(0);
      scl(1);
      if (glareRef.current) gsap.to(glareRef.current, { opacity: 0, duration: 0.5, overwrite: "auto" });
    };

    let bound = false;
    const bind = () => {
      if (bound) return;
      bound = true;
      gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    };
    const unbind = () => {
      if (!bound) return;
      bound = false;
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
      if (glareRef.current) gsap.killTweensOf(glareRef.current);
      gsap.set(el, { clearProps: "transform,perspective" });
      if (glareRef.current) gsap.set(glareRef.current, { opacity: 0 });
    };

    const apply = () => {
      if (!prefersReducedMotion() && hasFinePointer()) bind();
      else unbind();
    };
    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      unbind();
    };
  }, [max, glare, scale]);

  return (
    <div
      ref={ref}
      className={cn("relative [transform-style:preserve-3d]", className)}
    >
      {children}
      {glare ? (
        <span
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-soft-light"
          style={{
            background:
              "radial-gradient(circle at var(--gx,50%) var(--gy,50%), color-mix(in srgb, var(--color-brand-gold-leaf) 50%, transparent), transparent 55%)",
          }}
        />
      ) : null}
    </div>
  );
}
