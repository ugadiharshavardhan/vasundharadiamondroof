"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface BrandMemberItem {
  id?: string;
  name: string;
  role?: string;
  image: string;
  svgSrc?: string;
  tags?: string[];
  description?: string;
  whyChosen?: string;
  symbolicMeaning?: string;
  craftConnection?: string;
  badge?: string;
  pdfPage?: number;
}

export interface HoverMemberProps {
  teamMembers: BrandMemberItem[];
  defaultName?: string;
  defaultRole?: string;
  defaultTags?: string[];
  defaultDescription?: string;
  className?: string;
  textColor?: string;
  hoverTextColor?: string;
  cursorColor?: string;
  onSelectMember?: (member: BrandMemberItem, index: number) => void;
}

/**
 * Skiper6 HoverMember Component
 * Clean, borderless free-floating emblem cards matching exact Skiper UI reference.
 *
 * Features:
 * - Clean borderless image cards with rounded-xl / rounded-2xl corners
 * - Prominent base image sizes with gentle hover scaling (scale-120)
 * - Default state returns to VASUNDHARA when unhovered
 * - Anchored layout with fixed description height (no layout jumping)
 * - Floating terracotta arrow badge on hover (↗)
 */
export function HoverMember({
  teamMembers,
  defaultName = "VASUNDHARA",
  defaultRole = "COUNTLESS TALES OF PRECIOUS",
  defaultTags = ["HERITAGE", "ROYALTY", "SOVEREIGN SEAL", "CRAFT"],
  defaultDescription = "An intricately encoded seal of royal warrior courage, classical Indian ornamentation, architectural column integrity, and timeless high jewellery artistry.",
  className,
  textColor = "#B75438",
  hoverTextColor = "#D93829",
  cursorColor = "#B75438",
  onSelectMember,
}: HoverMemberProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const isHovered = hoveredIndex !== null;
  const currentItem = isHovered && teamMembers[hoveredIndex] ? teamMembers[hoveredIndex] : null;

  // Active display values
  const displayText = currentItem ? currentItem.name : defaultName;
  const displayRole = currentItem ? currentItem.role : defaultRole;
  const displayTags = currentItem ? currentItem.tags : defaultTags;
  const displayDescription = currentItem ? currentItem.description : defaultDescription;

  const handleSelect = (index: number) => {
    if (onSelectMember && teamMembers[index]) {
      onSelectMember(teamMembers[index], index);
    }
  };

  return (
    <div
      className={cn(
        "relative w-full flex flex-col items-center py-2 sm:py-4 px-2 sm:px-4 select-none",
        className
      )}
    >
      {/* Top Header: Clean "The Art Behind Our Emblem" Title */}
      <div className="relative z-20 flex items-center justify-center w-full mb-4 sm:mb-6">
        <h2 className="text-xs sm:text-sm md:text-base font-serif font-bold tracking-[0.25em] text-[#5C3822] uppercase text-center">
          The Art Behind Our Emblem
        </h2>
      </div>

      {/* Free-Floating Clean Emblem Cards Row (Borderless, Prominent Base Sizes) */}
      <div className="relative z-30 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 md:gap-6 py-4 sm:py-6 my-2">
        {teamMembers.map((member, idx) => {
          const isCurrent = hoveredIndex === idx;
          return (
            <div
              key={member.id || idx}
              className="relative"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <button
                type="button"
                onClick={() => handleSelect(idx)}
                className={cn(
                  "group relative flex h-20 w-16 sm:h-26 sm:w-20 md:h-30 md:w-24 lg:h-34 lg:w-28 items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl transition-all duration-300 ease-out focus:outline-none",
                  isCurrent
                    ? "scale-118 sm:scale-120 md:scale-122 -translate-y-3 sm:-translate-y-4 z-40 ring-2 ring-[#B75438] shadow-[0_16px_35px_rgba(183,84,56,0.32)] bg-[#FDF7F2]"
                    : "opacity-95 hover:opacity-100 hover:scale-105 bg-[#FDF8F3]/90 shadow-sm"
                )}
                aria-label={`View ${member.name}`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl sm:rounded-2xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 80px, (max-width: 768px) 100px, 120px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </button>

              {/* Refined Floating Terracotta Arrow Badge on Hover */}
              {isCurrent && (
                <motion.div
                  layoutId="skiper6-free-arrow"
                  transition={{
                    type: "spring",
                    stiffness: 480,
                    damping: 32,
                  }}
                  className="pointer-events-none absolute -bottom-3.5 sm:-bottom-4 left-1/2 -translate-x-1/2 z-50 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-white shadow-[0_4px_14px_rgba(183,84,56,0.55)] border-2 border-white"
                  style={{ backgroundColor: cursorColor }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Centerpiece: Anchored Title with Smooth Text Reveal */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center pt-4 pb-2 mt-2">
        <div className="w-full h-16 sm:h-20 md:h-24 flex items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.h1
              key={displayText}
              initial={{ opacity: 0, scale: 0.98, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -6 }}
              transition={{
                duration: 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full font-anton text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-[-0.02em] leading-none text-center drop-shadow-sm transition-colors duration-300 max-w-4xl mx-auto"
              style={{
                fontFamily: "var(--font-anton), var(--font-bebas), Impact, sans-serif",
                color: isHovered ? hoverTextColor : textColor,
              }}
            >
              {displayText}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Stable Fixed-Height Description Box (Prevents Jumping / Distance Shifts) */}
        <div className="mt-2 w-full min-h-[140px] sm:min-h-[150px] flex flex-col items-center justify-start text-center px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={displayText + "-desc"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="max-w-2xl mx-auto flex flex-col items-center"
            >
              {/* Subtitle / Role */}
              {displayRole && (
                <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#8C5D3C] font-semibold">
                  {displayRole}
                </p>
              )}

              {/* Attribute Badges */}
              {displayTags && displayTags.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  {displayTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-[#D5B095] bg-[#FDF8F3] px-3 py-0.5 text-[10px] sm:text-[11px] font-mono tracking-wider text-[#4A3222] shadow-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Small Description */}
              {displayDescription && (
                <p className="mt-2.5 text-xs sm:text-sm md:text-base leading-relaxed text-[#4A3222] max-w-xl font-normal">
                  {displayDescription}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default HoverMember;
