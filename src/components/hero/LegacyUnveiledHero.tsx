"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { Rosette } from "@/components/ornament/Ornament";
import TempleArchHero from "./TempleArchHero";
import HeroCanvasLazy from "./HeroCanvasLazy";
import HeroCursor from "./HeroCursor";
import {
  createLegacyHeroIntro,
  settleLegacyHero,
  type LegacyHeroTargets,
} from "@/animations/legacyHero";
import { buildHeroScrollSequence } from "@/animations/heroSequence";
import {
  makeHeroSeqState,
  HERO_MODEL_URL,
  type HeroSeqState,
} from "@/three/heroSeqState";
import {
  detectQualityTier,
  getQualityPreset,
  type QualityPreset,
} from "@/three/quality";
import {
  gsap,
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";
import { cn } from "@/lib/utils";
import "./LegacyUnveiled.css";

/** useLayoutEffect on the client, useEffect on the server — avoids the SSR warning. */
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const NAV = [
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Our Story" },
] as const;

type Caps = { mobile: boolean; interactive: boolean; reduced: boolean };

/** A faceted-stone outline — the "empty setting" beneath the live ring, and
 *  the whole show under reduced motion / no WebGL. */
function Socket({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M25 38 L50 20 L75 38 L50 86 Z" strokeOpacity="0.55" />
      <path d="M25 38 L75 38" strokeOpacity="0.4" />
      <path d="M38 29 L50 20 L62 29" strokeOpacity="0.4" />
      <path d="M38 29 L38 38 M62 29 L62 38" strokeOpacity="0.3" />
      <path
        d="M25 38 L50 86 M75 38 L50 86 M38 38 L50 62 M62 38 L50 62 M50 38 L50 86"
        strokeOpacity="0.28"
      />
    </svg>
  );
}

type Props = {
  /** `/landing` renders its own top bar (no global chrome there); the homepage
   *  passes `false` so the site header stays the single nav. */
  standalone?: boolean;
};

/**
 * "THE LEGACY UNVEILED" — the cinematic hero and the jewellery handoff.
 *
 * `.lu-handoff` is one 100svh stage, PINNED by a single ScrollTrigger. Inside
 * it, three absolute layers: the ONE R3F ring, the hero layer, and the
 * presentation layer with the `.lu-next__target` pedestal. The scrubbed
 * timeline carries `seq.handoff` 0 → 1; the scene lerps the SAME ring group
 * from its hero pose to the world pose that seats it in that box (solved from
 * the box's rect — resize / refresh only). When the pin releases, canvas + box
 * scroll away together, so the ring never jumps and never orphans.
 */
export default function LegacyUnveiledHero({ standalone = true }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const nextLayerRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const targetBoxRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);

  // The object GSAP mutates and the 3D scene reads. Created once, stable.
  const [seq] = useState<HeroSeqState>(makeHeroSeqState);

  const [menuOpen, setMenuOpen] = useState(false);
  const [canvasActive, setCanvasActive] = useState(true);
  const [caps, setCaps] = useState<Caps>({
    mobile: false,
    interactive: false,
    reduced: false,
  });
  const [preset, setPreset] = useState<QualityPreset>(() =>
    getQualityPreset("high"),
  );

  useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 767px)");
    const mqFine = window.matchMedia("(pointer: fine)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => {
      setCaps({
        mobile: mqMobile.matches,
        interactive: mqFine.matches,
        reduced: mqReduce.matches,
      });
      setPreset(getQualityPreset(detectQualityTier()));
    };
    read();
    mqMobile.addEventListener("change", read);
    mqFine.addEventListener("change", read);
    mqReduce.addEventListener("change", read);
    return () => {
      mqMobile.removeEventListener("change", read);
      mqFine.removeEventListener("change", read);
      mqReduce.removeEventListener("change", read);
    };
  }, []);

  // One observer on the pinned stage: gates the WebGL loop, and tells the site
  // header to stand down while the cinematic handoff holds the viewport.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      ([entry]) => {
        setCanvasActive(entry.isIntersecting);
        root.classList.toggle("lu-hero-cinema", entry.isIntersecting);
      },
      { rootMargin: "0px 0px 12% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      root.classList.remove("lu-hero-cinema");
    };
  }, []);

  useIsoLayoutEffect(() => {
    const stage = stageRef.current;
    const box = targetBoxRef.current;
    if (!stage || !box) return;

    registerGsap();
    const q = gsap.utils.selector(stage);

    let ctx: ReturnType<typeof gsap.context> | undefined;
    let introTl: gsap.core.Timeline | undefined;
    let killSequence: (() => void) | undefined;
    let engaged = false;

    const engage = () => {
      if (engaged) return;
      engaged = true;
      introTl?.progress(1);
    };

    const build = () => {
      introTl?.kill();
      killSequence?.();
      ctx?.revert();
      engaged = false;

      ctx = gsap.context(() => {
        const targets: LegacyHeroTargets = {
          overlay: null,
          vignette: null,
          emblem: emblemRef.current,
          navItems: q(".lu-nav-item") as HTMLElement[],
          eyebrow: eyebrowRef.current,
          panelLeft: null,
          panelRight: null,
          headlineLines: q(".lu-line > span") as HTMLElement[],
          supportLines: q(".lu-support-line") as HTMLElement[],
          cta: ctaRef.current,
          drawn: [],
        };

        if (prefersReducedMotion()) {
          settleLegacyHero(targets);
        } else {
          introTl = createLegacyHeroIntro(targets);
        }
      }, stage);

      stage.dataset.anim = "ready";

      killSequence = buildHeroScrollSequence({
        stage,
        heroLayer: heroLayerRef.current,
        nextLayer: nextLayerRef.current,
        seq,
        onEngage: engage,
      });
    };

    build();
    const unsubscribe = onReducedMotionChange(build);

    return () => {
      unsubscribe();
      introTl?.kill();
      killSequence?.();
      ctx?.revert();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const trigger = menuButtonRef.current;
    menuCloseRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [menuOpen]);

  return (
    <div className="lu-experience">
      <div
        ref={stageRef}
        data-anim="pending"
        aria-label="The Legacy Unveiled"
        className="lu-handoff"
      >
        <noscript>
          <style>{`.lu-handoff[data-anim="pending"] .lu-fade,.lu-handoff[data-anim="pending"] .lu-rise{opacity:1;transform:none}.lu-handoff[data-anim="pending"] .lu-line>span{transform:none}.lu-handoff[data-anim="pending"] .lu-next-layer{position:static;opacity:1;visibility:visible}`}</style>
        </noscript>

        {/* ONE ring — the same object across the whole handoff. */}
        <div
          className="lu-canvas"
          data-active={canvasActive ? "true" : "false"}
          aria-hidden="true"
        >
          <HeroCanvasLazy
            seq={seq}
            mobile={caps.mobile}
            interactive={caps.interactive}
            reducedMotion={caps.reduced}
            preset={preset}
            active={canvasActive}
            targetRef={targetBoxRef}
            modelUrl={HERO_MODEL_URL}
          />
        </div>

        {/* ---------- HERO LAYER ----------
            A clean warm-ivory ground (#f9f5ea); the ring and the type carry the hero. */}
        <div ref={heroLayerRef} className="lu-hero-layer">
          {/* Subtle Royal Indian Temple Torana Arch framing the 3D piece */}
          <TempleArchHero opacity={0.35} />

          {standalone && (
            <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 md:px-12 md:py-8">
              <div ref={emblemRef} className="flex items-center gap-2.5 sm:gap-3">
                <Rosette className="h-[1.35rem] w-[1.35rem] text-[var(--lu-gold-soft)] sm:h-6 sm:w-6" />
                <span className="font-display text-[0.98rem] tracking-[0.06em] text-[var(--lu-ivory)] sm:text-[1.15rem]">
                  Vasundhara
                </span>
              </div>

              <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
                {NAV.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    data-cursor="expand"
                    className="lu-nav-item lu-underline font-body text-[0.72rem] tracking-[0.24em] text-[var(--lu-ivory-dim)] uppercase transition-colors duration-200 hover:text-[var(--lu-ivory)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <button
                ref={menuButtonRef}
                type="button"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                data-cursor="expand"
                className="lu-nav-item flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
              >
                <span className="h-px w-6 bg-[var(--lu-ivory)]" />
                <span className="h-px w-6 bg-[var(--lu-ivory)]" />
                <span className="h-px w-6 bg-[var(--lu-ivory)]" />
              </button>
            </header>
          )}

          <div
            ref={copyRef}
            className="lu-stage relative z-10 flex min-h-svh flex-col px-6 md:grid md:grid-cols-2 md:items-center md:gap-x-[6vw] md:px-12"
          >
            <div className="hidden md:block" aria-hidden="true" />

            <div className="lu-stage__content mt-auto flex max-w-[22rem] flex-col gap-6 pb-32 min-[400px]:max-w-[24rem] md:mt-0 md:max-w-[34rem] md:items-start md:gap-7 md:pb-0 md:text-left">
              <p
                ref={eyebrowRef}
                className="lu-rise hidden items-center gap-4 font-body text-[0.68rem] tracking-[0.32em] text-[var(--lu-gold-soft)] uppercase md:mb-2 md:flex"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-10 bg-[color-mix(in_srgb,var(--lu-gold)_70%,transparent)]"
                />
                The Legacy Unveiled
              </p>

              <h1 className="font-display text-[clamp(1.6rem,7vw,3rem)] leading-[1.08] font-normal tracking-[-0.01em] text-[var(--lu-ivory)] uppercase md:leading-[1.05] md:tracking-[-0.02em] md:text-[clamp(2.4rem,3.9vw,3.5rem)]">
                <span className="lu-line">
                  <span>The Art of</span>
                </span>
                <span className="lu-line">
                  <span>Timeless Beauty</span>
                </span>
              </h1>

              <p className="max-w-[20rem] font-body text-[0.95rem] leading-[1.75] text-[var(--lu-ivory-dim)] md:max-w-none md:text-[clamp(0.95rem,1.1vw,1.1rem)] md:leading-[1.85]">
                <span className="lu-rise lu-support-line block">
                  Jewellery shaped by heritage,
                </span>
                <span className="lu-rise lu-support-line block">
                  refined for the present.
                </span>
              </p>

              <div ref={ctaRef} className="lu-rise mt-1 md:mt-3">
                <Link
                  href="/collections"
                  data-cursor="expand"
                  className="lu-cta group inline-flex items-center gap-3 pb-1.5 font-body text-[0.72rem] tracking-[0.3em] text-[var(--lu-ivory)] uppercase"
                >
                  <span className="md:hidden">Discover</span>
                  <span className="hidden md:inline">Discover the Collection</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- PRESENTATION LAYER — the ring lands here ---------- */}
        <div
          ref={nextLayerRef}
          className="lu-next-layer"
          aria-labelledby="lu-next-title"
        >
          <div className="lu-next__inner">
            <div className="lu-next__copy">
              <p className="lu-next__eyebrow">Our Collection</p>
              <h2 id="lu-next-title" className="lu-next__title">
                Crafted through generations.
              </h2>
              <p className="lu-next__body">
                Every piece is drawn, cut and set by hand — carried, worn and
                handed on. The jewellery you followed here comes to rest in the
                house collection.
              </p>
              <Link href="/collections" className="lu-next__link">
                Signature Collection
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div className="lu-next__stage">
              {/* The ring floats to this target position */}
              <div ref={targetBoxRef} className="lu-next__target" aria-hidden="true">
                <Socket className="jewellery-target__socket" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Mobile menu (own-header mode only) ---------- */}
      {standalone && (
        <div
          inert={!menuOpen}
          className={cn(
            "fixed inset-0 z-[60] flex flex-col items-center justify-center gap-10 bg-[var(--lu-wine-deep)] transition-opacity duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] md:hidden",
            menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <button
            ref={menuCloseRef}
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center text-[var(--lu-ivory)]"
          >
            <span className="absolute h-px w-6 rotate-45 bg-current" />
            <span className="absolute h-px w-6 -rotate-45 bg-current" />
          </button>
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-3xl text-[var(--lu-ivory)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {standalone && <HeroCursor />}
    </div>
  );
}
