import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Gallery from "@/components/landing/Gallery";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "The Archive Gallery",
  description:
    "Royal heritage ornaments, summer jewellery and archival craftsmanship from the House of Vasundhara.",
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="The Gallery"
        title="A closer look at the archive."
        intro="Royal heritage pieces, lighter summer jewellery, and studies from the bench — the full collection, at leisure."
        frame
      />
      <Gallery />
      <CTABand />
    </>
  );
}
