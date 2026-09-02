"use client";

/**
 * The R3F <Canvas> host for the hero.
 *
 * Loaded only on the client (see HeroCanvasLazy) so it never touches SSR.
 * Responsibilities kept here, out of the scene:
 *   - refuse to mount if WebGL can't be created (parent keeps its faint socket);
 *   - advance the scene from the ONE shared clock — the GSAP ticker that also
 *     runs Lenis and ScrollTrigger — and only while `active` and something is
 *     moving (see FrameDriver);
 *   - keep vertical touch-scroll working over the canvas;
 *   - clamp DPR and MSAA per the resolved quality tier;
 *   - fade the ring in once as the entrance finishes lighting the chamber.
 * `painted` is the only React state here, and it flips once.
 */

import { useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { gsap } from "@/animations/utils";
import HeroScene from "./HeroScene";
import { GL_PROPS, isWebGLAvailable } from "./gl";
import { renderClock, type HeroSeqState } from "./heroSeqState";
import type { QualityPreset } from "./quality";

type HeroCanvasProps = {
  seq: HeroSeqState;
  mobile: boolean;
  interactive: boolean;
  reducedMotion: boolean;
  preset: QualityPreset;
  modelUrl?: string | null;
  /** Parent-owned visibility: the hero + signature "experience" is on screen. */
  active: boolean;
  /** The DOM box the ring hands off into. */
  targetRef?: RefObject<HTMLElement | null>;
};

/**
 * `frameloop` is "never", so this is the only thing that advances the scene.
 *
 * When `active`, it ticks off `gsap.ticker` — after Lenis has updated scroll
 * and ScrollTrigger has run for the frame, so the 3D never reads a stale
 * `seq` — but it only actually paints while:
 *   - the first ~800ms after mount (env map + model settle), or
 *   - `seq.progress` changed this frame (the user is scrolling), or
 *   - `pokeRender()` fired within the last second (scroll/pointer tail).
 * Otherwise every tick is a cheap no-op and the GPU is idle.
 *
 * When not `active` (offscreen, or reduced motion) it paints a short burst so
 * the current pose is correct, then stops entirely.
 */
function FrameDriver({ seq, active }: { seq: HeroSeqState; active: boolean }) {
  const advance = useThree((s) => s.advance);

  useEffect(() => {
    if (!active) {
      let n = 0;
      let raf = requestAnimationFrame(function pump() {
        advance(performance.now(), true);
        if (++n < 10) raf = requestAnimationFrame(pump);
      });
      return () => cancelAnimationFrame(raf);
    }

    const mounted = performance.now();
    let lastProgress = Number.NaN;
    const tick = () => {
      const now = performance.now();
      const warmup = now - mounted < 800;
      const scrolling = seq.progress !== lastProgress;
      lastProgress = seq.progress;
      const poked = now - renderClock.lastPoke < 1000;
      if (warmup || scrolling || poked) advance(now, true);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [active, advance, seq]);

  return null;
}

export default function HeroCanvas({
  seq,
  mobile,
  interactive,
  reducedMotion,
  preset,
  modelUrl,
  active,
  targetRef,
}: HeroCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [painted, setPainted] = useState(false);
  const webgl = isWebGLAvailable();

  // Fade the ring in as the chamber finishes lighting (the entrance lifts its
  // black overlay over ~1s), so it doesn't pop over closed panels. Immediate
  // under reduced motion, where there is no entrance.
  useEffect(() => {
    if (painted) return;
    const id = window.setTimeout(() => setPainted(true), reducedMotion ? 0 : 850);
    return () => window.clearTimeout(id);
  }, [painted, reducedMotion]);

  // Warm the GLB cache as soon as the (client-only) 3D chunk is live, so the
  // model is ready the moment the HEAD probe in Centerpiece clears.
  useEffect(() => {
    if (webgl && modelUrl) useGLTF.preload(modelUrl);
  }, [webgl, modelUrl]);

  if (!webgl) return null;

  const running = active && !reducedMotion;

  return (
    <div
      ref={hostRef}
      className="lu-canvas__host"
      style={{
        opacity: painted ? 1 : 0,
        transition: "opacity 520ms ease-out",
      }}
    >
      <Canvas
        frameloop={running ? "always" : "never"}
        dpr={preset.dpr}
        gl={{ ...GL_PROPS, antialias: preset.antialias }}
        camera={{
          position: [seq.camX, seq.camY, seq.camZ],
          fov: seq.fov,
          near: 0.1,
          far: 40,
        }}
        style={{ width: "100%", height: "100%", touchAction: "none" }}
      >
        <FrameDriver seq={seq} active={running} />
        <HeroScene
          seq={seq}
          interactive={interactive}
          reducedMotion={reducedMotion}
          mobile={mobile}
          preset={preset}
          modelUrl={modelUrl}
          targetRef={targetRef}
        />
      </Canvas>
    </div>
  );
}
