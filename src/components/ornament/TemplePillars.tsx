"use client";

import { useEffect, useRef } from "react";
import {
  gsap,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

interface TemplePillarsProps {
  className?: string;
  opacity?: number;
  /** Draw the shafts on as the band scrolls in. Default false — the three
   *  existing usages (Craftsmanship, HouseOfVasundhara, RoyalArchive) stay
   *  static and pay no ScrollTrigger cost. */
  draw?: boolean;
}

/** One pillar, springing line to plinth, in a 100×800 box. Mirrored for the
 *  right side by `-scale-x-100` on its wrapper. */
function Shaft() {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      {/* Capital — a cusped echo of the arch */}
      <path data-draw d="M12 14 H88 M20 14 C20 36 80 36 80 14 M30 44 H70 M38 44 C38 60 62 60 62 44" strokeWidth="1.4" />
      <circle data-draw cx="50" cy="88" r="14" strokeWidth="1.2" />
      <path data-draw d="M30 108 H70" strokeWidth="1" opacity="0.7" />
      {/* Fluted shaft — four hairlines */}
      <line data-draw x1="30" y1="116" x2="30" y2="672" strokeWidth="0.9" />
      <line data-draw x1="43" y1="116" x2="43" y2="672" strokeWidth="0.9" />
      <line data-draw x1="57" y1="116" x2="57" y2="672" strokeWidth="0.9" />
      <line data-draw x1="70" y1="116" x2="70" y2="672" strokeWidth="0.9" />
      {/* Shaft rings */}
      <path data-draw d="M26 320 H74 M26 520 H74" strokeWidth="1.1" />
      {/* Base and plinth */}
      <path data-draw d="M28 672 H72 M18 704 H82 M10 740 H90 M10 740 V800 M90 740 V800 M10 800 H90" strokeWidth="1.3" />
    </g>
  );
}

export default function TemplePillars({
  className,
  opacity = 0.18,
  draw = false,
}: TemplePillarsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !draw) return;
    registerGsap();

    const paths = Array.from(
      root.querySelectorAll<SVGGeometryElement>("[data-draw]"),
    );
    let context: gsap.Context | undefined;

    const apply = () => {
      context?.revert();
      context = undefined;
      if (prefersReducedMotion()) return;
      context = gsap.context(() => {
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 90%",
              end: "top 40%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      }, root);
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);
    return () => {
      unsubscribe();
      context?.revert();
    };
  }, [draw]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 flex justify-between overflow-hidden text-[var(--color-brand-gold)]",
        className,
      )}
      style={{ opacity }}
    >
      <svg viewBox="0 0 100 800" preserveAspectRatio="none" className="h-full w-12 md:w-20 lg:w-28">
        <Shaft />
      </svg>
      <svg viewBox="0 0 100 800" preserveAspectRatio="none" className="h-full w-12 -scale-x-100 md:w-20 lg:w-28">
        <Shaft />
      </svg>
    </div>
  );
}
