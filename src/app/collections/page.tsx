import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import SignatureCollections from "@/components/landing/SignatureCollections";
import FeatureRow from "@/components/sections/FeatureRow";
import ProductShowcase from "@/components/products/ProductShowcase";
import CTABand from "@/components/sections/CTABand";
import { COLLECTIONS, collectionHref } from "@/data/collections";
import { SIGNATURE_PIECES } from "@/data/products";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore the Vasundhara Diamond Roofs collections — Wedding, Occasion, Daily, Baby and Cocktail — each designed and set in our own workshop.",
};

/**
 * TWO WAYS IN, AND THEY ARE NOT THE SAME LIST.
 *
 * Signature Collections is the heritage cut — four houses answering to four
 * courts. COLLECTIONS below is the practical cut — wedding, occasion,
 * daily, baby, cocktail — organised by the life the jewellery is for. A
 * visitor arrives with one of those two questions in mind, and the page
 * answers the romantic one first because that is the one the hero's
 * "Explore the Collection" was promising.
 *
 * The heritage band moved here off the landing page, which had grown four
 * separate card grids; see the note in src/app/page.tsx. This is where four
 * collection cards ARE the page rather than a detour from it.
 */
export default function CollectionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="The Collections"
        title="Diamonds for every chapter."
        intro="Organized by the life the jewellery is for, not the counter it sits in. Select a category to see how it's built."
      />

      <SignatureCollections />

      {COLLECTIONS.map((collection, index) => (
        <FeatureRow
          key={collection.slug}
          id={collection.slug}
          eyebrow={collection.name}
          title={collection.tagline}
          description={collection.description}
          media={collection.media}
          reverse={index % 2 === 1}
          divider={index !== 0}
          cta={
            collection.href
              ? { href: collectionHref(collection), label: `Visit ${collection.name}` }
              : { href: "/contact", label: "Enquire About This Collection" }
          }
        />
      ))}

      <ProductShowcase
        products={SIGNATURE_PIECES}
        eyebrow="Signature Pieces"
        title="A few things we're proud of."
        intro="Not a catalogue — a handful of commissions that show what the workshop can do when it is given room."
      />
      <CTABand />
    </>
  );
}
