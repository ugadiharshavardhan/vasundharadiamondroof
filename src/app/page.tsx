import HomeHero from "@/components/hero/HomeHero";
import Button from "@/components/ui/Button";
import RoyalGalleryParallax from "@/components/landing/RoyalGalleryParallax";
import OurTale from "@/components/landing/OurTale";
import Craftsmanship from "@/components/landing/Craftsmanship";
import TheCourt from "@/components/landing/TheCourt";
import RoyalArchive from "@/components/landing/RoyalArchive";
import Experience from "@/components/landing/Experience";
import WornAcrossGenerations from "@/components/landing/WornAcrossGenerations";
import TheReach from "@/components/landing/TheReach";
import { heroAssets, img } from "@/data/assets";
import driveAssets from "@/data/driveAssets.json";

import GalleryTeaser from "@/components/landing/GalleryTeaser";

export default function HomePage() {
  return (
    <>
      <HomeHero
        eyebrow="Vasundhara"
        title={"Countless Tales\nof Precious"}
        intro="Every piece tells a story of artistry, passed down through generations."
        videoSrc="/videos/1st.mp4"
        media={img("/images/drive/VD 12.03.25_96762 copy.jpg", "A bride wearing a complete Vasundhara bridal suite with lotus")}
        actions={
          <>
            <Button href="/collections" variant="primary">
              Explore the Collection
            </Button>
            <Button href="/about" variant="link">
              Discover Our Story
            </Button>
          </>
        }
      />

      <RoyalGalleryParallax />
      <OurTale />
      <Craftsmanship />
      <TheCourt />
      <RoyalArchive />
      <Experience />
      <WornAcrossGenerations />
      <GalleryTeaser />
    </>
  );
}

