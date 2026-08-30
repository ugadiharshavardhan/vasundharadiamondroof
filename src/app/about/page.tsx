import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import FeatureRow from "@/components/sections/FeatureRow";
import Timeline from "@/components/sections/Timeline";
import ValueGrid from "@/components/sections/ValueGrid";
import Section from "@/components/sections/Section";
import Quote from "@/components/sections/Quote";
import CTABand from "@/components/sections/CTABand";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import ClipReveal from "@/components/motion/ClipReveal";
import CountUp from "@/components/motion/CountUp";
import { lifestyleAssets, craftAssets } from "@/data/assets";
import { VALUES, CERTIFICATIONS } from "@/data/house";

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
        frame
      />

      <Section className="overflow-hidden" spacing="tight">
        <Reveal>
          <ClipReveal direction="bottom" className="block" innerClassName="block">
            <Parallax distance={80} scale={1.12}>
              <Media
                asset={lifestyleAssets.founder}
                ratio="wide"
                sizes="full"
                treatment="warm"
              />
            </Parallax>
          </ClipReveal>
          <p className="type-meta mt-4 text-muted">{lifestyleAssets.founder.alt}</p>
        </Reveal>
      </Section>

      <FeatureRow
        eyebrow="The Founder"
        title="A road that was seldom, if ever, travelled."
        description="Vasundhara was borne from the spirited dream of our Founder and Visionary, Ms. Vasundhara Kasaraneni — the genesis of the passion and determination of a woman who chose a road few travelled back then. Joined and backed by her sister, Neha Anumolu, and later the second generation of the family, the house grew stronger with every passing year."
        media={lifestyleAssets.founder}
        divider={false}
        reverse
      />

      <Container>
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="type-h2 text-text">
            <CountUp to={25} /> years, in five chapters.
          </h2>
        </Reveal>
      </Container>

      <Timeline />
      <ValueGrid items={VALUES} variant="spotlight" />

      <FeatureRow
        eyebrow="Craftsmanship"
        title="Four stages, none of them automated."
        description="From the first sketch to the final polish, a Vasundhara piece passes through the same hands the entire way. See how a jewel comes to life."
        media={craftAssets.setting}
        cta={{ href: "/craftsmanship", label: "Inside the workshop" }}
        divider
      />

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
