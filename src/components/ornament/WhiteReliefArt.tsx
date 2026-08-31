"use client";

import { cn } from "@/lib/utils";

interface WhiteReliefArtProps {
  className?: string;
  variant?: "tree-left" | "tree-right" | "tree-pair" | "temple-arch" | "lotus-canopy";
  opacity?: number;
}

/**
 * WhiteReliefArt — Inspired by traditional Indian palace stone and plaster bas-relief carvings.
 * Renders delicate, embossed ivory/white sculptural botanical trees, temple foliage, and archways
 * for landing page backgrounds with 3D depth and subtle highlights.
 */
export default function WhiteReliefArt({
  className,
  variant = "tree-left",
  opacity = 0.85,
}: WhiteReliefArtProps) {
  if (variant === "tree-pair") {
    return (
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-0 overflow-hidden select-none",
          className,
        )}
        style={{ opacity }}
        aria-hidden="true"
      >
        <div className="absolute -left-10 md:-left-4 top-0 h-[110%] w-[42%] max-w-[500px]">
          <WhiteReliefTree direction="left" />
        </div>
        <div className="absolute -right-10 md:-right-4 top-0 h-[110%] w-[42%] max-w-[500px]">
          <WhiteReliefTree direction="right" />
        </div>
      </div>
    );
  }

  if (variant === "tree-right") {
    return (
      <div
        className={cn(
          "pointer-events-none absolute -right-10 md:-right-4 top-0 h-[110%] w-[46%] max-w-[540px] z-0 overflow-hidden select-none",
          className,
        )}
        style={{ opacity }}
        aria-hidden="true"
      >
        <WhiteReliefTree direction="right" />
      </div>
    );
  }

  if (variant === "temple-arch") {
    return (
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none",
          className,
        )}
        style={{ opacity }}
        aria-hidden="true"
      >
        <WhiteReliefTempleArch />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "pointer-events-none absolute -left-10 md:-left-4 top-0 h-[110%] w-[46%] max-w-[540px] z-0 overflow-hidden select-none",
        className,
      )}
      style={{ opacity }}
      aria-hidden="true"
    >
      <WhiteReliefTree direction="left" />
    </div>
  );
}

/**
 * Botanical Heritage Tree in Embossed White Bas-Relief
 */
function WhiteReliefTree({ direction = "left" }: { direction?: "left" | "right" }) {
  const isRight = direction === "right";

  return (
    <svg
      viewBox="0 0 500 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "h-full w-full object-contain [filter:drop-shadow(2px_3px_5px_rgba(160,115,61,0.09))_drop-shadow(-1px_-1px_1px_rgba(255,255,255,0.95))]",
        isRight && "-scale-x-100"
      )}
    >
      <defs>
        {/* Soft 3D White Embossed Gradients */}
        <linearGradient id="embossBranch" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#f7eee2" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ebd9c3" stopOpacity="0.6" />
        </linearGradient>

        <linearGradient id="embossPetal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#fcf6ec" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ecdac5" stopOpacity="0.5" />
        </linearGradient>

        <radialGradient id="clusterGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#f6ecdd" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#e8d5bf" stopOpacity="0.3" />
        </radialGradient>
      </defs>

      {/* Main Trunk & Gracefully Arching Branches */}
      <g stroke="url(#embossBranch)" strokeLinecap="round" strokeLinejoin="round">
        {/* Trunk Base */}
        <path
          d="M20 680 C 40 600, 60 520, 85 450 C 110 380, 145 320, 190 260"
          strokeWidth="12"
          opacity="0.85"
        />
        <path
          d="M20 680 C 40 600, 60 520, 85 450 C 110 380, 145 320, 190 260"
          stroke="#ffffff"
          strokeWidth="3"
          strokeDasharray="18 10"
          opacity="0.9"
        />

        {/* Lower Left Branch */}
        <path d="M75 480 C 40 460, 15 420, 10 360" strokeWidth="7" opacity="0.8" />
        <path d="M25 430 C 5 410, 0 370, 5 330" strokeWidth="4.5" opacity="0.75" />

        {/* Mid Left Branch */}
        <path d="M110 380 C 70 340, 45 280, 55 210" strokeWidth="8" opacity="0.8" />
        <path d="M75 310 C 45 280, 30 230, 40 170" strokeWidth="5" opacity="0.75" />

        {/* Upper Left Branch */}
        <path d="M150 290 C 120 220, 110 150, 140 80" strokeWidth="7" opacity="0.8" />
        <path d="M130 200 C 95 160, 90 100, 115 40" strokeWidth="4.5" opacity="0.75" />

        {/* Upper Center / Right Canopy Branches */}
        <path d="M190 260 C 230 190, 290 140, 370 110" strokeWidth="8" opacity="0.8" />
        <path d="M240 210 C 290 170, 350 140, 420 130" strokeWidth="5.5" opacity="0.75" />
        <path d="M270 240 C 330 220, 390 210, 460 220" strokeWidth="6" opacity="0.75" />
        <path d="M220 270 C 290 290, 360 310, 430 350" strokeWidth="6.5" opacity="0.8" />
        <path d="M180 320 C 240 370, 310 410, 380 470" strokeWidth="7" opacity="0.8" />
        <path d="M140 370 C 190 440, 250 500, 310 560" strokeWidth="6" opacity="0.75" />
      </g>

      {/* Radiating Sculptured Pine / Kadamba Fan Foliage Clusters (as in reference Image 1) */}
      <g>
        {/* Cluster 1 (Top Left) */}
        <FoliageCluster x={140} y={80} scale={1.2} />
        <FoliageCluster x={115} y={40} scale={0.9} />
        <FoliageCluster x={70} y={100} scale={1.05} />

        {/* Cluster 2 (Mid Left) */}
        <FoliageCluster x={55} y={210} scale={1.3} />
        <FoliageCluster x={40} y={170} scale={1.0} />
        <FoliageCluster x={15} y={260} scale={0.95} />

        {/* Cluster 3 (Lower Left) */}
        <FoliageCluster x={10} y={360} scale={1.25} />
        <FoliageCluster x={5} y={330} scale={0.9} />
        <FoliageCluster x={30} y={440} scale={1.1} />

        {/* Cluster 4 (Top Center & Right Canopy) */}
        <FoliageCluster x={370} y={110} scale={1.4} />
        <FoliageCluster x={420} y={130} scale={1.15} />
        <FoliageCluster x={300} y={90} scale={1.1} />
        <FoliageCluster x={460} y={220} scale={1.35} />
        <FoliageCluster x={380} y={210} scale={1.05} />

        {/* Cluster 5 (Mid Right) */}
        <FoliageCluster x={430} y={350} scale={1.3} />
        <FoliageCluster x={470} y={310} scale={1.0} />

        {/* Cluster 6 (Lower Right) */}
        <FoliageCluster x={380} y={470} scale={1.25} />
        <FoliageCluster x={310} y={560} scale={1.1} />
      </g>
    </svg>
  );
}

