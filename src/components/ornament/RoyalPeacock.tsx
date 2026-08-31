"use client";

import { cn } from "@/lib/utils";

interface RoyalPeacockProps {
  className?: string;
  direction?: "left" | "right";
  size?: number | string;
  glow?: boolean;
}

/**
 * RoyalPeacock — Inspired by Meenakshi temple royal palace architecture and heritage wedding artwork.
 * Features antique gold filigree linework with delicate ruby / rani red jewel accents along the
 * crown crest tips, wing tiers, tail eyes, and plumage ends.
 */
export default function RoyalPeacock({
  className,
  direction = "left",
  size,
  glow = true,
}: RoyalPeacockProps) {
  const isRight = direction === "right";

  return (
    <div
      className={cn(
        "relative inline-block select-none pointer-events-none transition-transform duration-300",
        isRight && "-scale-x-100",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 280 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "w-full h-full drop-shadow-[0_4px_12px_rgba(183,138,76,0.25)]",
          glow && "[filter:drop-shadow(0_2px_8px_rgba(166,58,84,0.3))_drop-shadow(0_4px_16px_rgba(183,138,76,0.35))]"
        )}
      >
        <defs>
          {/* Antique Gold Gradients */}
          <linearGradient id="goldLinear" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3e0be" />
            <stop offset="45%" stopColor="#cda158" />
            <stop offset="85%" stopColor="#9a7032" />
            <stop offset="100%" stopColor="#6e4d1f" />
          </linearGradient>

          <linearGradient id="goldShine" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fff2dc" />
            <stop offset="50%" stopColor="#dfb76c" />
            <stop offset="100%" stopColor="#a37633" />
          </linearGradient>

          {/* Royal Ruby Red Accents Gradient for Plume & Feather Ends */}
          <linearGradient id="rubyRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d94b68" />
            <stop offset="60%" stopColor="#a62c45" />
            <stop offset="100%" stopColor="#6e1528" />
          </linearGradient>

          <radialGradient id="rubyGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef5374" />
            <stop offset="70%" stopColor="#b32442" />
            <stop offset="100%" stopColor="#7a1429" />
          </radialGradient>
        </defs>

        {/* -------------------------------------------------------------
            1. BACKGROUND TAIL TRAIN & SWEEPING PLUMES
           ------------------------------------------------------------- */}
        <g id="tail-train" opacity="0.95">
          {/* Feather Stems */}
          <path d="M130 200 C 170 240, 220 290, 240 380" stroke="url(#goldLinear)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M125 210 C 155 260, 190 320, 205 410" stroke="url(#goldLinear)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M120 220 C 140 270, 160 340, 165 425" stroke="url(#goldLinear)" strokeWidth="2" strokeLinecap="round" />
          <path d="M115 230 C 125 285, 130 355, 125 435" stroke="url(#goldLinear)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M110 240 C 105 295, 95 365, 80 430" stroke="url(#goldLinear)" strokeWidth="1.8" strokeLinecap="round" />

          {/* Sweeping Plume Curves with Ruby Red Ends */}
          {/* Outer Plume 1 */}
          <path
            d="M200 310 C 235 320, 260 340, 265 375 C 268 395, 245 405, 230 395 C 215 385, 210 360, 220 340 Z"
            fill="url(#goldShine)"
            stroke="url(#goldLinear)"
            strokeWidth="1.5"
          />
          {/* Red Jewel Tip on Outer Plume 1 */}
          <path
            d="M245 355 C 265 365, 268 385, 260 392 C 252 398, 240 390, 235 378 Z"
            fill="url(#rubyRed)"
          />

          {/* Outer Plume 2 */}
          <path
            d="M175 340 C 205 355, 225 380, 228 410 C 228 425, 210 432, 196 422 C 185 412, 185 390, 192 370 Z"
            fill="url(#goldShine)"
            stroke="url(#goldLinear)"
            strokeWidth="1.5"
          />
          {/* Red Jewel Tip on Outer Plume 2 */}
          <path
            d="M210 388 C 226 398, 228 416, 218 424 C 210 428, 200 420, 198 408 Z"
            fill="url(#rubyRed)"
          />

          {/* Center Plume 3 */}
          <path
            d="M140 355 C 165 375, 178 405, 178 430 C 175 442, 158 445, 148 436 C 138 425, 140 405, 148 385 Z"
            fill="url(#goldShine)"
            stroke="url(#goldLinear)"
            strokeWidth="1.5"
          />
          {/* Red Jewel Tip on Center Plume 3 */}
          <path
            d="M165 405 C 176 416, 176 432, 166 438 C 158 440, 152 432, 152 422 Z"
            fill="url(#rubyRed)"
          />

          {/* Inner Plume 4 */}
          <path
            d="M110 365 C 125 390, 132 418, 128 440 C 122 448, 108 448, 102 438 C 96 425, 100 405, 108 390 Z"
            fill="url(#goldShine)"
            stroke="url(#goldLinear)"
            strokeWidth="1.5"
          />
          {/* Red Jewel Tip on Inner Plume 4 */}
          <path
            d="M122 416 C 129 426, 127 440, 118 444 C 112 444, 107 438, 108 428 Z"
            fill="url(#rubyRed)"
          />

          {/* Inner Plume 5 */}
          <path
            d="M85 360 C 88 385, 85 412, 75 432 C 68 438, 55 435, 52 424 C 50 410, 60 395, 72 380 Z"
            fill="url(#goldShine)"
            stroke="url(#goldLinear)"
            strokeWidth="1.5"
          />
          {/* Red Jewel Tip on Inner Plume 5 */}
          <path
            d="M80 405 C 84 416, 78 430, 68 434 C 62 432, 58 425, 60 416 Z"
            fill="url(#rubyRed)"
          />

          {/* Peacock Feather Eyes (Ocelli) - Gold rings with Ruby Red jewel centers */}
          {/* Eye 1 */}
          <g transform="translate(235, 360) rotate(25)">
            <ellipse cx="0" cy="0" rx="14" ry="18" fill="url(#goldLinear)" stroke="#523812" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="9" ry="12" fill="url(#rubyRed)" />
            <circle cx="0" cy="-2" r="4" fill="#ffd98f" />
            <circle cx="0" cy="-2" r="2" fill="#2b1406" />
          </g>

          {/* Eye 2 */}
          <g transform="translate(195, 388) rotate(15)">
            <ellipse cx="0" cy="0" rx="13" ry="17" fill="url(#goldLinear)" stroke="#523812" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="8.5" ry="11" fill="url(#rubyRed)" />
            <circle cx="0" cy="-2" r="3.5" fill="#ffd98f" />
            <circle cx="0" cy="-2" r="1.8" fill="#2b1406" />
          </g>

          {/* Eye 3 */}
          <g transform="translate(155, 405) rotate(4)">
            <ellipse cx="0" cy="0" rx="12" ry="16" fill="url(#goldLinear)" stroke="#523812" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="7.5" ry="10" fill="url(#rubyRed)" />
            <circle cx="0" cy="-2" r="3" fill="#ffd98f" />
            <circle cx="0" cy="-2" r="1.5" fill="#2b1406" />
          </g>

          {/* Eye 4 */}
          <g transform="translate(112, 410) rotate(-10)">
            <ellipse cx="0" cy="0" rx="11" ry="15" fill="url(#goldLinear)" stroke="#523812" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="7" ry="9.5" fill="url(#rubyRed)" />
            <circle cx="0" cy="-2" r="2.8" fill="#ffd98f" />
            <circle cx="0" cy="-2" r="1.4" fill="#2b1406" />
          </g>

          {/* Eye 5 */}
          <g transform="translate(68, 400) rotate(-22)">
            <ellipse cx="0" cy="0" rx="10" ry="14" fill="url(#goldLinear)" stroke="#523812" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="6.5" ry="9" fill="url(#rubyRed)" />
            <circle cx="0" cy="-2" r="2.5" fill="#ffd98f" />
            <circle cx="0" cy="-2" r="1.2" fill="#2b1406" />
          </g>
        </g>

        {/* -------------------------------------------------------------
            2. PEACOCK MAIN BODY & WINGS (Layered Gold with Ruby Scallops)
           ------------------------------------------------------------- */}
        <g id="body-and-wings">
          {/* Main Body Silhouette */}
          <path
            d="M65 140 C 62 170, 70 210, 95 240 C 115 265, 145 270, 160 250 C 172 232, 168 190, 142 165 C 122 145, 105 130, 95 105 C 88 88, 86 65, 82 45 C 80 40, 75 38, 70 42 C 60 52, 54 75, 58 98 C 62 112, 65 126, 65 140 Z"
            fill="url(#goldLinear)"
            stroke="#5c3f15"
            strokeWidth="1.5"
          />

          {/* Chest & Neck Ruby Scales */}
          <path d="M68 95 Q 76 100 84 95" stroke="url(#rubyRed)" strokeWidth="2" strokeLinecap="round" />
          <path d="M67 110 Q 77 116 87 110" stroke="url(#rubyRed)" strokeWidth="2" strokeLinecap="round" />
          <path d="M69 125 Q 81 132 93 125" stroke="url(#rubyRed)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M72 142 Q 86 150 100 142" stroke="url(#rubyRed)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M78 160 Q 94 170 110 160" stroke="url(#rubyRed)" strokeWidth="2.4" strokeLinecap="round" />

          {/* Wing Tier 1 (Base Layer - Gold with Ruby Scalloped Edges) */}
          <path
            d="M95 200 C 120 200, 155 210, 180 240 C 160 265, 130 275, 105 255 Z"
            fill="url(#goldShine)"
            stroke="#6e4d1f"
            strokeWidth="1.5"
          />
          {/* Ruby Edge Accents on Tier 1 */}
          <path
            d="M130 245 C 145 252, 165 250, 178 240 C 168 255, 150 262, 130 258 Z"
            fill="url(#rubyRed)"
          />

          {/* Wing Tier 2 (Middle Scallops) */}
          <path
            d="M85 185 C 105 185, 135 195, 155 220 C 140 240, 115 248, 95 230 Z"
            fill="url(#goldLinear)"
            stroke="#5c3f15"
            strokeWidth="1.5"
          />
          {/* Ruby Edge Accents on Tier 2 */}
          <path
            d="M110 225 C 125 232, 142 230, 153 220 C 144 234, 128 238, 110 234 Z"
            fill="url(#rubyRed)"
          />

          {/* Wing Tier 3 (Top Shoulder Feather Fan) */}
          <path
            d="M75 168 C 92 168, 118 175, 132 196 C 120 212, 100 218, 82 204 Z"
            fill="url(#goldShine)"
            stroke="#6e4d1f"
            strokeWidth="1.5"
          />
          {/* Ruby Edge Accents on Tier 3 */}
          <path
            d="M96 202 C 108 208, 122 205, 130 196 C 122 208, 110 212, 96 208 Z"
            fill="url(#rubyRed)"
          />
        </g>

        {/* -------------------------------------------------------------
            3. HEAD, BEAK, EYE & ROYAL CREST (With Ruby Droplet Tips)
           ------------------------------------------------------------- */}
        <g id="head-and-crown">
          {/* Beak - Elegant Gold */}
          <path
            d="M80 43 L 102 48 C 96 52, 88 56, 78 55 Z"
            fill="url(#goldShine)"
            stroke="#523812"
            strokeWidth="1.2"
          />
          <path d="M80 48 L 98 49" stroke="#482e22" strokeWidth="0.8" />

          {/* Royal Almond Eye with Ruby Outline */}
          <ellipse cx="73" cy="50" rx="4.5" ry="3" fill="#ffffff" stroke="url(#rubyRed)" strokeWidth="1" />
          <circle cx="74" cy="50" r="1.8" fill="#1b1008" />
          <circle cx="74.5" cy="49.5" r="0.6" fill="#ffffff" />

          {/* Crown Feathers (3 Royal Plumes with Ruby Red Jewels at Ends) */}
          {/* Plume 1 */}
          <path d="M72 40 C 65 30, 52 24, 42 22" stroke="url(#goldLinear)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="40" cy="22" r="5" fill="url(#rubyGlow)" stroke="url(#goldShine)" strokeWidth="1.2" />

          {/* Plume 2 (Center High) */}
          <path d="M75 38 C 72 24, 66 14, 58 8" stroke="url(#goldLinear)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="56" cy="7" r="6" fill="url(#rubyGlow)" stroke="url(#goldShine)" strokeWidth="1.4" />

          {/* Plume 3 */}
          <path d="M78 39 C 82 25, 88 16, 96 12" stroke="url(#goldLinear)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="98" cy="12" r="5" fill="url(#rubyGlow)" stroke="url(#goldShine)" strokeWidth="1.2" />

          {/* Plume 4 (Rear) */}
          <path d="M74 41 C 60 34, 48 30, 36 32" stroke="url(#goldLinear)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="34" cy="32" r="4.5" fill="url(#rubyGlow)" stroke="url(#goldShine)" strokeWidth="1" />
        </g>

        {/* -------------------------------------------------------------
            4. ORNATE LOTUS PEDESTAL / BASE FLOURISH
           ------------------------------------------------------------- */}
        <g id="lotus-base" transform="translate(60, 260) scale(0.85)">
          {/* Lotus Petal Center */}
          <path
            d="M40 30 C 25 10, 10 25, 0 45 C 18 52, 32 48, 40 30 Z"
            fill="url(#goldShine)"
            stroke="#5c3f15"
            strokeWidth="1.2"
          />
          <path
            d="M15 32 C 10 38, 2 44, 0 45 C 6 47, 18 46, 25 40 Z"
            fill="url(#rubyRed)"
          />

          {/* Lotus Petal Right */}
          <path
            d="M40 30 C 55 10, 70 25, 80 45 C 62 52, 48 48, 40 30 Z"
            fill="url(#goldShine)"
            stroke="#5c3f15"
            strokeWidth="1.2"
          />
          <path
            d="M65 32 C 70 38, 78 44, 80 45 C 74 47, 62 46, 55 40 Z"
            fill="url(#rubyRed)"
          />

          {/* Center Lotus Bud */}
          <path
            d="M40 18 C 32 26, 34 38, 40 46 C 46 38, 48 26, 40 18 Z"
            fill="url(#rubyGlow)"
            stroke="url(#goldShine)"
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
}
