import type { Metadata, Viewport } from "next";
import LegacyUnveiledHero from "@/components/hero/LegacyUnveiledHero";
import CraftStory from "@/components/landing/CraftStory";

export const metadata: Metadata = {
  title: "The Legacy Unveiled",
  description:
    "The Art of Timeless Beauty — jewellery shaped by heritage, refined for the present.",
};

// The chamber's muted wine, so mobile browser chrome continues the hero
// rather than banding a warm-brown edge against it.
export const viewport: Viewport = {
  themeColor: "#331d24",
};

export default function LandingPage() {
  return (
    <>
      <LegacyUnveiledHero />
      <CraftStory />
    </>
  );
}
