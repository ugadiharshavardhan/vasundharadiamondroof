import type { Metadata } from "next";
import PageIntro from "@/components/sections/PageIntro";
import Section from "@/components/sections/Section";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import ClipReveal from "@/components/motion/ClipReveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import CTABand from "@/components/sections/CTABand";
import Ornament from "@/components/ornament/Ornament";
import { VISIT } from "@/data/landing";
import { SHOWROOM, DIRECTIONS_URL } from "@/data/contact";

export const metadata: Metadata = {
  title: "The Experience",
  description:
    "The Vasundhara showroom and private viewing room — some things have to be seen in the hand.",
};

export default function ExperiencePage() {
  const details: { label: string; lines: readonly string[] }[] = [
    { label: "The Showroom", lines: SHOWROOM.addressLines },
    { label: "Hours", lines: SHOWROOM.hoursDetail },
    { label: "Private Viewing", lines: [VISIT.privateViewing] },
  ];

  return (
    <>
      <PageIntro
        eyebrow="The Experience"
        title="Some things have to be seen in the hand."
        intro="The showroom is open six days a week. A private viewing room can be set aside for commissions, bridal suites and archive pieces."
        frame
      />

      {/* Parallax showroom hero */}
      <Section className="overflow-hidden">
        <Container>
          <Reveal>
            <ClipReveal direction="bottom" className="block" innerClassName="block">
              <Parallax distance={70} scale={1.12}>
                <Media asset={VISIT.media} ratio="wide" sizes="full" treatment="warm" />
              </Parallax>
            </ClipReveal>
          </Reveal>
        </Container>
      </Section>

      {/* The three ruled details */}
      <Section surface="surface">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal className="flex flex-col gap-5">
              <span className="type-label text-accent">{VISIT.eyebrow}</span>
              <h2 className="type-h2 text-text">{VISIT.title}</h2>
              <Ornament className="my-2 w-32" size="sm" />
              <p className="type-lead text-muted">{VISIT.body}</p>
            </Reveal>

            <Reveal delay={0.12} className="mt-12">
              <dl className="flex flex-col">
                {details.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid grid-cols-1 gap-2 border-t border-border py-5 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr] sm:gap-6"
                  >
                    <dt className="type-label text-accent">{detail.label}</dt>
                    <dd className="type-small text-muted">
                      {detail.lines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Private viewing — glass invitation */}
      <Section className="overflow-hidden">
        <Container>
          <SpotlightCard className="mx-auto max-w-3xl p-10 md:p-16">
            <div className="flex flex-col items-start gap-6">
              <span className="type-label text-accent">By Appointment</span>
              <h2 className="type-h2 text-text">The room is yours for the hour.</h2>
              <p className="type-lead max-w-xl text-muted">
                Private viewings run outside counter hours. Tell us what you are
                looking for — a bridal suite, a commission, an archive piece —
                and we will have it laid out before you arrive.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                <Button href="/contact" variant="primary">Book a Private Viewing</Button>
                <Button href={DIRECTIONS_URL} variant="link">Get Directions</Button>
              </div>
            </div>
          </SpotlightCard>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
