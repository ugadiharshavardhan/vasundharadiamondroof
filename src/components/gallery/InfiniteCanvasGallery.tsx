"use client";

import { useState, useMemo, useRef, useEffect, useCallback, type CSSProperties } from "react";
import { useMotionValue, motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Lightbox from "@/components/ui/Lightbox";
import GalleryGrid from "@/components/landing/GalleryGrid";

export type GalleryImage = {
  src: string;
  srcSet?: string;
  alt: string;
  category?: "royal" | "summer";
};

export interface InfiniteCanvasGalleryProps {
  royal: { src: string; alt: string }[];
  summer: { src: string; alt: string }[];
  className?: string;
  initialFilter?: "all" | "royal" | "summer";
  density?: number;
  imageWidth?: number;
  imageHeight?: number;
  rounded?: number;
  dragSpeed?: number;
  driftAmount?: number;
  friction?: number;
  backgroundColor?: string;
  style?: CSSProperties;
}

// ---- Deterministic PRNG Infrastructure (OriginKit) --------------------------

function hash3(cx: number, cy: number, cz: number, salt: number): number {
  let h = (cx | 0) * 0x8da6b343;
  h ^= Math.imul(cy | 0, 0xd8163841);
  h ^= Math.imul(cz | 0, 0xcb1ab31f);
  h ^= salt | 0;
  h ^= h >>> 16;
  h = Math.imul(h, 0x7feb352d);
  h ^= h >>> 15;
  h = Math.imul(h, 0x846ca68b);
  h ^= h >>> 16;
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

type Tile = {
  wx: number;
  wy: number;
  cx: number;
  cy: number;
  slot: number;
  octave: number;
  imgIdx: number;
  w: number;
  h: number;
  rot: number;
  bakedScale: number;
};

const PX_PER_UNIT = 6;
const CELL_SIZE = 110;
const MAX_RANGE = 20;

export default function InfiniteCanvasGallery({
  royal,
  summer,
  className,
  initialFilter = "all",
  density = 5,
  imageWidth = 240,
  imageHeight = 310,
  rounded = 4,
  dragSpeed = 22,
  driftAmount = 14,
  friction = 9,
  backgroundColor = "#150e0a",
  style,
}: InfiniteCanvasGalleryProps) {
  const [filter, setFilter] = useState<"all" | "royal" | "summer">(initialFilter);
  const [viewMode, setViewMode] = useState<"canvas" | "grid">("canvas");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentZoomDisplay, setCurrentZoomDisplay] = useState(1);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const outerWrapperRef = useRef<HTMLDivElement | null>(null);

  // Filter active images
  const activeImages: GalleryImage[] = useMemo(() => {
    if (filter === "royal") {
      return royal.map((r) => ({ ...r, category: "royal" }));
    }
    if (filter === "summer") {
      return summer.map((s) => ({ ...s, category: "summer" }));
    }
    return [
      ...royal.map((r) => ({ ...r, category: "royal" as const })),
      ...summer.map((s) => ({ ...s, category: "summer" as const })),
    ];
  }, [filter, royal, summer]);

  // Keep a ref to activeImages for the frame loop / tile generation
  const activeImagesRef = useRef(activeImages);
  useEffect(() => {
    activeImagesRef.current = activeImages;
  }, [activeImages]);

  // OriginKit clamped values
  const safeDensity = Math.max(1, Math.min(15, Math.floor(density || 5)));
  const safeImageWidth = Math.max(60, Math.min(1200, imageWidth || 240));
  const safeImageHeight = Math.max(60, Math.min(1200, imageHeight || 310));
  const safeRounded = Math.max(0, Math.min(20, rounded ?? 4));
  const safeDragSpeed = Math.max(0.1, Math.min(5, (dragSpeed || 20) / 20));
  const safeDriftAmount = Math.max(0, Math.min(30, driftAmount ?? 14));
  const safeFriction = 1 - (Math.max(1, Math.min(20, friction ?? 9)) / 20) * 0.3;

  // Motion Values for Canvas Physics
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const camX = useMotionValue(0);
  const camY = useMotionValue(0);
  const velX = useMotionValue(0);
  const velY = useMotionValue(0);

  const targetLogZoom = useMotionValue(0);
  const logZoom = useMotionValue(0);
  const velLogZoom = useMotionValue(0);

  const driftTX = useMotionValue(0);
  const driftTY = useMotionValue(0);
  const driftX = useMotionValue(0);
  const driftY = useMotionValue(0);

  // Subcell placement configuration
  const subN = Math.max(1, Math.ceil(Math.sqrt(safeDensity)));
  const subSize = CELL_SIZE / subN;
  const SUBCELL_INNER_PAD = 0.12;
  const effectivePerCell = Math.min(safeDensity, subN * subN);

  const SCALE_MIN = 0.55;
  const SCALE_MAX = 1.45;

  const generateCell = useMemo(() => {
    return (gx: number, gy: number, octave: number): Tile[] => {
      const seed = hash3(gx, gy, octave | 0, 0x9e3779b1);
      const rand = mulberry32(seed);

      const totalSubs = subN * subN;
      const subs = new Array<number>(totalSubs);
      for (let i = 0; i < totalSubs; i++) subs[i] = i;
      for (let i = totalSubs - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = subs[i];
        subs[i] = subs[j];
        subs[j] = tmp;
      }

      const tiles: Tile[] = [];
      const count = Math.min(effectivePerCell, totalSubs);
      const pad = subSize * SUBCELL_INNER_PAD;
      const innerRange = Math.max(0, subSize - pad * 2);

      const cellX0 = gx * CELL_SIZE;
      const cellY0 = gy * CELL_SIZE;

      const wWorld = safeImageWidth / PX_PER_UNIT;
      const hWorld = safeImageHeight / PX_PER_UNIT;
      const currentList = activeImagesRef.current;
      const imagesCount = currentList.length;

      for (let slot = 0; slot < count; slot++) {
        const subIdx = subs[slot];
        const sx = subIdx % subN;
        const sy = Math.floor(subIdx / subN);

        const wx = cellX0 + sx * subSize + pad + rand() * innerRange;
        const wy = cellY0 + sy * subSize + pad + rand() * innerRange;
        const bakedScale = SCALE_MIN + rand() * (SCALE_MAX - SCALE_MIN);

        // Small subtle rotation for editorial organic layout (-2.5 to +2.5 deg)
        const rot = (rand() - 0.5) * 5;

        const imgIdx = imagesCount > 0 ? Math.floor(rand() * imagesCount) % imagesCount : 0;

        tiles.push({
          wx,
          wy,
          cx: gx,
          cy: gy,
          slot,
          octave,
          imgIdx,
          w: wWorld,
          h: hWorld,
          rot,
          bakedScale,
        });
      }

      return tiles;
    };
  }, [safeImageWidth, safeImageHeight, subN, subSize, effectivePerCell]);

  // Main Canvas Render Loop with DOM Pooling
  useEffect(() => {
    if (viewMode !== "canvas") return;

    const scene = sceneRef.current;
    const container = containerRef.current;
    if (!scene || !container) return;

    let cW = container.clientWidth || 900;
    let cH = container.clientHeight || 650;

    const ro = new ResizeObserver(() => {
      if (container) {
        cW = container.clientWidth || cW;
        cH = container.clientHeight || cH;
      }
    });
    ro.observe(container);

    const layerPools = new Map<
      number,
      {
        tileEls: Map<string, HTMLDivElement>;
        imgEls: Map<string, HTMLImageElement>;
        plateEls: Map<string, HTMLDivElement>;
      }
    >();

    const getPool = (octave: number) => {
      let pool = layerPools.get(octave);
      if (!pool) {
        pool = { tileEls: new Map(), imgEls: new Map(), plateEls: new Map() };
        layerPools.set(octave, pool);
      }
      return pool;
    };

    const disposeLayer = (octave: number) => {
      const pool = layerPools.get(octave);
      if (!pool) return;
      pool.tileEls.forEach((el) => {
        if (el.parentNode === scene) scene.removeChild(el);
      });
      pool.tileEls.clear();
      pool.imgEls.clear();
      pool.plateEls.clear();
      layerPools.delete(octave);
    };

    const disposeAllLayers = () => {
      Array.from(layerPools.keys()).forEach(disposeLayer);
    };

    const removeTile = (octave: number, key: string) => {
      const pool = layerPools.get(octave);
      if (!pool) return;
      const el = pool.tileEls.get(key);
      if (el && el.parentNode === scene) scene.removeChild(el);
      pool.tileEls.delete(key);
      pool.imgEls.delete(key);
      pool.plateEls.delete(key);
    };

    const ensureTile = (t: Tile): HTMLDivElement => {
      const pool = getPool(t.octave);
      const key = `${t.cx},${t.cy},${t.slot}`;
      let el = pool.tileEls.get(key);

      const images = activeImagesRef.current;
      const imgData = images[t.imgIdx] || images[0];

      if (!el) {
        el = document.createElement("div");
        el.className = "infinite-canvas-tile group";
        el.style.position = "absolute";
        el.style.left = "50%";
        el.style.top = "50%";
        el.style.transformOrigin = "0 0";
        el.style.willChange = "transform, opacity";
        el.style.pointerEvents = "auto";
        el.style.cursor = "pointer";
        el.dataset.tileKey = key;
        el.dataset.imgIdx = String(t.imgIdx);

        // Card frame with gold-tinted glow and border
        const plate = document.createElement("div");
        plate.style.width = "100%";
        plate.style.height = "100%";
        plate.style.position = "relative";
        plate.style.overflow = "hidden";
        plate.style.boxShadow =
          "0 18px 40px -10px rgba(0,0,0,0.7), 0 0 0 1px rgba(216, 171, 104, 0.2), inset 0 0 20px rgba(0,0,0,0.3)";
        plate.style.background = "#201611";
        plate.style.transition = "box-shadow 0.3s ease, border-color 0.3s ease";

        const img = document.createElement("img");
        img.src = imgData?.src || "";
        if (imgData?.srcSet) img.srcset = imgData.srcSet;
        img.alt = imgData?.alt || "Vasundhara Jewellery Archive";
        img.draggable = false;
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "cover";
        img.style.display = "block";
        img.style.pointerEvents = "none";
        img.style.userSelect = "none";
        img.style.filter = "saturate(1.05) contrast(1.02)";

        plate.appendChild(img);
        el.appendChild(plate);
        scene.appendChild(el);

        pool.tileEls.set(key, el);
        pool.imgEls.set(key, img);
        pool.plateEls.set(key, plate);
      } else {
        // Update image src if dataset changed
        const currentSrc = pool.imgEls.get(key)?.src;
        if (imgData && currentSrc && !currentSrc.includes(encodeURI(imgData.src))) {
          const img = pool.imgEls.get(key);
          if (img) {
            img.src = imgData.src;
            img.alt = imgData.alt || "";
          }
          el.dataset.imgIdx = String(t.imgIdx);
        }
      }
      return el;
    };

    const projectLayer = (
      octave: number,
      layerScale: number,
      layerAlpha: number,
      layerZBase: number,
      cx: number,
      cy: number,
    ) => {
      const pool = getPool(octave);
      const camCellX = Math.floor(cx / CELL_SIZE);
      const camCellY = Math.floor(cy / CELL_SIZE);

      const worldHalfX = cW / 2 / (PX_PER_UNIT * layerScale);
      const worldHalfY = cH / 2 / (PX_PER_UNIT * layerScale);
      const rangeX = Math.min(MAX_RANGE, Math.ceil(worldHalfX / CELL_SIZE) + 1);
      const rangeY = Math.min(MAX_RANGE, Math.ceil(worldHalfY / CELL_SIZE) + 1);

      const visibleKeys = new Set<string>();
      const tilesThisFrame: Tile[] = [];

      for (let dy = -rangeY; dy <= rangeY; dy++) {
        for (let dx = -rangeX; dx <= rangeX; dx++) {
          const tiles = generateCell(camCellX + dx, camCellY + dy, octave);
          for (let i = 0; i < tiles.length; i++) {
            tilesThisFrame.push(tiles[i]);
          }
        }
      }

      const orderKeys: string[] = new Array(tilesThisFrame.length);
      const orderScale: number[] = new Array(tilesThisFrame.length);

      for (let i = 0; i < tilesThisFrame.length; i++) {
        const t = tilesThisFrame[i];
        const key = `${t.cx},${t.cy},${t.slot}`;
        visibleKeys.add(key);

        const dxPx = (t.wx - cx) * layerScale * PX_PER_UNIT;
        const dyPx = (t.wy - cy) * layerScale * PX_PER_UNIT;
        const s = t.bakedScale * layerScale;

        const el = ensureTile(t);
        const img = pool.imgEls.get(key);
        const plate = pool.plateEls.get(key);

        const wPx = t.w * PX_PER_UNIT;
        const hPx = t.h * PX_PER_UNIT;

        el.style.transform = `translate3d(${dxPx}px, ${dyPx}px, 0) scale(${s}) rotate(${t.rot}deg) translate(${-wPx / 2}px, ${-hPx / 2}px)`;
        el.style.width = `${wPx}px`;
        el.style.height = `${hPx}px`;
        el.style.opacity = String(layerAlpha);

        if (img && plate) {
          const radiusPx = (safeRounded / 20) * (Math.min(wPx, hPx) / 2);
          img.style.borderRadius = `${radiusPx}px`;
          plate.style.borderRadius = `${radiusPx}px`;
        }

        orderKeys[i] = key;
        orderScale[i] = t.bakedScale;
      }

      for (const key of Array.from(pool.tileEls.keys())) {
        if (!visibleKeys.has(key)) removeTile(octave, key);
      }

      const idxs = orderKeys.map((_, i) => i);
      idxs.sort((a, b) => orderScale[a] - orderScale[b]);
      for (let k = 0; k < idxs.length; k++) {
        const el = pool.tileEls.get(orderKeys[idxs[k]]);
        if (el) el.style.zIndex = String(layerZBase + k);
      }
    };

    let lastOctaves: Set<number> = new Set();

    const project = () => {
      const cx = camX.get();
      const cy = camY.get();
      const lz = logZoom.get();

      const octave = Math.floor(lz);
      const frac = lz - octave;

      const scaleCurrent = Math.pow(2, frac);
      const scaleNext = Math.pow(2, frac - 1);

      const alphaCurrent = 1 - frac;
      const alphaNext = frac;

      const zBaseCurrent = 0;
      const zBaseNext = 100000;

      projectLayer(octave, scaleCurrent, alphaCurrent, zBaseCurrent, cx, cy);
      projectLayer(octave + 1, scaleNext, alphaNext, zBaseNext, cx, cy);

      const nowOctaves = new Set<number>([octave, octave + 1]);
      for (const o of Array.from(lastOctaves)) {
        if (!nowOctaves.has(o)) disposeLayer(o);
      }
      for (const o of Array.from(layerPools.keys())) {
        if (!nowOctaves.has(o)) disposeLayer(o);
      }
      lastOctaves = nowOctaves;
    };

    project();

    let raf = 0;
    let frameCount = 0;

    const loop = () => {
      // 1) Apply XY velocity with friction damping
      const tx = targetX.get() + velX.get();
      const ty = targetY.get() + velY.get();
      targetX.set(tx);
      targetY.set(ty);
      velX.set(velX.get() * safeFriction);
      velY.set(velY.get() * safeFriction);

      const vlz = velLogZoom.get();
      if (vlz !== 0) {
        targetLogZoom.set(targetLogZoom.get() + vlz);
        velLogZoom.set(vlz * safeFriction);
      }

      // 2) Parallax ambient drift
      driftX.set(lerp(driftX.get(), driftTX.get() * safeDriftAmount, 0.08));
      driftY.set(lerp(driftY.get(), driftTY.get() * safeDriftAmount, 0.08));

      // 3) Smooth camera interpolation
      camX.set(lerp(camX.get(), targetX.get() + driftX.get(), 0.18));
      camY.set(lerp(camY.get(), targetY.get() + driftY.get(), 0.18));
      logZoom.set(lerp(logZoom.get(), targetLogZoom.get(), 0.18));

      project();

      frameCount++;
      if (frameCount % 10 === 0) {
        // Update human readable zoom factor for UI
        const effectiveZoom = Math.pow(2, logZoom.get());
        setCurrentZoomDisplay(Math.round(effectiveZoom * 100) / 100);
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      disposeAllLayers();
    };
  }, [
    viewMode,
    generateCell,
    safeFriction,
    safeDriftAmount,
    safeRounded,
    camX,
    camY,
    logZoom,
    targetX,
    targetY,
    targetLogZoom,
    velX,
    velY,
    velLogZoom,
    driftX,
    driftY,
    driftTX,
    driftTY,
  ]);

  // Input & Pointer Event Listeners
  useEffect(() => {
    if (viewMode !== "canvas") return;

    const el = containerRef.current;
    if (!el) return;

    let dragging = false;
    let startPX = 0;
    let startPY = 0;
    let lastPX = 0;
    let lastPY = 0;
    let lastT = 0;
    let pid: number | null = null;
    let clickedTileIdx: number | null = null;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      pid = e.pointerId;
      startPX = e.clientX;
      startPY = e.clientY;
      lastPX = e.clientX;
      lastPY = e.clientY;
      lastT = e.timeStamp;

      // Check if user clicked directly on a tile
      const target = e.target as HTMLElement;
      const tileEl = target.closest(".infinite-canvas-tile") as HTMLElement | null;
      if (tileEl && tileEl.dataset.imgIdx !== undefined) {
        clickedTileIdx = parseInt(tileEl.dataset.imgIdx, 10);
      } else {
        clickedTileIdx = null;
      }

      try {
        el.setPointerCapture(e.pointerId);
      } catch {}
      el.style.cursor = "grabbing";
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      driftTX.set(Math.max(-1, Math.min(1, nx)));
      driftTY.set(Math.max(-1, Math.min(1, ny)));

      if (!dragging || e.pointerId !== pid) return;

      const dpx = e.clientX - lastPX;
      const dpy = e.clientY - lastPY;

      const lz = logZoom.get();
      const frac = lz - Math.floor(lz);
      const effScale = (1 - frac) * Math.pow(2, frac) + frac * Math.pow(2, frac - 1);
      const dWorldX = (-dpx / (PX_PER_UNIT * effScale)) * safeDragSpeed;
      const dWorldY = (-dpy / (PX_PER_UNIT * effScale)) * safeDragSpeed;

      targetX.set(targetX.get() + dWorldX);
      targetY.set(targetY.get() + dWorldY);

      const dt = Math.max(1, e.timeStamp - lastT);
      const k = 16 / dt;
      velX.set(dWorldX * k);
      velY.set(dWorldY * k);

      lastPX = e.clientX;
      lastPY = e.clientY;
      lastT = e.timeStamp;
    };

    const onUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pid) return;
      dragging = false;
      pid = null;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {}
      el.style.cursor = "grab";

      // Detect click vs drag (threshold < 6px movement)
      const dist = Math.hypot(e.clientX - startPX, e.clientY - startPY);
      if (dist < 6 && clickedTileIdx !== null && !isNaN(clickedTileIdx)) {
        setLightboxIndex(clickedTileIdx);
        setLightboxOpen(true);
      }
      clickedTileIdx = null;
    };

    const onCancel = (e: PointerEvent) => onUp(e);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= 400;
      const step = -delta * 0.0015 * safeDragSpeed;
      velLogZoom.set(velLogZoom.get() + step);
    };

    const onLeave = () => {
      driftTX.set(0);
      driftTY.set(0);
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onCancel);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerleave", onLeave);

    el.style.cursor = "grab";

    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onCancel);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [
    viewMode,
    safeDragSpeed,
    targetX,
    targetY,
    velX,
    velY,
    velLogZoom,
    logZoom,
    driftTX,
    driftTY,
  ]);

  // Zoom Controls Handlers
  const handleZoomIn = useCallback(() => {
    velLogZoom.set(velLogZoom.get() + 0.4);
  }, [velLogZoom]);

  const handleZoomOut = useCallback(() => {
    velLogZoom.set(velLogZoom.get() - 0.4);
  }, [velLogZoom]);

  const handleResetCamera = useCallback(() => {
    targetX.set(0);
    targetY.set(0);
    targetLogZoom.set(0);
    velX.set(0);
    velY.set(0);
    velLogZoom.set(0);
  }, [targetX, targetY, targetLogZoom, velX, velY, velLogZoom]);

  const toggleFullscreen = useCallback(() => {
    if (!outerWrapperRef.current) return;
    if (!document.fullscreenElement) {
      outerWrapperRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  // Listen to fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  return (
    <div
      ref={outerWrapperRef}
      className={cn(
        "relative flex flex-col w-full overflow-hidden transition-all duration-300",
        isFullscreen ? "fixed inset-0 z-[999] bg-[#0c0806]" : "rounded-2xl border border-[var(--color-border)] shadow-2xl",
        className,
      )}
      style={{ backgroundColor }}
    >
      {/* Luxury Header & Control Bar */}
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-4 border-b border-[color-mix(in_srgb,var(--color-brand-gold)_20%,transparent)] bg-[color-mix(in_srgb,#18110d_92%,transparent)] px-4 py-3 backdrop-blur-md md:px-6">
        {/* Category Filters */}
        <div className="flex items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-brand-gold)_25%,transparent)] bg-[rgba(30,20,15,0.6)] p-1">
          {(
            [
              { id: "all", label: "All Archive" },
              { id: "royal", label: "Royal Heritage" },
              { id: "summer", label: "Summer Jewels" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-full px-3.5 py-1 text-xs font-medium tracking-wide uppercase transition-all duration-200",
                filter === item.id
                  ? "bg-[var(--color-brand-gold)] text-[#18110d] shadow-sm font-semibold"
                  : "text-[var(--color-brand-ivory)]/70 hover:text-[var(--color-brand-ivory)] hover:bg-white/5",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* View Switcher & Action Tools */}
        <div className="flex items-center gap-2.5">
          {/* Mode Switcher: Infinite Canvas vs Editorial Grid */}
          <div className="flex items-center gap-1 rounded-full border border-[color-mix(in_srgb,var(--color-brand-gold)_25%,transparent)] bg-[rgba(30,20,15,0.6)] p-1">
            <button
              type="button"
              onClick={() => setViewMode("canvas")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs tracking-wider uppercase transition-all",
                viewMode === "canvas"
                  ? "bg-[var(--color-brand-gold)] text-[#18110d] font-semibold"
                  : "text-[var(--color-brand-ivory)]/70 hover:text-[var(--color-brand-ivory)]",
              )}
              title="OriginKit Infinite Canvas View"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              <span>Infinite Canvas</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs tracking-wider uppercase transition-all",
                viewMode === "grid"
                  ? "bg-[var(--color-brand-gold)] text-[#18110d] font-semibold"
                  : "text-[var(--color-brand-ivory)]/70 hover:text-[var(--color-brand-ivory)]",
              )}
              title="Editorial Grid View"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span>Editorial Grid</span>
            </button>
          </div>

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-[color-mix(in_srgb,var(--color-brand-gold)_30%,transparent)] bg-[rgba(30,20,15,0.7)] text-[var(--color-brand-gold-leaf)] transition-colors hover:border-[var(--color-brand-gold)] hover:bg-[var(--color-brand-gold)] hover:text-[#18110d]"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === "canvas" ? (
        <div
          ref={containerRef}
          className="relative w-full h-[70vh] min-h-[580px] lg:h-[82vh] overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing"
          style={{ ...style }}
        >
          {/* Subtle Ambient Background Gradient */}
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, rgba(183, 138, 76, 0.15), transparent 70%), radial-gradient(circle at 20% 80%, rgba(166, 58, 84, 0.1), transparent 50%)",
            }}
          />

          {/* Infinity Canvas Scene Container */}
          <div ref={sceneRef} className="absolute inset-0 z-10 will-change-transform" />

          {/* Floating Luxury HUD Controls on Canvas */}
          <div className="absolute bottom-5 right-5 z-30 flex flex-col gap-2 rounded-2xl border border-[color-mix(in_srgb,var(--color-brand-gold)_30%,transparent)] bg-[rgba(20,13,9,0.85)] p-1.5 shadow-2xl backdrop-blur-md">
            <button
              type="button"
              onClick={handleZoomIn}
              className="flex items-center justify-center w-9 h-9 rounded-xl text-[var(--color-brand-gold-leaf)] transition-colors hover:bg-[var(--color-brand-gold)] hover:text-[#18110d]"
              title="Zoom In"
              aria-label="Zoom In"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <div className="h-px w-full bg-[color-mix(in_srgb,var(--color-brand-gold)_20%,transparent)]" />
            <button
              type="button"
              onClick={handleZoomOut}
              className="flex items-center justify-center w-9 h-9 rounded-xl text-[var(--color-brand-gold-leaf)] transition-colors hover:bg-[var(--color-brand-gold)] hover:text-[#18110d]"
              title="Zoom Out"
              aria-label="Zoom Out"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <div className="h-px w-full bg-[color-mix(in_srgb,var(--color-brand-gold)_20%,transparent)]" />
            <button
              type="button"
              onClick={handleResetCamera}
              className="flex items-center justify-center w-9 h-9 rounded-xl text-[var(--color-brand-gold-leaf)] transition-colors hover:bg-[var(--color-brand-gold)] hover:text-[#18110d]"
              title="Reset View"
              aria-label="Reset View"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>

          {/* Interactive Hint Badge */}
          <div className="pointer-events-none absolute bottom-5 left-5 z-30 hidden sm:flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--color-brand-gold)_25%,transparent)] bg-[rgba(20,13,9,0.75)] px-4 py-1.5 text-xs text-[var(--color-brand-gold-leaf)] backdrop-blur-md">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-brand-gold)] animate-pulse" />
            <span>Drag to navigate &bull; Scroll or pinch to zoom &bull; Click piece to inspect</span>
          </div>
        </div>
      ) : (
        <div className="relative z-10 bg-surface p-6 md:p-10">
          <GalleryGrid royal={royal} summer={summer} />
        </div>
      )}

      {/* Lightbox for High-Resolution Piece Inspection */}
      <Lightbox
        open={lightboxOpen}
        index={lightboxIndex}
        items={activeImages}
        onClose={() => setLightboxOpen(false)}
        onIndex={setLightboxIndex}
      />
    </div>
  );
}
