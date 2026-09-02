/**
 * Shared WebGL setup for the hero scene.
 *
 * Kept framework-free so it can be unit-reasoned about and reused by any
 * future 3D section. Nothing here touches React.
 */

import type { WebGLRendererParameters } from "three";

/** Renderer defaults: colour-managed, no MSAA (we lean on DPR + soft lights). */
export const GL_PROPS: WebGLRendererParameters & { alpha: boolean } = {
  alpha: true,
  antialias: true,
  powerPreference: "high-performance",
  stencil: false,
  depth: true,
};

/**
 * Device-pixel-ratio ceiling. Retina past ~1.8 buys almost nothing on a
 * scene this small and roughly doubles fragment cost; phones get a harder
 * cap because their fill rate is the bottleneck, not their screens.
 */
export function dprCap(isMobile: boolean): [number, number] {
  if (typeof window === "undefined") return [1, 1.4];
  const device = window.devicePixelRatio || 1;
  const ceiling = isMobile ? 1.4 : 1.8;
  return [1, Math.min(device, ceiling)];
}

/**
 * Best-effort check that a WebGL context can actually be created — a stricter
 * test than `"WebGLRenderingContext" in window`, which is true even when the
 * GPU process is blocked or blocklisted. Runs once; the result is cached.
 */
let cached: boolean | null = null;

export function isWebGLAvailable(): boolean {
  if (cached !== null) return cached;
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cached = Boolean(gl);
  } catch {
    cached = false;
  }
  return cached;
}
