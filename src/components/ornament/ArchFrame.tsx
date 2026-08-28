import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * THE MEHRAB — the cusped ogee arch that frames every text panel in the
 * Vasundhara brochure.
 *
 * NOTHING ON THE SITE CURRENTLY USES IT. Our Honours was its one consumer
 * and that band is now a ruled list rather than four niches, because four
 * arch-framed placeholder plates read as a component grid pretending to be
 * award citations. This is kept because it is a genuine brand motif and the
 * inner pages are the natural place for it — but it is unused today, so do
 * not trust a claim that it "carries across the site" until it does again.
 *
 * The outline is a single absolutely-positioned overlay: an ogee crown of
 * fixed height on top, then a plain three-sided box beneath it that grows
 * with the content. Because the overlay is separate from the content flow,
 * the frame's colour never leaks into the text inside it.
 *
 * The crown stretches horizontally (`preserveAspectRatio="none"`) — which is
 * correct, not a compromise: a wide mehrab is a shallow one. `non-scaling-
 * stroke` keeps the hairline exactly 1px at every width.
 */
export default function ArchFrame({
  children,
  className,
  contentClassName,
  /** Crown height. Must be cleared by the content's own top padding. */
  crownClassName = "h-16 md:h-24",
  /** Text colour class the outline inherits from. */
  lineClassName = "text-accent",
}: {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  crownClassName?: string;
  lineClassName?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 flex flex-col",
          lineClassName,
        )}
      >
        <svg
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
          className={cn("block w-full shrink-0", crownClassName)}
        >
          <path
            d="M0 100 L0 62 C0 40 16 34 34 40 C58 48 88 34 100 2 C112 34 142 48 166 40 C184 34 200 40 200 62 L200 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="min-h-0 flex-1 border-x border-b border-current" />
      </div>

      <div className={cn("relative", contentClassName)}>{children}</div>
    </div>
  );
}
