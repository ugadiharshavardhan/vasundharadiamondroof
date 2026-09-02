"use client";

import {
  useLayoutEffect,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import {
  ScrollTrigger,
  registerGsap,
  prefersReducedMotion,
} from "@/animations/utils";
import "./ScrollStack.css";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface ScrollStackItemProps {
  children: ReactNode;
  itemClassName?: string;
  className?: string;
}

export const ScrollStackItem = ({
  children,
  itemClassName = "",
  className = "",
}: ScrollStackItemProps) => (
  <div className="scroll-stack-card-wrapper">
    <div className={`scroll-stack-card ${itemClassName} ${className}`.trim()}>
      {children}
    </div>
  </div>
);

export interface ScrollStackProps {
  children: ReactNode;
  className?: string;
  /** Vertical gap between cards, in px — becomes the scroll travel between
   *  one card locking and the next. */
  itemDistance?: number;
  /** How much larger each successive card is than the one beneath it. */
  itemScale?: number;
  /** Visible "peek" of each locked card below the one on top of it, in px. */
  itemStackDistance?: number;
  /** Where the stack locks, as a % of viewport height from the top. */
  stackPosition?: string;
  /** Where a card finishes scaling down, as a % of viewport height. */
  scaleEndPosition?: string;
  /** Scale of the bottom-most card once the stack is complete. */
  baseScale?: number;
  onStackComplete?: () => void;
}

/**
 * Pinned "stacking cards" scroll effect.
 *
 * WHY THIS IS GSAP AND NOT A HAND-ROLLED SCROLL LOOP. The previous version
 * measured each card every frame with getBoundingClientRect(), which reports
 * the position *including the transform it had just written to that card* —
 * so the pin formula `translateY = scrollTop - cardTop + C` fed its own
 * output back in and oscillated (tYₙ = K − tYₙ₋₁ never converges). The cards
 * jittered instead of locking.
 *
 * The fix: measure layout positions ONCE (with transforms cleared), cache
 * them, and recompute transforms from the cached offsets + the live scroll
 * position — never from the DOM mid-animation. A single ScrollTrigger rides
 * the site's shared Lenis (see animations/scroll.ts); this component adds no
 * scroll listener, no second Lenis and no rAF loop of its own.
 *
 * Transform-only writes (translate3d + scale), so it composites and never
 * triggers layout on a scroll frame.
 */
const ScrollStack = ({
  children,
  className = "",
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  onStackComplete,
}: ScrollStackProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>(".scroll-stack-card"),
    );
    const endEl = root.querySelector<HTMLElement>(".scroll-stack-end");
    if (cards.length === 0 || !endEl) return;

    cards.forEach((card, i) => {
      if (i < cards.length - 1) card.style.marginBottom = `${itemDistance}px`;
      card.style.transformOrigin = "top center";
      card.style.willChange = "transform";
      card.style.backfaceVisibility = "hidden";
    });

    // Reduced motion: leave the cards in natural flow, fully sized. No pin,
    // no scrub — the four chapters just read as four stacked panels.
    if (prefersReducedMotion()) {
      return () => {
        cards.forEach((card) => {
          card.style.marginBottom = "";
          card.style.transformOrigin = "";
          card.style.willChange = "";
          card.style.backfaceVisibility = "";
        });
      };
    }

    registerGsap();

    const pct = (value: string) => (parseFloat(value) / 100) * window.innerHeight;

    // Layout-true document offsets, measured with every transform removed so
    // the reading can't be polluted by this effect's own output.
    let tops: number[] = [];
    let endTop = 0;
    const measure = () => {
      const prev = cards.map((c) => c.style.transform);
      cards.forEach((c) => (c.style.transform = "none"));
      // Force one reflow so the cleared transforms are reflected.
      void root.offsetHeight;
      const scrollY = window.scrollY;
      tops = cards.map((c) => c.getBoundingClientRect().top + scrollY);
      endTop = endEl.getBoundingClientRect().top + scrollY;
      cards.forEach((c, i) => (c.style.transform = prev[i]));
    };

    const lastTransforms = new Map<number, { y: number; scale: number }>();
    let completed = false;

    const apply = (scrollTop: number) => {
      if (tops.length === 0) return;
      const stackPx = pct(stackPosition);
      const scaleEndPx = pct(scaleEndPosition);
      const pinEnd = endTop - window.innerHeight / 2;

      cards.forEach((card, i) => {
        const cardTop = tops[i];
        const lockAt = cardTop - stackPx - itemStackDistance * i;
        const scaleDone = cardTop - scaleEndPx;

        const scaleProgress =
          scaleDone === lockAt
            ? scrollTop >= lockAt
              ? 1
              : 0
            : Math.min(
                Math.max((scrollTop - lockAt) / (scaleDone - lockAt), 0),
                1,
              );
        const targetScale = baseScale + i * itemScale;
        const scale = 1 - scaleProgress * (1 - targetScale);

        let y = 0;
        if (scrollTop >= lockAt) {
          const anchor = Math.min(scrollTop, pinEnd);
          y = anchor - cardTop + stackPx + itemStackDistance * i;
        }

        const rounded = {
          y: Math.round(y * 100) / 100,
          scale: Math.round(scale * 1000) / 1000,
        };
        const prev = lastTransforms.get(i);
        if (
          !prev ||
          Math.abs(prev.y - rounded.y) > 0.5 ||
          Math.abs(prev.scale - rounded.scale) > 0.002
        ) {
          card.style.transform = `translate3d(0, ${rounded.y}px, 0) scale(${rounded.scale})`;
          lastTransforms.set(i, rounded);
        }
      });

      const lastLockAt =
        tops[cards.length - 1] -
        pct(stackPosition) -
        itemStackDistance * (cards.length - 1);
      const isComplete = scrollTop >= lastLockAt && scrollTop <= pinEnd;
      if (isComplete && !completed) {
        completed = true;
        onStackComplete?.();
      } else if (!isComplete && completed) {
        completed = false;
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      onRefreshInit: measure,
      onRefresh: (self) => apply(self.scroll()),
      onUpdate: (self) => apply(self.scroll()),
    });

    // Position the cards for wherever the page already is on mount; the
    // ScrollTrigger schedules its own refresh (re-running measure + apply)
    // once layout settles.
    measure();
    apply(window.scrollY);

    return () => {
      trigger.kill();
      cards.forEach((card) => {
        card.style.transform = "";
        card.style.marginBottom = "";
        card.style.transformOrigin = "";
        card.style.willChange = "";
        card.style.backfaceVisibility = "";
      });
    };
  }, [
    itemDistance,
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    onStackComplete,
  ]);

  return (
    <div className={`scroll-stack-scroller ${className}`.trim()} ref={rootRef}>
      <div className="scroll-stack-inner">
        {children}
        {/* Spacer so the last card can release its lock cleanly. */}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
};

export default ScrollStack;
