import Hero from "@/components/hero/Hero";
import Button from "@/components/ui/Button";
import HouseOfVasundhara from "@/components/landing/HouseOfVasundhara";
import OurTale from "@/components/landing/OurTale";
import HeritageTimeline from "@/components/landing/HeritageTimeline";
import Craftsmanship from "@/components/landing/Craftsmanship";
import RoyalArchive from "@/components/landing/RoyalArchive";
import WornAcrossGenerations from "@/components/landing/WornAcrossGenerations";
import Gallery from "@/components/landing/Gallery";
import { heroAssets } from "@/data/assets";

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Vasundhara"
        title={"Countless Tales\nof Precious"}
        media={heroAssets.homePrimary}
        ground="night"
        art="peacock"
        actions={
          <>
            <Button href="/collections" variant="primary" inverse>
              Explore the Collection
            </Button>
            <Button href="/about" variant="link" inverse>
              Discover Our Story
            </Button>
          </>
        }
      />

      <HouseOfVasundhara />
      <OurTale />
      <HeritageTimeline />
      <Craftsmanship />
      <RoyalArchive />
      <WornAcrossGenerations />
      <Gallery />
    </>
  );
}