/**
 * Individual Sculpted Fan / Rosette Foliage Element
 */
function FoliageCluster({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const petals = 12;
  const radius = 34 * scale;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Central Radiating Petal Discs */}
      <circle cx="0" cy="0" r={radius * 0.95} fill="url(#clusterGlow)" opacity="0.85" />
      <circle cx="0" cy="0" r={radius * 0.55} fill="#ffffff" opacity="0.9" />
      <circle cx="0" cy="0" r={radius * 0.22} fill="#ebd9c3" opacity="0.8" />

      {/* Radiating Fan Rays / Embossed Petals */}
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (i * 360) / petals;
        return (
          <g key={i} transform={`rotate(${angle})`}>
            {/* Scalloped Fan Petal */}
            <path
              d={`M0 0 C ${-4 * scale} ${-radius * 0.5}, ${-7 * scale} ${-radius * 0.85}, 0 ${-radius} C ${7 * scale} ${-radius * 0.85}, ${4 * scale} ${-radius * 0.5}, 0 0 Z`}
              fill="url(#embossPetal)"
              stroke="#ffffff"
              strokeWidth="0.8"
              opacity="0.85"
            />
            {/* Fine Center Line Highlight */}
            <line
              x1="0"
              y1="0"
              x2="0"
              y2={-radius * 0.9}
              stroke="#ffffff"
              strokeWidth="0.9"
              opacity="0.9"
            />
          </g>
        );
      })}

      {/* Outer Fine Scallop Ring */}
      <circle
        cx="0"
        cy="0"
        r={radius}
        stroke="#ffffff"
        strokeWidth="1"
        strokeDasharray="4 3"
        opacity="0.75"
        fill="none"
      />
    </g>
  );
}

/**
 * Temple Archway with Embossed White Pilasters & Pillars
 */
function WhiteReliefTempleArch() {
  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full object-contain [filter:drop-shadow(1px_2px_4px_rgba(160,115,61,0.08))_drop-shadow(-1px_-1px_1px_rgba(255,255,255,0.9))]"
    >
      <defs>
        <linearGradient id="archWhiteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#faf0e4" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#eedbc5" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* Grand Indian Temple Gopuram / Arch Silhouette */}
      <g stroke="url(#archWhiteGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer Arch */}
        <path
          d="M160 580 V 280 C 160 160, 260 80, 400 60 C 540 80, 640 160, 640 280 V 580"
          strokeWidth="3.5"
          opacity="0.8"
        />

        {/* Inner Foil Scallops (Cusped Arch) */}
        <path
          d="M200 580 V 300 C 200 240, 240 210, 280 200 C 320 180, 360 150, 400 110 C 440 150, 480 180, 520 200 C 560 210, 600 240, 600 300 V 580"
          strokeWidth="2.5"
          opacity="0.85"
        />

        {/* Keystone Lotus Medallion */}
        <circle cx="400" cy="85" r="18" fill="#ffffff" opacity="0.9" />
        <circle cx="400" cy="85" r="10" stroke="url(#archWhiteGrad)" strokeWidth="1.5" />

        {/* Left Column Capitals & Fluting */}
        <path d="M140 280 H 220" strokeWidth="3" />
        <path d="M175 300 V 580" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.7" />
        <path d="M185 300 V 580" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.7" />

        {/* Right Column Capitals & Fluting */}
        <path d="M580 280 H 660" strokeWidth="3" />
        <path d="M615 300 V 580" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.7" />
        <path d="M625 300 V 580" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.7" />
      </g>
    </svg>
  );
}
