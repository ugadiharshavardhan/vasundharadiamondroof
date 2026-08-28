import { cn } from "@/lib/utils";

/** Eight-petal lotus rosette. The site's punctuation mark. */
export function Rosette({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      vectorEffect="non-scaling-stroke"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cx="20"
          cy="12"
          rx="3.6"
          ry="8"
          transform={`rotate(${i * 45} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="2.4" />
    </svg>
  );
}

/**
 * Section transition: a hairline rule interrupted by a rosette. Used between
 * chapters of the story, never inside one.
 */
export default function Ornament({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-5 text-accent", className)}
    >
      <span className="h-px flex-1 bg-current opacity-30" />
      <Rosette className={size === "sm" ? "h-5 w-5" : "h-7 w-7"} />
      <span className="h-px flex-1 bg-current opacity-30" />
    </div>
  );
}
