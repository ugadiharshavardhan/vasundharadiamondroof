"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import Media from "@/components/ui/Media";
import Container from "@/components/ui/Container";
import TextReveal from "@/components/motion/TextReveal";
import Reveal from "@/components/motion/Reveal";
import ClipReveal from "@/components/motion/ClipReveal";
import TiltCard from "@/components/motion/TiltCard";
import RoyalPeacock from "@/components/ornament/RoyalPeacock";
import WhiteReliefArt from "@/components/ornament/WhiteReliefArt";
import { cn } from "@/lib/utils";
import type { AssetRef } from "@/data/assets";

export default function HomeHero({
  eyebrow,
  title,
  intro,
  media,
  videoSrc,
  actions,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  media: AssetRef;
  videoSrc?: string;
  actions?: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative flex items-center overflow-hidden pt-16 md:pt-24 lg:pt-28 pb-12 md:pb-20 lg:pb-24 min-h-[75dvh] md:min-h-[580px]",
        "bg-[linear-gradient(135deg,#faf5ee_0%,#f7ece0_50%,#f2dfcc_100%)] text-[var(--color-brand-charcoal)]"
      )}
    >
      {/* 3D Embossed White Bas-Relief Heritage Trees in the Background */}
      <WhiteReliefArt variant="tree-pair" opacity={0.65} />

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

          {/* Right Column: Arched Video / Image Frame with Royal Peacocks */}
          <div className="relative lg:col-span-6 lg:col-start-7">
            {/* Left Flanking Peacock */}
            <div className="absolute -left-12 sm:-left-16 -bottom-6 sm:-bottom-8 z-20 w-24 sm:w-32 lg:w-36 pointer-events-none drop-shadow-md">
              <RoyalPeacock direction="right" />
            </div>

            {/* Right Flanking Peacock */}
            <div className="absolute -right-12 sm:-right-16 -bottom-6 sm:-bottom-8 z-20 w-24 sm:w-32 lg:w-36 pointer-events-none drop-shadow-md">
              <RoyalPeacock direction="left" />
            </div>

            {/* 3D Tilt Card Arched Frame */}
            <TiltCard max={6} scale={1.02} className="w-full">
              <div className="relative rounded-t-full border-2 border-[var(--color-brand-gold)] p-2 md:p-3.5 shadow-[0_24px_60px_-15px_rgba(160,115,61,0.3)] bg-[color-mix(in_srgb,var(--color-brand-cream)_75%,transparent)] backdrop-blur-sm">
                
                {/* Inner media wrapper with arch mask */}
                <ClipReveal direction="bottom" className="block w-full" innerClassName="block">
                  <div className="relative w-full overflow-hidden rounded-t-full bg-surface pb-[115%] sm:pb-[110%]">
                    <div className="absolute inset-0">
                      {videoSrc ? (
                        <video
                          ref={videoRef}
                          src={videoSrc}
                          autoPlay
                          loop
                          muted={isMuted}
                          playsInline
                          preload="auto"
                          poster={media.src ?? undefined}
                          className="h-full w-full object-cover [filter:brightness(1.02)_contrast(1.03)]"
                        />
                      ) : (
                        <Media
                          asset={media}
                          ratio="portrait"
                          sizes="half"
                          priority
                          treatment="warm"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>

                    {/* Subtle Golden Frame Vignette */}
                    <div className="pointer-events-none absolute inset-0 rounded-t-full shadow-[inset_0_0_30px_rgba(0,0,0,0.2)]" />
                  </div>
                </ClipReveal>

                {/* Sound Mute/Unmute Floating Button for Video */}
                {videoSrc && (
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video audio" : "Mute video audio"}
                    className="absolute bottom-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(26,20,16,0.75)] text-[#F5D78A] backdrop-blur-md border border-[rgba(216,165,70,0.4)] shadow-md transition-all hover:scale-110 hover:bg-[rgba(26,20,16,0.9)]"
                  >
                    {isMuted ? (
                      /* Muted Icon */
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <line x1="23" y1="9" x2="17" y2="15" />
                        <line x1="17" y1="9" x2="23" y2="15" />
                      </svg>
                    ) : (
                      /* Sound On Icon */
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                      </svg>
                    )}
                  </button>
                )}
                
                {/* Gold diamond decorations on the arch border */}
                <div className="absolute top-1/2 -left-2 h-4 w-4 -translate-y-1/2 rotate-45 border border-[var(--color-brand-gold)] bg-background" />
                <div className="absolute top-1/2 -right-2 h-4 w-4 -translate-y-1/2 rotate-45 border border-[var(--color-brand-gold)] bg-background" />
              </div>
            </TiltCard>
          </div>

        </div>
      </Container>
    </section>
  );
}
