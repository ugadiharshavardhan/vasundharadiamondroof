import type { Metadata } from "next";
import Hero from "@/components/hero/Hero";
import Button from "@/components/ui/Button";
import Section from "@/components/sections/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureRow from "@/components/sections/FeatureRow";
import WeddingTriptych from "@/components/wedding/WeddingTriptych";
import RevealGroup from "@/components/motion/RevealGroup";
import Quote from "@/components/sections/Quote";
import CTABand from "@/components/sections/CTABand";
import { heroAssets, craftAssets } from "@/data/assets";

export const metadata: Metadata = {
  title: "Wedding",
  description:
    "Bridal diamond sets from Vasundhara Diamond Roofs — complete suites designed, set and finished by hand for the wedding table and the generations after it.",
};

const CONSULTATION_STEPS = [
  {
    step: "01",
    title: "The First Conversation",
    description:
      "We sit down with the family — not just the bride — to understand the ceremonies, the outfits, and what needs to be worn more than once.",
  },
  {
    step: "02",
    title: "Sketch & Sizing",
    description:
      "Every suite is drawn by hand before a single stone is bought, and fitted to the wearer rather than to a standard size chart.",
  },
  {
    step: "03",
    title: "The Build",
    description:
      "A bridal suite takes months, not weeks. You are welcome at the bench to see it as it comes together.",
  },
  {
    step: "04",
    title: "Handover",
    description:
      "Certification, hallmarking and a fitting — and a standing invitation to bring the set back for cleaning, for as long as it exists.",
  },
];

export default function WeddingPage() {
  return (
    <>
      <Hero
        eyebrow="The Bridal Edit"
        title="Built for one wedding. Worn for generations."
        intro="A Vasundhara bridal suite is commissioned, not bought off a counter — designed around the family that will wear it."
        media={heroAssets.wedding}
        actions={
          <Button href="/contact" variant="primary" inverse>
            Book a Bridal Consultation
          </Button>
        }
      />

      <Section spacing="tight" className="pt-16 md:pt-24">
        <SectionHeading
          eyebrow="Commissions"
          title="Three chapters of the same day."
          intro="Most of what leaves our workshop for a wedding was drawn for one family and will never be made again in the same form."
        />
      </Section>

      <WeddingTriptych />

      <FeatureRow
        eyebrow="At the Bench"
        title="Months of work you're welcome to watch."
        description="Bridal commissions are the longest work we do. Families are invited into the workshop while the set is being made — it is, after all, being built for them."
        media={craftAssets.setting}
        reverse
      />

      <Section surface="surface">
        <div className="mb-14">
          <SectionHeading
            eyebrow="How It Works"
            title="From first conversation to handover."
          />
        </div>
        <RevealGroup
          as="ol"
          className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CONSULTATION_STEPS.map((item) => (
            <li key={item.step}>
              <span className="font-display text-3xl text-accent">{item.step}</span>
              <h3 className="type-h3 mt-3 text-text">{item.title}</h3>
              <p className="type-small mt-2 text-muted">{item.description}</p>
            </li>
          ))}
        </RevealGroup>
      </Section>

      <Quote
        text="They asked what my mother wore before they asked what I wanted. That's when I knew we'd come to the right people."
        name="Aditi & family"
        role="Bridal commission, 2024"
      />

      <CTABand title="Bridal commissions book months ahead. Start the conversation early." />
    </>
  );
}
