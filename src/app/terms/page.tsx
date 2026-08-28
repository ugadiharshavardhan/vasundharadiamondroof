import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Section from "@/components/sections/Section";

export const metadata: Metadata = {
  title: "Terms of Use",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageIntro eyebrow="Legal" title="Terms of Use" />
      <Section spacing="tight" className="pt-0">
        <div className="type-body max-w-[var(--container-prose)] text-muted">
          <p className="mb-4 font-semibold text-text">
            Placeholder — replace with real, counsel-reviewed terms before launch.
          </p>
          <p>
            This page will set out the terms for using vasundharadiamondroofs.in —
            acceptable use of the site, intellectual property in its photography and
            content, and the limits of what&rsquo;s stated here versus what&rsquo;s
            confirmed in person or in writing at the showroom.
          </p>
        </div>
      </Section>
    </>
  );
}
