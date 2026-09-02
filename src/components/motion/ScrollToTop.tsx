"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToTop } from "@/animations/scroll";
import { gsap, prefersReducedMotion } from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * BACK TO TOP
 *
 * A small round control anchored bottom-right. It stays out of sight until
 * the reader has travelled past the first screen, then glides them back to
 * the hero on click.
 *
 * WHY z-30 — BELOW THE MENU. The mobile menu panel is an opaque full-height
 * sheet at z-40; sitting under it means this button never shows through an
 * open menu. The Header (z-50) and Lightbox (z-100) also stay above it,
 * which is what we want.
 *
 * MOTION IS GSAP THROUGHOUT — a reusable show/hide tween, a hover lift and
 * an elastic press bounce. Under prefers-reduced-motion every tween
 * collapses to an instant state change and the scroll itself jumps.
 *
 * SSR — the button renders on the server already hidden (`invisible
 * opacity-0`), so hydration matches; its first visible state is then
 * computed from the real scroll position inside an effect, never guessed.
 */
export default function ScrollToTop() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);

  // Park the button in its hidden "from" state so the first reveal has a
  // distance to travel, then track scroll depth to decide when to show it.
  useEffect(() => {
    const el = buttonRef.current;
    if (el) gsap.set(el, { autoAlpha: 0, y: 16, scale: 0.8 });

    const update = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Enter / exit driven off the visibility flag.
  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: visible ? 1 : 0, y: 0, scale: 1 });
      return;
    }

    const tween = gsap.to(el, {
      autoAlpha: visible ? 1 : 0,
      y: visible ? 0 : 16,
      scale: visible ? 1 : 0.8,
      duration: visible ? 0.35 : 0.25,
      ease: visible ? "power3.out" : "power2.in",
      overwrite: "auto",
    });
    return () => {
      tween.kill();
    };
  }, [visible]);

  function lift(to: number) {
    if (prefersReducedMotion() || !buttonRef.current) return;
    gsap.to(buttonRef.current, {
      scale: to,
      duration: 0.2,
      ease: "power2.out",
      overwrite: true,
    });
  }

  function handleClick() {
    if (!prefersReducedMotion() && buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { scale: 0.86 },
        { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.5)", overwrite: true },
      );
    }
    scrollToTop();
    // Drop focus so the next Tab starts from the top of the document.
    buttonRef.current?.blur();
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label="Back to top"
      onClick={handleClick}
      onMouseEnter={() => lift(1.08)}
      onMouseLeave={() => lift(1)}
      className={cn(
        "fixed right-6 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-30",
        "grid h-12 w-12 place-items-center rounded-full",
        "border border-[var(--color-border-inverse)] bg-surface-inverse text-accent-light",
        "invisible opacity-0 shadow-[0_12px_32px_-12px_rgba(43,32,25,0.55)] backdrop-blur-sm",
        "transition-colors duration-[var(--duration-fast)] hover:text-white",
        "focus-visible:ring-2 focus-visible:ring-[var(--color-accent-light)]",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]",
        "focus-visible:outline-none",
      )}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
