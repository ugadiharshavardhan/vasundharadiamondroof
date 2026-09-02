/**
 * Responsive quality tiers for the hero's 3D stage.
 *
 * One job: turn "what device is this" into a small bag of numbers the R3F
 * layer reads once at mount. No React, no three imports — pure, so it can be
 * reasoned about and unit-tested on its own.
 *
 * THE RULE: the jewellery itself is never dropped a tier. Only the effects
 * around it move — DPR, environment-map resolution, the diamond's
 * transmission pass, the cosmetic fill lights, the pointer tilt. LOW still
 * renders a correct, well-lit ring; it just costs a fraction of the fragments.
 */

export type QualityTier = "high" | "medium" | "low";

export type QualityPreset = {
  tier: QualityTier;
  /** [min, max] device-pixel-ratio clamp for the canvas. */
  dpr: [number, number];
  /** drei <Environment> cube-map resolution. */
  envResolution: number;
  /** How many of the four lightformers to keep; the rest are cosmetic fill. */
  lightformers: number;
  /** MSAA on the default framebuffer. */
  antialias: boolean;
  /** Render the diamond with a real transmission pass (expensive; HIGH only). */
  stoneTransmission: boolean;
  /** Double-side the stone's facets — only worth it with transmission on. */
  stoneDoubleSided: boolean;
  /** Allow the damped pointer-tilt on the piece (desktop pointers only anyway). */
  pointerTilt: boolean;
};

const PRESETS: Record<QualityTier, QualityPreset> = {
  high: {
    tier: "high",
    dpr: [1, 1.8],
    envResolution: 256,
    lightformers: 4,
    antialias: true,
    stoneTransmission: true,
    stoneDoubleSided: true,
    pointerTilt: true,
  },
  medium: {
    tier: "medium",
    dpr: [1, 1.5],
    envResolution: 128,
    lightformers: 3,
    antialias: true,
    stoneTransmission: false,
    stoneDoubleSided: false,
    pointerTilt: true,
  },
  low: {
    tier: "low",
    dpr: [1, 1.25],
    envResolution: 64,
    lightformers: 2,
    antialias: false,
    stoneTransmission: false,
    stoneDoubleSided: false,
    pointerTilt: false,
  },
};

export function getQualityPreset(tier: QualityTier): QualityPreset {
  return PRESETS[tier];
}

type NavigatorLike = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/** Best-effort unmasked GPU string. Cheap, wrapped, thrown away immediately. */
function readRenderer(): string {
  if (typeof document === "undefined") return "";
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return "";
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = ext
      ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
      : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return name.toLowerCase();
  } catch {
    return "";
  }
}

/**
 * Resolve a tier from device signals. Conservative by design: anything
 * ambiguous lands at MEDIUM, and a coarse pointer (phone / most tablets)
 * can never reach HIGH. Client-only — SSR assumes HIGH and this re-resolves
 * on mount, before the canvas (which is itself client-only) ever renders.
 */
const TIERS: readonly QualityTier[] = ["high", "medium", "low"];

/** Manual override for QA: `?quality=low` on the URL, or
 *  `localStorage.heroQuality = "medium"`. Returns null when unset/invalid. */
function readOverride(): QualityTier | null {
  if (typeof window === "undefined") return null;
  try {
    const fromUrl = new URLSearchParams(window.location.search)
      .get("quality")
      ?.toLowerCase();
    const fromStore = window.localStorage
      ?.getItem("heroQuality")
      ?.toLowerCase();
    const pick = fromUrl || fromStore || "";
    return (TIERS as readonly string[]).includes(pick)
      ? (pick as QualityTier)
      : null;
  } catch {
    return null;
  }
}

export function detectQualityTier(): QualityTier {
  if (typeof window === "undefined") return "high";

  const override = readOverride();
  if (override) return override;

  const nav = navigator as NavigatorLike;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.matchMedia("(max-width: 767px)").matches;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  const saveData = Boolean(nav.connection?.saveData);
  const renderer = readRenderer();

  // 3 = high, 2 = medium, 1 = low.
  let score = 3;
  if (coarse || narrow) score = 2; // phones / tablets cap at medium
  if (cores <= 4) score -= 1;
  if (memory <= 4) score -= 1;
  if (/(mali-4|mali-t|adreno [1-4]\d\d|powervr|apple a[789]|apple a10|sgx)/.test(renderer)) {
    score -= 1; // known-slow or ageing mobile GPUs
  }
  if (/(swiftshader|llvmpipe|software|basic render)/.test(renderer)) score = 1; // no real GPU
  if (saveData) score = 1;

  if (score >= 3) return "high";
  if (score === 2) return "medium";
  return "low";
}
