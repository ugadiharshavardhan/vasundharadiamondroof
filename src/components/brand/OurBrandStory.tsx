"use client";

import React from "react";
import Container from "@/components/ui/Container";
import { HoverMember, type BrandMemberItem } from "@/components/v1/skiper6";

export default function OurBrandStory() {
  // 6 Logo Items using the updated peach-theme images from public/ourstory/ with matching titles and descriptions from the PDF
  const brandMembers: BrandMemberItem[] = [
    {
      id: "crest",
      name: "THE CREST",
      role: "Sovereign Shield & Heritage",
      image: "/ourstory/Screenshot 2026-09-01 152256.png",
      tags: ["STRONG", "MAJESTIC", "AUTHORITY", "LEGACY"],
      description:
        "The sovereign shield silhouette anchors the house's majestic authority and supreme legacy in luxury jewellery, safeguarding South Indian artisanal traditions across generations.",
    },
    {
      id: "cross-belt",
      name: "THE CROSS BELT",
      role: "The Royal Warrior Sash",
      image: "/ourstory/Screenshot 2026-09-01 152253.png",
      tags: ["COURAGEOUS", "PROTECTION", "ROYAL WARRIOR", "LEADERSHIP"],
      description:
        "Inspired by the ceremonial royal warrior sash, honoring visionary founder Ms. Vasundhara Kasaraneni who fearlessly pioneered a road seldom travelled in high jewellery.",
    },
    {
      id: "exclusive-craft",
      name: "EXCLUSIVE CRAFT",
      role: "The Kalgi & Indian Plumes",
      image: "/ourstory/Screenshot 2026-09-01 152249.png",
      tags: ["PRECIOUS", "TIMELESS", "INDIAN AESTHETIC", "EUPHORIA"],
      description:
        "Crowning finials inspired by royal Kalgi plumes and temple jaali scrolls, celebrating prosperity, joyous euphoria, and master hand-carved nakshi craftsmanship.",
    },
    {
      id: "pillars",
      name: "PILLARS OF BRAND VALUES",
      role: "The Four Foundations",
      image: "/ourstory/Screenshot 2026-09-01 152245.png",
      tags: ["LUXURY", "LEGACY", "TRUST", "EXPERTISE"],
      description:
        "Four architectural columns embodying the immovable pillars of the house: uncompromised Luxury, three generations of family Legacy, sacred patron Trust, and master diamond setting Expertise.",
    },
    {
      id: "tally-assemble",
      name: "THE FORM ASSEMBLES",
      role: "Ancient Counting & Countless Tales",
      image: "/ourstory/Screenshot 2026-09-01 152240.png",
      tags: ["ANCIENT COUNTING SYSTEM", "COUNTLESS TALES"],
      description:
        "The four pillars intersected by the diagonal warrior belt form the ancient tally mark — the geometric origin of our house motto: 'Countless Tales of Precious'.",
    },
    {
      id: "sovereign-seal",
      name: "THE SOVEREIGN SEAL",
      role: "The Unified Brand Identity",
      image: "/ourstory/Screenshot 2026-09-01 152310.png",
      tags: ["SOVEREIGN SEAL", "VASUNDHARA", "COUNTLESS TALES"],
      description:
        "The complete sovereign seal synthesizing royal warrior courage, classical Indian ornamentation, architectural column integrity, and the ancient tally of timeless heirlooms.",
    },
  ];

  return (
    <section
      id="brand"
      className="relative w-full pt-32 sm:pt-36 md:pt-40 pb-16 sm:pb-24 flex flex-col justify-center overflow-hidden bg-[#F6DFCE] bg-[url('/backgrounds/ourstory-theme-bg.png')] bg-repeat bg-[length:420px_auto]"
    >
      {/* Enhanced Bright Floral Jaali Pattern Overlay for Clear Background Visibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40 mix-blend-multiply bg-[radial-gradient(circle_at_center,transparent_0%,rgba(235,190,160,0.3)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(230,175,140,0.35)_0%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(230,175,140,0.35)_0%,transparent_70%)] blur-2xl"
      />

      <Container className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Seamlessly blended Skiper UI Hover members component */}
        <HoverMember
          teamMembers={brandMembers}
          defaultName="VASUNDHARA"
          textColor="#B75438"
          hoverTextColor="#D93829"
          cursorColor="#B75438"
        />
      </Container>
    </section>
  );
}
