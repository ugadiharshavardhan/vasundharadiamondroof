import type { Metadata } from "next";
import OurBrandStory from "@/components/brand/OurBrandStory";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Our Story — Our Brand & Sovereign Seal",
  description:
    "The sacred geometry and story behind the Vasundhara Diamond Roofs emblem — warrior courage, master Indian craftsmanship, four foundational pillars, and the ancient tally mark.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F7E5D8]">
      {/* Dedicated Brand Story & Skiper6 HoverMember Experience */}
      <OurBrandStory />

      {/* House Call to Action */}
      <CTABand />
    </main>
  );
}
