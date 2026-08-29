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
import collectionAssets from "@/data/collectionAssets.json";
import { img } from "@/data/assets";
import Media from "@/components/ui/Media";
import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";

export default function CollectionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="The Collections"
        title="Diamonds for every chapter."
        intro="Organized by the life the jewellery is for, not the counter it sits in. Select a category to see how it's built."
      />

      <SignatureCollections />

      {collectionAssets && collectionAssets.length > 0 && (
        <section className="bg-surface py-[var(--spacing-section)]">
          <Container>
            <Reveal className="mb-10 flex flex-col gap-3 text-center items-center">
              <span className="type-label text-accent">Exclusive Showcase</span>
              <h2 className="type-h2 text-text">New Collection Arrivals</h2>
              <p className="type-body text-muted max-w-lg">
                Freshly curated commissions and opening ceremony pieces straight from the workshop.
              </p>
            </Reveal>

            <RevealGroup className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
              {collectionAssets.map((item, idx) => (
                <div key={idx} className="overflow-hidden rounded-sm border border-border bg-background p-3 shadow-sm">
                  <Media
                    asset={img(item.src, item.alt || "Collection image")}
                    ratio="portrait"
                    sizes="gridThree"
                    treatment="warm"
                    className="transition-transform duration-500 hover:scale-105"
                  />
                  <span className="type-meta mt-3 block text-center text-muted truncate">
                    {item.alt.replace(/_/g, " ").replace(".jpg", "")}
                  </span>
                </div>
              ))}
            </RevealGroup>
          </Container>
        </section>
      )}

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
