import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import StoryGrid from "@/components/stories/StoryGrid";
import Quote from "@/components/sections/Quote";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Notes from the Vasundhara workshop — the craft behind the pieces, the motifs we draw from, and the families who wear them.",
};

export default function StoriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Stories"
        title="Notes from the workshop."
        intro="Longer reads about the craft, the motifs we borrow from, and the families whose pieces we've been trusted with."
      />

      <StoryGrid />

      <Quote
        text="Every piece that leaves here has a second life we never see. That's the part of the job I think about most."
        name="Arvind Rao"
        role="Head Designer"
        surface="surface"
      />

      <CTABand />
    </>
  );
}
