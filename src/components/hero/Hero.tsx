"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import Media from "@/components/ui/Media";
import Jaali from "@/components/ornament/Jaali";
import EmblemField, { EmblemCrest } from "@/components/ornament/Emblem";
import HeritageBackground from "@/components/ornament/HeritageBackground";
import TextReveal from "@/components/motion/TextReveal";
import { createHeroIntro, settleHero, createHeroScrollEffects } from "@/animations/hero";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";
import type { AssetRef } from "@/data/assets";

/**
 * Full-bleed page hero. `priority` is set on the Media because this is the
 * LCP element on every page it appears — it must never be lazy-loaded.
 */
export default function Hero({
  eyebrow,
  title,
  intro,
  media,
  actions,
  size = "full",
  ground = "night",
  art = "none",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  media: AssetRef;
  actions?: ReactNode;
  size?: "full" | "compact";
  /** "night" is deep oxblood, "rust" is deep terracotta. */
  ground?: "night" | "rust";
  art?: "none" | "jaali" | "emblem" | "peacock";
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    const apply = () => {
      cleanup?.();
      const targets = {
        backdrop: backdropRef.current,
        content: [eyebrowRef.current, bodyRef.current],
      };
      if (prefersReducedMotion()) {
        settleHero(targets);
        cleanup = undefined;
      } else {
        registerGsap();
        cleanup = createHeroIntro(targets);
      }
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!sectionRef.current || !backdropRef.current) return;

    registerGsap();
    const cleanup = createHeroScrollEffects(sectionRef.current, backdropRef.current);
    return cleanup;
  }, []);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative flex items-end overflow-hidden pt-28 md:pt-36 lg:pt-44",
        ground === "rust"
          ? "bg-[var(--color-brand-terracotta)]"
          : "bg-[var(--color-brand-oxblood)]",
        size === "full" ? "min-h-[85dvh] md:min-h-[640px]" : "min-h-[55dvh] md:min-h-[460px]",
      )}
    >
      <div ref={backdropRef} className="absolute inset-x-0 -top-[8%] -bottom-[8%]">
        <Media
          asset={media}
          ratio="hero"
          sizes="full"
          priority
          treatment="warm"
          className={cn(
            "h-full w-full",
            !media.src && "opacity-45",
          )}
        />
      </div>

      {art === "peacock" || art === "emblem" ? (
        <div aria-hidden="true" className="absolute inset-0 text-accent-light">
          <EmblemField id="hero" scale={150} strength="whisper" />

          {art === "peacock" ? (
            <HeritageBackground
              art="peacock"
              place="right"
              strength="present"
              scale={{ base: 52, md: 42, lg: 38 }}
              fade="left"
              hideBelow="md"
            />
          ) : (
            <div className="absolute inset-y-0 right-0 hidden w-[52%] opacity-[0.17] md:block lg:w-[46%]">
              <EmblemCrest />
            </div>
          )}
        </div>
      ) : null}

      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          ground === "rust"
            ? "bg-[linear-gradient(to_top,rgba(124,54,30,0.95)_0%,rgba(124,54,30,0.45)_55%,rgba(124,54,30,0.1)_100%)]"
            : "bg-[linear-gradient(to_top,rgba(66,23,28,0.96)_0%,rgba(66,23,28,0.5)_55%,rgba(66,23,28,0.1)_100%)]",
        )}
      />

      {art === "jaali" ? (
        <div aria-hidden="true" className="absolute inset-0 text-accent-light">
          <div className="absolute inset-y-0 left-0 w-20 [mask-image:linear-gradient(to_right,black,transparent)] opacity-[0.16] md:w-40">
            <Jaali id="hero-left" scale={44} />
          </div>
          <div className="absolute inset-y-0 right-0 w-20 [mask-image:linear-gradient(to_left,black,transparent)] opacity-[0.16] md:w-40">
            <Jaali id="hero-right" scale={44} />
          </div>
        </div>
      ) : null}

      <div className="on-inverse relative z-10 mx-auto w-full max-w-[var(--container-content)] px-6 pb-16 pt-24 md:px-10 md:pb-24 lg:px-16 lg:pt-32">
        <span
          ref={eyebrowRef}
          className="type-label mb-6 flex items-center gap-4 text-accent-light text-sm md:text-base tracking-[0.2em] uppercase"
        >
          <span aria-hidden="true" className="h-px w-12 bg-current opacity-70" />
          {eyebrow}
        </span>

        <h1 className="type-display max-w-[15ch] text-text-inverse text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1]">
          <TextReveal text={title} delay={0.4} />
        </h1>

        <div
          ref={bodyRef}
          className={cn(
            "mt-8 flex flex-col gap-6 md:mt-10",
            intro
              ? "md:flex-row md:items-end md:justify-between md:gap-16"
              : "md:flex-row md:items-center",
          )}
        >
          {intro ? (
            <p className="type-lead max-w-lg text-muted-inverse text-lg font-sans leading-relaxed">{intro}</p>
          ) : null}
          {actions ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">{actions}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
