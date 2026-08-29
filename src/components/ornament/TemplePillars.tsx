import { cn } from "@/lib/utils";

interface TemplePillarsProps {
  className?: string;
  opacity?: number;
}

export default function TemplePillars({ className, opacity = 0.18 }: TemplePillarsProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-0 inset-x-0 flex justify-between overflow-hidden text-[var(--color-brand-gold)]",
        className
      )}
      style={{ opacity }}
    >
      {/* Left Temple Pillar */}
      <div className="h-full w-12 md:w-20 lg:w-28 flex flex-col items-center justify-between py-2">
        <svg
          viewBox="0 0 100 800"
          className="h-full w-full stroke-current fill-none"
          strokeWidth="1.5"
          preserveAspectRatio="none"
        >
          {/* Pillar Capital Top */}
          <path d="M 10 10 L 90 10 L 80 40 L 20 40 Z" />
          <path d="M 20 40 L 80 40 L 75 60 L 25 60 Z" />
          <circle cx="50" cy="80" r="15" />
          {/* Lotus / Floral motif on Capital */}
          <path d="M 35 110 C 35 90, 65 90, 65 110 C 65 130, 35 130, 35 110 Z" />
          <path d="M 20 120 L 80 120 L 70 140 L 30 140 Z" />
          {/* Fluted Column Shaft */}
          <line x1="30" y1="140" x2="30" y2="660" />
          <line x1="43" y1="140" x2="43" y2="660" />
          <line x1="57" y1="140" x2="57" y2="660" />
          <line x1="70" y1="140" x2="70" y2="660" />
          {/* Shaft Rings */}
          <rect x="25" y="300" width="50" height="15" rx="3" />
          <rect x="25" y="500" width="50" height="15" rx="3" />
          {/* Base */}
          <path d="M 30 660 L 70 660 L 80 680 L 20 680 Z" />
          <path d="M 20 680 L 80 680 L 85 710 L 15 710 Z" />
          <rect x="10" y="710" width="80" height="80" />
          <path d="M 20 730 L 80 730 M 20 750 L 80 750 M 20 770 L 80 770" />
        </svg>
      </div>

      {/* Right Temple Pillar (Flipped) */}
      <div className="h-full w-12 md:w-20 lg:w-28 flex flex-col items-center justify-between py-2 -scale-x-100">
        <svg
          viewBox="0 0 100 800"
          className="h-full w-full stroke-current fill-none"
          strokeWidth="1.5"
          preserveAspectRatio="none"
        >
          <path d="M 10 10 L 90 10 L 80 40 L 20 40 Z" />
          <path d="M 20 40 L 80 40 L 75 60 L 25 60 Z" />
          <circle cx="50" cy="80" r="15" />
          <path d="M 35 110 C 35 90, 65 90, 65 110 C 65 130, 35 130, 35 110 Z" />
          <path d="M 20 120 L 80 120 L 70 140 L 30 140 Z" />
          <line x1="30" y1="140" x2="30" y2="660" />
          <line x1="43" y1="140" x2="43" y2="660" />
          <line x1="57" y1="140" x2="57" y2="660" />
          <line x1="70" y1="140" x2="70" y2="660" />
          <rect x="25" y="300" width="50" height="15" rx="3" />
          <rect x="25" y="500" width="50" height="15" rx="3" />
          <path d="M 30 660 L 70 660 L 80 680 L 20 680 Z" />
          <path d="M 20 680 L 80 680 L 85 710 L 15 710 Z" />
          <rect x="10" y="710" width="80" height="80" />
          <path d="M 20 730 L 80 730 M 20 750 L 80 750 M 20 770 L 80 770" />
        </svg>
      </div>
    </div>
  );
}
