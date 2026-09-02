"use client";

import React from "react";
import Skiper30 from "@/components/v1/skiper30";
import WhiteReliefArt from "@/components/ornament/WhiteReliefArt";

/**
 * Curated high-resolution jewellery photography extracted from
 * the downloaded Google Drive archive of Vasundhara Diamond Roofs.
 */
const CURATED_PARALLAX_IMAGES: string[] = [
  // Column 1 — Regal Chokers & Masterpieces
  "/images/drive/VD 12.03.25_96666 copy.jpg",
  "/images/drive/VD 12.03.25_97137 copy.jpg",
  "/images/drive/VD 12.03.25_97252 copy.jpg",
  "/images/drive/VD 12.03.25_97816R.jpg",

  // Column 2 — Bridal Splendour & Uncut Polki
  "/images/drive/VD 12.03.25_96762 copy.jpg",
  "/images/drive/VD 12.03.25_97267 copy.jpg",
  "/images/drive/VD 12.03.25_97380 copy.jpg",
  "/images/drive/VD 12.03.25_97756R.jpg",

  // Column 3 — Generations & Master Solitaires
  "/images/drive/VD 12.03.25_96696 copy.jpg",
  "/images/drive/VD 12.03.25_97102 copy.jpg",
  "/images/drive/VD 12.03.25_97460 copy.jpg",
  "/images/drive/VD 12.03.25_97834R.jpg",

  // Column 4 — Groom Regalia & Atelier Benchwork
  "/images/drive/VD 12.03.25_96819 copy.jpg",
  "/images/drive/VD 12.03.25_97274 copy.jpg",
  "/images/drive/VD 12.03.25_97591R.jpg",
  "/images/drive/VD 12.03.25_98031R.jpg",
];

export default function RoyalGalleryParallax() {
  return (
    <section
      id="living-archive"
      aria-label="Vasundhara Visual Chronicle"
      className="relative scroll-mt-24 overflow-hidden bg-[#f9f5ea] border-t border-[rgba(216,165,70,0.25)]"
    >
      {/* 3D Embossed White Botanical Bas-Relief Accents */}
      <WhiteReliefArt variant="tree-left" opacity={0.35} />
      <WhiteReliefArt variant="tree-right" opacity={0.35} />

      {/* Skiper30 Oliver Parallax Core Engine with Smooth Spring Motion */}
      <Skiper30
        images={CURATED_PARALLAX_IMAGES}
        eyebrow="LIVING ARCHIVE & VISUAL CHRONICLE"
        title="A Tapestry of Royal Heirlooms"
        description="A continuous flowing visual continuum of timeless heirlooms, master craftsmanship, and sovereign jewellery creations passed down across generations."
      />
    </section>
  );
}
