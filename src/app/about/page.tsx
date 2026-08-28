import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import FeatureRow from "@/components/sections/FeatureRow";
import Timeline from "@/components/sections/Timeline";
import ValueGrid from "@/components/sections/ValueGrid";
import Section from "@/components/sections/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Quote from "@/components/sections/Quote";
import CTABand from "@/components/sections/CTABand";
import { lifestyleAssets } from "@/data/assets";
import { PROCESS_STEPS, VALUES, CERTIFICATIONS } from "@/data/house";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of Vasundhara Diamond Roofs — three generations of the same workshop floor, and the hand-setting process behind every piece.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Twenty-Five Years"
        title="A craft passed down, not manufactured."
        intro="Twenty-five years ago, a whole new world came about — one that offered the promise of beauty and glittering tales."
      />

      <FeatureRow
        eyebrow="The Founder"
        title="A road that was seldom, if ever, travelled."
        description="Vasundhara was borne from the spirited dream of our Founder and Visionary, Ms. Vasundhara Kasaraneni — the genesis of the passion and determination of a woman who chose a road few travelled back then. Joined and backed by her sister, Neha Anumolu, and later the second generation of the family, the house grew stronger with every passing year."
        media={lifestyleAssets.founder}
        divider={false}
        reverse
      />

      <Timeline />
      <ValueGrid items={VALUES} />

      {/* Craftsmanship, folded in from the former standalone route. */}
      <Section id="craft">
        <div className="mb-14">
          <SectionHeading
            eyebrow="Craftsmanship"
            title="Four stages, none of them automated."
            intro="From the first sketch to the final polish, a Vasundhara piece passes through the same hands the entire way."
          />
        </div>
      </Section>

      {PROCESS_STEPS.map((step, index) => (
        <FeatureRow
          key={step.step}
          eyebrow={`${step.step} — ${step.title}`}
          title={step.summary}
          description={step.detail}
          media={step.media}
          reverse={index % 2 === 1}
          divider={index !== 0}
        />
      ))}

      <ValueGrid items={CERTIFICATIONS} />

      {/* The brand's own words. The named-designer quote that stood here was
          invented — replace this with a real, attributable one when the
          client supplies it. */}
      <Quote
        text="Ours is a tale fuelled with passion, intent, and above all, unbridled love."
        name="Vasundhara"
        role="A Tale of the Unseen"
      />

      <CTABand />
    </>
  );
}
