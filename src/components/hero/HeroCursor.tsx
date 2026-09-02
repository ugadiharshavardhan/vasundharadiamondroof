"use client";

/**
 * The hero's custom cursor — a single minimal ring in antique gold, following
 * the pointer with a soft lag and swelling a little over anything marked
 * `[data-cursor="expand"]` (the CTA, the nav links, the menu button).
 *
 * Restraint by design: one element, one gsap.quickTo per axis (which rides
 * the shared ticker — no extra loop), CSS transitions for the size/colour
 * change. It shows only over the hero, only on a fine pointer, and never
 * under reduced motion — the OS cursor takes back over past the hero.
 */

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/utils";

export default function HeroCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dotRef.current;
    if (!el) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;

    document.documentElement.classList.add("lu-cursor-on");
    gsap.set(el, { xPercent: -50, yPercent: -50 });

    const dur = reduced ? 0 : 0.42;
    const xTo = gsap.quickTo(el, "x", { duration: dur, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: dur, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const t = e.target as Element | null;
      el.classList.toggle("is-visible", !!t?.closest?.(".lu-handoff"));
      el.classList.toggle("is-expanded", !!t?.closest?.("[data-cursor='expand']"));
    };
    const onLeave = () => el.classList.remove("is-visible");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("lu-cursor-on");
      gsap.killTweensOf(el);
    };
  }, []);

  return <div ref={dotRef} className="lu-cursor" aria-hidden="true" />;
}
