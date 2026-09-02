"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Ornament from "@/components/ornament/Ornament";
import WhiteReliefArt from "@/components/ornament/WhiteReliefArt";
import ScrollStack, { ScrollStackItem } from "@/components/motion/ScrollStack";
import { cn } from "@/lib/utils";
import { TALE_CHAPTERS } from "@/data/landing";

/**
 * 03 — OUR TALE: A TALE IN FOUR CHAPTERS.
 * 
 * Features the open-source <ScrollStack /> component from React Bits.
 * Each chapter card features an alternating layout:
 * - Card 1 (I): Image on Left, Content on Right
 * - Card 2 (II): Content on Left, Image on Right
 * - Card 3 (III): Image on Left, Content on Right
 * - Card 4 (IV): Content on Left, Image on Right
 */
export default function OurTale() {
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
        {/* SCROLL STACK CARDS WITH ALTERNATING LAYOUTS (PAGE SCROLL DRIVEN)           */}
        {/* ========================================================================= */}
        <div className="mt-12 sm:mt-16">
          <div className="relative mx-auto max-w-5xl">
            <ScrollStack
              itemDistance={120}
              itemScale={0.035}
              itemStackDistance={32}
              stackPosition="18%"
              scaleEndPosition="10%"
              baseScale={0.88}
              blurAmount={0.5}
              useWindowScroll={true}
            >
              {TALE_CHAPTERS.map((chapter, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <ScrollStackItem
                    key={chapter.numeral}
                    itemClassName="!my-6 !p-6 sm:!p-8 md:!p-10 !rounded-[2rem] sm:!rounded-[2.5rem] border-2 border-[rgba(216,165,70,0.45)] bg-[linear-gradient(135deg,#FFFDF9_0%,#FAF3E6_50%,#F5EAD4_100%)] shadow-[0_22px_60px_-15px_rgba(180,130,50,0.22)] backdrop-blur-xl min-h-[22rem] md:min-h-[25rem]"
                  >
                    {/* Golden Corner Filigree Ornaments */}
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
                    <div className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 -scale-y-100 text-[var(--color-brand-gold)] opacity-70">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 22 C2 10 10 2 22 2" />
                        <circle cx="22" cy="2" r="2" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 -scale-100 text-[var(--color-brand-gold)] opacity-70">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 22 C2 10 10 2 22 2" />
                        <circle cx="22" cy="2" r="2" fill="currentColor" />
                      </svg>
                    </div>

                    {/* Alternating Card Grid:
                        - Even (0, 2): Media Left, Content Right
                        - Odd (1, 3): Content Left, Media Right
                    */}
                    <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-12 md:gap-10 lg:gap-12 h-full">
                      
                      {/* Media Column */}
                      <div
                        className={cn(
                          "w-full md:col-span-6",
                          isEven ? "md:order-1" : "md:order-2"
                        )}
                      >
                        <div className="group relative overflow-hidden rounded-2xl border-2 border-[var(--color-brand-gold)] bg-surface p-1.5 shadow-md">
                          <div className="relative overflow-hidden rounded-xl">
                            <Media
                              asset={chapter.media}
                              ratio="landscape"
                              sizes="half"
                              treatment="warm"
                              className="transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </div>

                          {/* Chapter Badge Overlay on Image */}
                          <div className="absolute top-4 left-4 rounded-full bg-[rgba(26,20,16,0.8)] px-3.5 py-1 text-xs font-serif tracking-widest text-[#F5D78A] backdrop-blur-md border border-[rgba(216,165,70,0.45)] shadow-sm">
                            CHAPTER {chapter.numeral}
                          </div>

                          {/* Part badge bottom right */}
                          <div className="absolute bottom-3 right-3 rounded-full bg-[rgba(255,255,255,0.88)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent backdrop-blur-sm border border-[rgba(216,165,70,0.3)]">
                            Part {idx + 1} of 4
                          </div>
                        </div>
                      </div>

                      {/* Content Column */}
                      <div
                        className={cn(
                          "flex flex-col gap-3 sm:gap-4 md:col-span-6",
                          isEven ? "md:order-2" : "md:order-1"
                        )}
                      >
                        {/* Numeral Pill + Eyebrow */}
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#D8A546_0%,#B37E28_100%)] font-serif text-sm sm:text-base font-bold text-white shadow-md">
                            {chapter.numeral}
                          </span>
                          <span className="type-label text-accent uppercase tracking-[0.2em] font-semibold text-xs">
                            {chapter.subtitle}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-text font-normal">
                          {chapter.title}
                        </h3>

                        {/* Excerpt Quote */}
                        <p className="type-lead text-muted font-sans text-sm sm:text-base md:text-lg leading-relaxed italic border-l-2 border-[var(--color-brand-gold)] pl-3">
                          &ldquo;{chapter.excerpt}&rdquo;
                        </p>

                        {/* Narrative Story Details */}
                        <p className="type-body text-muted text-xs sm:text-sm leading-relaxed">
                          Step inside the inner ateliers of Vasundhara, where royal heritage
                          craftsmanship merges with contemporary high-jewellery mastery.
                        </p>

                        {/* CTA Actions */}
                        <div className="mt-2 flex flex-wrap items-center gap-4 pt-1">
                          <Button href={chapter.href} variant="primary" className="shadow-md text-xs sm:text-sm py-2 px-5">
                            Read Chapter {chapter.numeral} &rarr;
                          </Button>
                          <Link
                            href="/about"
                            className="font-serif text-xs sm:text-sm italic text-accent hover:underline hover:text-text transition-colors"
                          >
                            Explore archive &rarr;
                          </Link>
                        </div>
                      </div>

                    </div>
                  </ScrollStackItem>
                );
              })}
            </ScrollStack>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4-CHAPTER CHRONICLE OVERVIEW (ALL FOUR CHAPTERS AT A GLANCE)              */}
        {/* ========================================================================= */}
        <div className="mt-16 sm:mt-24">
          <div className="mb-8 text-center">
            <span className="type-label text-accent uppercase tracking-[0.2em] text-xs font-semibold">
              The Complete Chronicle
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-text font-normal mt-2">
              All four chapters at a glance
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TALE_CHAPTERS.map((chapter, index) => (
              <Link
                key={chapter.numeral}
                href={chapter.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[rgba(216,165,70,0.3)] bg-[rgba(255,253,250,0.85)] p-4 sm:p-5 shadow-md transition-all duration-300 hover:border-[var(--color-brand-gold)] hover:shadow-xl hover:-translate-y-1 backdrop-blur-sm"
              >
                <div className="flex flex-col gap-4">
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
