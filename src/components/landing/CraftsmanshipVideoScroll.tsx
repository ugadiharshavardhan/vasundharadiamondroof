"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/ui/Container";

interface StageInfo {
  roman: string;
  badge: string;
  title: string;
  tagline: string;
}

const STAGES: StageInfo[] = [
  {
    roman: "I",
    badge: "The Royal Sanctum",
    title: "Descending Into Mastery",
    tagline: "Where royal Indian heritage meets timeless diamond artistry",
  },
  {
    roman: "II",
    badge: "Sacred Geometry",
    title: "Hand-Drawn & Untouched",
    tagline: "Proportions inspired by palace courtyards & durbar arches",
  },
  {
    roman: "III",
    badge: "The Goldsmith's Bench",
    title: "Worked by Pure Hand",
    tagline: "Uncut polki & sovereign gold, hand-set with zero automation",
  },
  {
    roman: "IV",
    badge: "Sovereign Heirlooms",
    title: "Forged for Generations",
    tagline: "Countless tales of precious, crafted to transcend time",
  },
];

const TOTAL_FRAMES = 120;

export default function CraftsmanshipVideoScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const stageTextRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Preloaded image instances for 120 FPS synchronous GPU canvas rendering
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentRenderedIndexRef = useRef<number>(-1);

  // Animation & dimension tracking refs
  const scrollYRef = useRef<number>(0);
  const cachedSectionTopRef = useRef<number>(0);
  const cachedTotalScrollableRef = useRef<number>(1);
  const currentProgressRef = useRef<number>(0);
  const activeStageRef = useRef<number>(0);

  // 1. Draw frame 1 as the poster immediately, then preload the remaining
  //    119 frames once the browser is idle — creating 120 Image() objects on
  //    mount otherwise competes with the hero's assets during first paint.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext("2d", { alpha: false });

    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    const loadFrame = (i: number) => {
      const pad = String(i + 1).padStart(3, "0");
      const img = new Image();
      img.src = `/videos/stairs-frames/frame_${pad}.webp`;
      images[i] = img;
      return img;
    };

    const first = loadFrame(0);
    first.onload = () => {
      if (ctx && currentRenderedIndexRef.current === -1) {
        ctx.drawImage(first, 0, 0, canvas.width, canvas.height);
        currentRenderedIndexRef.current = 0;
      }
    };
    imagesRef.current = images;

    const ric =
      window.requestIdleCallback ??
      ((cb: () => void) => window.setTimeout(cb, 200));
    const cic =
      window.cancelIdleCallback ?? ((id: number) => window.clearTimeout(id));
    const handle = ric(() => {
      for (let i = 1; i < TOTAL_FRAMES; i++) loadFrame(i);
    }) as number;

    return () => {
      cic(handle);
      imagesRef.current = [];
    };
  }, []);

  // 2. High-performance RAF scroll synchronization with Lerping
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });

    // Cache dimensions to prevent layout thrashing on scroll
    const updateDimensions = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      cachedSectionTopRef.current = rect.top + scrollTop;
      cachedTotalScrollableRef.current = Math.max(rect.height - window.innerHeight, 1);
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });
    resizeObserver.observe(section);

    // Passive scroll listener: only records scrollY
    scrollYRef.current = window.scrollY || document.documentElement.scrollTop;
    const onScroll = () => {
      scrollYRef.current = window.scrollY || document.documentElement.scrollTop;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateDimensions, { passive: true });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lerpFactor = prefersReducedMotion ? 1.0 : 0.14;

    let rafId = 0;
    let running = false;

    const tick = () => {
      const scrollY = scrollYRef.current;
      const sectionTop = cachedSectionTopRef.current;
      const totalScrollable = cachedTotalScrollableRef.current;

      // Normalized progress 0.0 -> 1.0
      const rawProgress = totalScrollable > 0 ? (scrollY - sectionTop) / totalScrollable : 0;
      const targetProgress = Math.min(Math.max(rawProgress, 0), 1);

      // Only perform rendering when section is near viewport
      const isInView = rawProgress >= -0.15 && rawProgress <= 1.15;

      if (isInView) {
        // Smooth lerp interpolation
        const diff = targetProgress - currentProgressRef.current;
        currentProgressRef.current += diff * lerpFactor;
        const p = currentProgressRef.current;

        // Instantaneous 120 FPS GPU Canvas frame drawing
        const frameIndex = Math.min(
          Math.max(Math.round(p * (TOTAL_FRAMES - 1)), 0),
          TOTAL_FRAMES - 1
        );

        if (frameIndex !== currentRenderedIndexRef.current && ctx) {
          const img = imagesRef.current[frameIndex];
          if (img && img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            currentRenderedIndexRef.current = frameIndex;
          }
        }

        // Direct DOM updates for progress bar & text counter (Zero React re-renders)
        const percent = Math.round(p * 100);
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${percent}%`;
        }
        if (progressTextRef.current) {
          progressTextRef.current.textContent = `${percent}%`;
        }

        // Calculate active stage
        let stageIndex = 0;
        if (p >= 0.75) stageIndex = 3;
        else if (p >= 0.5) stageIndex = 2;
        else if (p >= 0.25) stageIndex = 1;
        else stageIndex = 0;

        if (stageIndex !== activeStageRef.current) {
          activeStageRef.current = stageIndex;

          // Direct DOM updates: Stage text crossfade
          stageTextRefs.current.forEach((el, idx) => {
            if (!el) return;
            if (idx === stageIndex) {
              el.style.opacity = "1";
              el.style.transform = "translateY(0px)";
              el.style.pointerEvents = "auto";
            } else {
              el.style.opacity = "0";
              el.style.transform = "translateY(12px)";
              el.style.pointerEvents = "none";
            }
          });
        }
      }

      if (running) rafId = requestAnimationFrame(tick);
    };

    // Only spin the rAF loop while the 300vh section is near the viewport.
    // Off-screen it's just wasted frames on a long homepage.
    const start = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: "300px 0px" }
    );
    io.observe(section);

    return () => {
      stop();
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craftsmanship"
      className="relative w-full h-[300vh] bg-[#120b07] text-[var(--color-brand-ivory)] select-none"
    >
      {/* Sticky Pinned Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* 100% Pure, Unobstructed Background Canvas (Zero Lag, Instant First Frame) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full object-cover transform-gpu pointer-events-none"
            style={{
              willChange: "transform",
              transform: "translate3d(0, 0, 0)",
            }}
          />
        </div>

        {/* Spacer for Top */}
        <div className="relative z-20 pt-8" />

        {/* Clean, Non-Intrusive Floating Typography */}
        <main className="relative z-20 px-6 sm:px-12 pointer-events-none">
          <Container>
            <div className="relative max-w-xl min-h-[140px]">
              {STAGES.map((st, idx) => (
                <div
                  key={st.roman}
                  ref={(el) => {
                    stageTextRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 transition-all duration-500 ease-out pointer-events-none"
                  style={{
                    opacity: idx === 0 ? 1 : 0,
                    transform: idx === 0 ? "translateY(0px)" : "translateY(12px)",
                  }}
                >
                  <span className="type-meta text-xs uppercase tracking-[0.3em] text-[var(--color-brand-gold-leaf)] font-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    STAGE {st.roman} &bull; {st.badge}
                  </span>
                  <h2 className="type-h2 font-serif text-3xl sm:text-4xl md:text-5xl text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] mt-1.5 mb-2 leading-tight">
                    {st.title}
                  </h2>
                  <p className="text-sm sm:text-base font-serif italic text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                    &ldquo;{st.tagline}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </main>

        {/* Bottom Minimal Progress Bar & Scroll Indicator */}
        <footer className="relative z-20 pb-8 sm:pb-10 px-6 sm:px-12">
          <Container className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-white/90 text-xs tracking-widest uppercase font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              <span className="animate-bounce">&darr;</span>
              <span>Scroll to navigate stairs</span>
            </div>

            {/* Smooth Progress Track */}
            <div className="flex items-center gap-4 w-48 sm:w-64">
              <div className="relative h-1 w-full rounded-full bg-white/30 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="absolute inset-y-0 left-0 bg-[var(--color-brand-gold-leaf)] rounded-full transition-[width] duration-75"
                  style={{ width: "0%" }}
                />
              </div>
              <span
                ref={progressTextRef}
                className="text-xs font-mono text-[var(--color-brand-gold-leaf)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] min-w-[32px] text-right"
              >
                0%
              </span>
            </div>
          </Container>
        </footer>
      </div>
    </section>
  );
}
