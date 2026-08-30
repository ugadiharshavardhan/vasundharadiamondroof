"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import Media from "@/components/ui/Media";
import Container from "@/components/ui/Container";
import TextReveal from "@/components/motion/TextReveal";
import Reveal from "@/components/motion/Reveal";
import ClipReveal from "@/components/motion/ClipReveal";
import { cn } from "@/lib/utils";
import type { AssetRef } from "@/data/assets";

export default function HomeHero({
  eyebrow,
  title,
  intro,
  media,
  actions,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  media: AssetRef;
  actions?: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative flex items-center overflow-hidden pt-16 md:pt-24 lg:pt-28 pb-12 md:pb-20 lg:pb-24 min-h-[75dvh] md:min-h-[580px]",
        "bg-[linear-gradient(135deg,#faf5ee_0%,#f5e5d4_45%,#eed5bd_100%)] text-[var(--color-brand-charcoal)]"
      )}
    >
      <Container className="relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Content */}
          <div className="flex flex-col gap-6 lg:col-span-6 lg:pr-8">
            <Reveal className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-12 bg-accent opacity-80" />
              <span className="type-label text-accent uppercase tracking-[0.2em] font-medium">
                {eyebrow}
              </span>
            </Reveal>

            <h1 className="type-display text-text whitespace-pre-line font-serif leading-[1.1]">
              <TextReveal text={title} delay={0.2} />
            </h1>

            {intro ? (
              <Reveal delay={0.4}>
                <p className="type-lead max-w-lg text-muted font-sans leading-relaxed">
                  {intro}
                </p>
              </Reveal>
            ) : null}

            {actions ? (
              <Reveal delay={0.5} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
                {actions}
              </Reveal>
            ) : null}
          </div>

          {/* Right Column: Arched Image */}
          <div className="relative lg:col-span-5 lg:col-start-8">
            {/* The arched frame border */}
            <div className="relative rounded-t-full border-2 border-[var(--color-brand-gold)] p-2 md:p-3 shadow-[0_20px_50px_-18px_rgba(160,115,61,0.3)] bg-[color-mix(in_srgb,var(--color-brand-cream)_70%,transparent)]">
              {/* Inner media wrapper with arch mask */}
              <ClipReveal direction="bottom" className="block w-full" innerClassName="block">
                <div className="relative w-full overflow-hidden rounded-t-full bg-surface pb-[120%]">
                  <div className="absolute inset-0">
                    <Media
                      asset={media}
                      ratio="portrait"
                      sizes="half"
                      priority
                      treatment="warm"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </ClipReveal>
              
              {/* Gold star/accent decorations on the arch border */}
              <div className="absolute top-1/2 -left-2 h-4 w-4 -translate-y-1/2 rotate-45 border border-[var(--color-brand-gold)] bg-background" />
              <div className="absolute top-1/2 -right-2 h-4 w-4 -translate-y-1/2 rotate-45 border border-[var(--color-brand-gold)] bg-background" />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
