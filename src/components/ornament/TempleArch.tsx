"use client";

import { useEffect, useRef } from "react";
import { cuspedArch } from "./HeritageArt";
import {
  gsap,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";

/**
 * A multifoil (cusped) Mughal arch on two shafts, drawn in one gold ink at a
 * hairline weight — the frame the inner pages open inside, and the motif the
 * Court band is built on.
 *
 * Built on `cuspedArch` from HeritageArt.tsx (the same generator PalaceArcade
 * uses) so the site has ONE arch geometry, not two. Three nested outlines
 * give a flat vector arch the depth of a carved one.
 *
 * `draw`: on scroll-in, each stroke writes itself on via strokeDashoffset,
 * scrubbed between 85% and 35% of the viewport. Reduced motion: fully drawn,
 * no scrub.
 */
const W = 400;
const SPRING = 300;
const RISE = 250;

const NESTED = [
  { pad: 24, rise: RISE, sw: 1.6, op: 1 },
  { pad: 44, rise: RISE - 22, sw: 1, op: 0.6 },
  { pad: 64, rise: RISE - 44, sw: 0.7, op: 0.4 },
];

export default function TempleArch({
  className,
  draw = true,
  columns = true,
}: {
  className?: string;
  draw?: boolean;
  columns?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    registerGsap();

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("[data-draw]"));
    let context: gsap.Context | undefined;

    const apply = () => {
      context?.revert();
      context = undefined;
      if (!draw || prefersReducedMotion()) {
        paths.forEach((p) => {
          p.style.strokeDasharray = "";
          p.style.strokeDashoffset = "";
        });
        return;
      }
      context = gsap.context(() => {
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: svg,
              start: "top 85%",
              end: "top 35%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      }, svg);
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      context?.revert();
    };
  }, [draw, columns]);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} 560`}
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      {NESTED.map((a) => (
        <path
          key={a.pad}
          data-draw
          d={cuspedArch(a.pad, W - a.pad, SPRING, a.rise)}
          strokeWidth={a.sw}
          opacity={a.op}
        />
      ))}

      {columns ? (
        <>
          <path data-draw d={`M24 ${SPRING} L24 560`} strokeWidth="1.6" />
          <path data-draw d={`M${W - 24} ${SPRING} L${W - 24} 560`} strokeWidth="1.6" />
          <path
            data-draw
            d={`M12 ${SPRING} L40 ${SPRING} M14 ${SPRING + 13} L38 ${SPRING + 13}`}
            strokeWidth="0.9"
            opacity="0.7"
          />
          <path
            data-draw
            d={`M${W - 12} ${SPRING} L${W - 40} ${SPRING} M${W - 14} ${SPRING + 13} L${W - 38} ${SPRING + 13}`}
            strokeWidth="0.9"
            opacity="0.7"
          />
        </>
      ) : null}
    </svg>
  );
}
