import type { Viewport } from "next";
import LegacyUnveiledHero from "@/components/hero/LegacyUnveiledHero";
import RoyalGalleryParallax from "@/components/landing/RoyalGalleryParallax";
import OurTale from "@/components/landing/OurTale";
import CraftsmanshipVideoScroll from "@/components/landing/CraftsmanshipVideoScroll";
import RoyalArchive from "@/components/landing/RoyalArchive";
import Experience from "@/components/landing/Experience";
import WornAcrossGenerations from "@/components/landing/WornAcrossGenerations";
import GalleryTeaser from "@/components/landing/GalleryTeaser";

// The hero's warm ivory ground, so mobile browser chrome continues it.
export const viewport: Viewport = {
  themeColor: "#f9f5ea",
};

export default function HomePage() {
  return (
    <>
      <LegacyUnveiledHero standalone={false} />

      <RoyalGalleryParallax />
      <OurTale />
      <CraftsmanshipVideoScroll />
      <RoyalArchive />
      <Experience />
      <WornAcrossGenerations />
      <GalleryTeaser />
    </>
  );
}
