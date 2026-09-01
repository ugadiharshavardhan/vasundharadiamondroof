"use client";

import React, { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

// 16 high-resolution Drive images downloaded from Vasundhara collection
const defaultDriveImages = [
  "/images/drive/VD 12.03.25_96666 copy.jpg",
  "/images/drive/VD 12.03.25_97137 copy.jpg",
  "/images/drive/VD 12.03.25_97252 copy.jpg",
  "/images/drive/VD 12.03.25_97816R.jpg",
  "/images/drive/VD 12.03.25_96762 copy.jpg",
  "/images/drive/VD 12.03.25_97267 copy.jpg",
  "/images/drive/VD 12.03.25_97380 copy.jpg",
  "/images/drive/VD 12.03.25_97756R.jpg",
  "/images/drive/VD 12.03.25_96696 copy.jpg",
  "/images/drive/VD 12.03.25_97102 copy.jpg",
  "/images/drive/VD 12.03.25_97460 copy.jpg",
  "/images/drive/VD 12.03.25_97834R.jpg",
  "/images/drive/VD 12.03.25_96819 copy.jpg",
  "/images/drive/VD 12.03.25_97274 copy.jpg",
  "/images/drive/VD 12.03.25_97591R.jpg",
  "/images/drive/VD 12.03.25_98031R.jpg",
];

export interface Skiper30Props {
  images?: string[];
  className?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  showTitle?: boolean;
}

const Skiper30 = ({
  images = defaultDriveImages,
  className,
  eyebrow = "LIVING ARCHIVE & VISUAL CHRONICLE",
  title = "A Tapestry of Royal Heirlooms",
  description = "A continuous flowing visual continuum of timeless heirlooms, master craftsmanship, and sovereign jewellery creations.",
  showTitle = true,
}: Skiper30Props) => {
  const gallery = useRef<HTMLDivElement>(null);

  // Direct GPU-accelerated scroll tracking (synced smoothly with Lenis)
  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  // Rock-solid percentage-based parallax transforms:
  // Zero state re-renders, zero spring oscillation, 100% silky smooth at all scroll speeds
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "36%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "64%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const y4 = useTransform(scrollYProgress, [0, 1], ["0%", "52%"]);

  const col1 = [images[0], images[1], images[2], images[3]];
  const col2 = [images[4], images[5], images[6], images[7]];
  const col3 = [images[8], images[9], images[10], images[11]];
  const col4 = [images[12], images[13], images[14], images[15]];

  return (
    <div
      className={cn(
        "relative w-full bg-[linear-gradient(180deg,#f2dfcc_0%,#faf6ee_20%,#f5eedb_60%,#FAF6EF_100%)] text-[var(--color-brand-charcoal)] overflow-hidden select-none",
        className
      )}
    >
      {/* Luxury Golden Ambient Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(216,165,70,0.12)_0%,rgba(245,239,230,0.4)_55%,transparent_85%)]"
      />

      {/* Header section right after Hero */}
      {showTitle && (
        <div className="relative z-20 flex flex-col items-center justify-center pt-14 pb-6 px-4 sm:px-6 text-center max-w-4xl mx-auto">
          <span className="type-label inline-flex items-center gap-2 rounded-full border border-[rgba(216,165,70,0.35)] bg-[rgba(216,165,70,0.08)] px-5 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-accent mb-3 backdrop-blur-sm shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-gold)] animate-pulse" />
            {eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-text">
            {title}
          </h2>
          <p className="mt-2.5 max-w-xl text-xs sm:text-sm md:text-base text-muted leading-relaxed font-sans">
            {description}
          </p>
        </div>
      )}

      {/* Multi-Layer Parallax Gallery Viewport starting immediately after Hero */}
      <div
        ref={gallery}
        className="relative box-border flex h-[140vh] sm:h-[165vh] md:h-[185vh] gap-[2vw] overflow-hidden bg-transparent p-[2vw] mt-2"
      >
        <Column images={col1} y={y1} columnIndex={1} topOffset="-top-[25%]" />
        <Column images={col2} y={y2} columnIndex={2} topOffset="-top-[55%]" />
        <Column images={col3} y={y3} columnIndex={3} topOffset="-top-[18%]" />
        <Column images={col4} y={y4} columnIndex={4} topOffset="-top-[42%]" />
      </div>
    </div>
  );
};

type ColumnProps = {
  images: string[];
  y: MotionValue<string>;
  columnIndex: number;
  topOffset?: string;
};

const Column = ({ images, y, columnIndex, topOffset = "-top-[35%]" }: ColumnProps) => {
  return (
    <motion.div
      className={cn(
        "relative flex h-full w-1/2 sm:w-1/3 lg:w-1/4 min-w-[160px] sm:min-w-[220px] md:min-w-[250px] flex-col gap-[2vw] will-change-transform",
        topOffset
      )}
      style={{ y }}
    >
      {images.map((src, i) => (
        <div
          key={`skiper-col-${columnIndex}-img-${i}-${src}`}
          className="group relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-2xl sm:rounded-3xl border border-[rgba(216,165,70,0.35)] bg-[#FDF8F3] shadow-[0_16px_40px_-12px_rgba(180,130,50,0.22)] transition-all duration-500 hover:border-[var(--color-brand-gold)] hover:shadow-[0_24px_60px_-15px_rgba(180,130,50,0.35)]"
        >
          {/* High quality Next.js image */}
          <Image
            src={src}
            alt="Vasundhara Royal Diamond Collection"
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            priority={columnIndex <= 2 && i === 0}
          />

          {/* Luxury Soft Vignette Gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(26,18,12,0.8)] via-[rgba(26,18,12,0.12)] to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-75" />

          {/* Gold filigree shimmer on hover */}
          <div className="pointer-events-none absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-[var(--color-brand-gold)]/60 rounded-2xl sm:rounded-3xl" />
        </div>
      ))}
    </motion.div>
  );
};

export { Skiper30 };
export default Skiper30;
