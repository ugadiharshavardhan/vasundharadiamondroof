import HomeHero from "@/components/hero/HomeHero";
import Button from "@/components/ui/Button";
import HouseOfVasundhara from "@/components/landing/HouseOfVasundhara";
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
        media={img(driveAssets[0]?.src ?? "", driveAssets[0]?.alt ?? "Hero image")}
        actions={
          <>
            <Button href="/collections" variant="primary">
              Explore the Collection
            </Button>
            <Button href="/about" variant="link" className="text-text-inverse">
              Discover Our Story
            </Button>
          </>
        }
      />

      <HouseOfVasundhara />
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
