import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Section from "@/components/sections/Section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Legal" title="Privacy Policy" />
      <Section spacing="tight" className="pt-0">
        <div className="type-body max-w-[var(--container-prose)] text-muted">
          <p className="mb-4 font-semibold text-text">
            Placeholder — replace with a real, counsel-reviewed policy before launch.
          </p>
          <p>
            This page will describe what information Vasundhara Diamond Roofs collects
            through this site (such as details submitted via the contact and appointment
            forms), how it is used, how long it is kept, and how a visitor can request
            access to or deletion of their data.
          </p>
        </div>
      </Section>
    </>
  );
}
