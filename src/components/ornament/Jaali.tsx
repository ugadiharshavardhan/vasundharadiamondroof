import { cn } from "@/lib/utils";

/**
 * Jaali lattice — the faintest layer in the system. Only ever a backdrop,
 * never a subject, and never behind a photograph that has to do the work
 * itself (the hero uses it at the edges only).
 *
 * `id` must be unique per instance: SVG pattern ids are document-global, and
 * this renders on the server where `useId` is unavailable.
 */
export default function Jaali({
  id,
  className,
  scale = 56,
}: {
  id: string;
  className?: string;
  scale?: number;
}) {
  const patternId = `jaali-${id}`;

  return (
    <svg aria-hidden="true" focusable="false" className={cn("h-full w-full", className)}>
      <defs>
        <pattern
          id={patternId}
          width={scale}
          height={scale}
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke="currentColor" strokeWidth="0.7">
            <path
              d={`M${scale / 2} 0 L${scale} ${scale / 2} L${scale / 2} ${scale} L0 ${scale / 2} Z`}
            />
            <circle cx={scale / 2} cy={scale / 2} r={scale / 7} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
