"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import TiltCard from "@/components/motion/TiltCard";
import Ornament from "@/components/ornament/Ornament";
import WhiteReliefArt from "@/components/ornament/WhiteReliefArt";
import { cn } from "@/lib/utils";
import { TALE_CHAPTERS } from "@/data/landing";

/**
 * 03 — OUR TALE: A TALE IN FOUR CHAPTERS.
 * 
 * An Awwwards-worthy 3D luxury storytelling experience.
 * Features an interactive chapter timeline explorer, 3D tilt cards with
 * realistic light glare, Roman numeral illuminated badges, and deep
 * storytelling narratives — without any repetitive wallpaper background.
 */
export default function OurTale() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const activeChapter = TALE_CHAPTERS[activeChapterIndex];

  return (
    <section
      id="tale"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#FAF6EF_0%,#F5EEDB_50%,#EFE4CE_100%)] py-20 sm:py-28 md:py-36 text-[var(--color-brand-charcoal)]"
    >
      {/* 3D Sculpted White Bas-Relief Art in Margins */}
      <WhiteReliefArt variant="tree-left" opacity={0.45} />
      <WhiteReliefArt variant="tree-right" opacity={0.45} />

      {/* Subtle Luminous Radial Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.85)_0%,rgba(245,238,219,0.4)_55%,transparent_80%)]"
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <Reveal className="flex max-w-3xl flex-col items-center gap-4">
            <span className="type-label inline-flex items-center gap-2 rounded-full border border-[rgba(216,165,70,0.35)] bg-[rgba(216,165,70,0.08)] px-5 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-gold)] animate-pulse" />
              Our Tale
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-text">
              A tale in four chapters.
            </h2>
            <p className="type-tale-body mx-auto max-w-xl text-muted font-sans text-sm sm:text-base md:text-lg leading-relaxed">
              Twenty-five years of spirited vision, uncompromising craftsmanship,
              and a family legacy built stone by stone.
            </p>
            <Ornament className="mt-2 w-36" size="sm" />
          </Reveal>
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE CHAPTER NAVIGATION TABS                                       */}
        {/* ========================================================================= */}
        <div className="mt-12 sm:mt-16 flex justify-center px-2">
          <nav
            aria-label="Story Chapters"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-full border border-[rgba(216,165,70,0.35)] bg-[rgba(255,252,247,0.85)] p-1.5 sm:p-2 shadow-[0_10px_30px_-10px_rgba(180,130,50,0.15)] backdrop-blur-md"
          >
            {TALE_CHAPTERS.map((chapter, idx) => {
              const isActive = activeChapterIndex === idx;
              return (
                <button
                  key={chapter.numeral}
                  type="button"
                  onClick={() => setActiveChapterIndex(idx)}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium tracking-wide transition-all duration-300",
                    isActive
                      ? "text-[#4A3828] font-semibold"
                      : "text-muted hover:text-text hover:bg-[rgba(216,165,70,0.06)]"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeChapterPill"
                      className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#FFF5E1_0%,#F3DFC1_100%)] border border-[var(--color-brand-gold)] shadow-[0_4px_14px_rgba(180,130,50,0.18)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 font-serif text-sm sm:text-base text-accent font-semibold">
                    {chapter.numeral}.
                  </span>
                  <span className="relative z-10 whitespace-nowrap">
                    {chapter.title}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* ========================================================================= */}
        {/* FEATURED 3D INTERACTIVE CHAPTER STAGE                                     */}
        {/* ========================================================================= */}
        <div className="mt-10 sm:mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.numeral}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative mx-auto max-w-5xl rounded-[2rem] sm:rounded-[3rem] border border-[rgba(216,165,70,0.4)] bg-[rgba(255,253,250,0.92)] p-6 sm:p-10 md:p-14 shadow-[0_24px_70px_-20px_rgba(180,130,50,0.22)] backdrop-blur-lg"
            >
              {/* Corner Golden Filigree Ornaments */}
              <div className="pointer-events-none absolute top-4 left-4 h-6 w-6 text-[var(--color-brand-gold)] opacity-70">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 22 C2 10 10 2 22 2" />
                  <circle cx="22" cy="2" r="2" fill="currentColor" />
                </svg>
              </div>
              <div className="pointer-events-none absolute top-4 right-4 h-6 w-6 -scale-x-100 text-[var(--color-brand-gold)] opacity-70">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 22 C2 10 10 2 22 2" />
                  <circle cx="22" cy="2" r="2" fill="currentColor" />
                </svg>
              </div>

              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                {/* Left: 3D Tilt Photography Showcase */}
                <div className="lg:col-span-6">
                  <TiltCard max={7} scale={1.02} className="overflow-hidden rounded-2xl shadow-xl">
                    <div className="relative overflow-hidden rounded-2xl border-2 border-[var(--color-brand-gold)] bg-surface p-1.5 shadow-md">
                      <Media
                        asset={activeChapter.media}
                        ratio="landscape"
                        sizes="half"
                        treatment="warm"
                        className="transition-transform duration-700 ease-out hover:scale-105"
                      />
                      {/* Chapter Badge Overlay on Image */}
                      <div className="absolute top-4 left-4 rounded-full bg-[rgba(26,20,16,0.75)] px-3.5 py-1 text-xs font-serif tracking-widest text-[#F5D78A] backdrop-blur-md border border-[rgba(216,165,70,0.4)]">
                        CHAPTER {activeChapter.numeral}
                      </div>
                    </div>
                  </TiltCard>
                </div>

                {/* Right: Narrative Story Content */}
                <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#D8A546_0%,#B37E28_100%)] font-serif text-base font-bold text-white shadow-md">
                      {activeChapter.numeral}
                    </span>
                    <span className="type-label text-accent uppercase tracking-[0.2em] font-semibold text-xs">
                      {activeChapter.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-text font-normal">
                    {activeChapter.title}
                  </h3>

                  <p className="type-lead text-muted font-sans text-base sm:text-lg leading-relaxed">
                    &ldquo;{activeChapter.excerpt}&rdquo;
                  </p>

                  <p className="type-body text-muted text-sm sm:text-base leading-relaxed">
                    Step inside the inner ateliers of Vasundhara, where royal heritage
                    craftsmanship merges with contemporary high-jewellery mastery.
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    <Button href={activeChapter.href} variant="primary" className="shadow-md">
                      Read Chapter {activeChapter.numeral} &rarr;
                    </Button>
                    <Link
                      href="/about"
                      className="font-serif text-sm italic text-accent hover:underline hover:text-text transition-colors"
                    >
                      View the complete archive
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ========================================================================= */}
        {/* 4-CHAPTER CHRONICLE GRID (Visual overview of all 4 chapters)             */}
        {/* ========================================================================= */}
        <div className="mt-16 sm:mt-24">
          <div className="mb-8 text-center">
            <span className="type-label text-accent uppercase tracking-[0.2em] text-xs font-semibold">
              The Complete Chronicle
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-text font-normal mt-2">
              Explore all four chapters
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TALE_CHAPTERS.map((chapter, index) => (
              <TiltCard key={chapter.numeral} max={6} scale={1.02} className="h-full">
                <Link
                  href={chapter.href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[rgba(216,165,70,0.3)] bg-[rgba(255,253,250,0.85)] p-4 sm:p-5 shadow-md transition-all duration-300 hover:border-[var(--color-brand-gold)] hover:shadow-xl backdrop-blur-sm"
                >
                  <div className="flex flex-col gap-4">
                    {/* Media with smooth hover zoom */}
                    <div className="relative overflow-hidden rounded-xl border border-[rgba(216,165,70,0.25)] bg-surface">
                      <Media
                        asset={chapter.media}
                        ratio="landscape"
                        sizes="gridFour"
                        treatment="warm"
                        className="transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute top-2.5 left-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(26,20,16,0.8)] font-serif text-xs font-bold text-[#F5D78A] border border-[rgba(216,165,70,0.4)]">
                        {chapter.numeral}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="type-label text-accent text-xs">
                        {chapter.subtitle}
                      </span>
                      <h4 className="font-serif text-lg font-medium text-text group-hover:text-[var(--color-brand-gold)] transition-colors">
                        {chapter.title}
                      </h4>
                      <p className="type-body line-clamp-2 text-xs text-muted leading-relaxed">
                        {chapter.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[rgba(216,165,70,0.2)] flex items-center justify-between">
                    <span className="type-label text-xs text-accent font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5">
                      Discover &rarr;
                    </span>
                    <span className="text-xs text-muted font-serif italic">
                      Part {index + 1} of 4
                    </span>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Button href="/about" variant="secondary" className="shadow-md">
              Read Our Full Story
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
