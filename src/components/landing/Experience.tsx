import Link from "next/link";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import ClipReveal from "@/components/motion/ClipReveal";
import TiltCard from "@/components/motion/TiltCard";
import Ornament from "@/components/ornament/Ornament";
import { VISIT } from "@/data/landing";
import { SHOWROOM, DIRECTIONS_URL } from "@/data/contact";

/**
 * 06 — THE EXPERIENCE.
 */
export default function Experience() {
  const details: { label: string; lines: readonly string[] }[] = [
    { label: "The Showroom", lines: SHOWROOM.addressLines },
    { label: "Hours", lines: SHOWROOM.hoursDetail },
    { label: "Private Viewing", lines: [VISIT.privateViewing] },
  ];

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden bg-[radial-gradient(ellipse_at_bottom_right,#fffbf4_0%,#fbf4e8_50%,#f4e5cf_100%)] py-16 sm:py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(216,165,70,0.08)_0%,transparent_60%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <TiltCard max={5} scale={1.02} className="overflow-hidden">
              <Link href="/experience" className="group block">
                <div className="relative rounded-t-[2.5rem] border-2 border-[var(--color-brand-gold)] bg-surface p-2 shadow-2xl transition-transform duration-300">
                  <ClipReveal direction="bottom" className="block" innerClassName="block">
                    <div className="overflow-hidden rounded-t-[2.2rem]">
                      <Media
                        asset={VISIT.media}
                        ratio="landscape"
                        sizes="half"
                        treatment="warm"
                        className="transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </ClipReveal>
                  {/* Decorative corner stars */}
                  <div className="absolute top-1/2 -left-2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border border-[var(--color-brand-gold)] bg-background" />
                  <div className="absolute top-1/2 -right-2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border border-[var(--color-brand-gold)] bg-background" />
                </div>
              </Link>
            </TiltCard>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <Reveal className="flex flex-col gap-5">
              <span className="type-label text-accent">{VISIT.eyebrow}</span>
              <h2 className="type-h2 text-text">{VISIT.title}</h2>
              <Ornament className="my-2 w-32" size="sm" />
              <p className="type-lead max-w-md text-muted">{VISIT.body}</p>
              <Button href="/experience" variant="link" className="mt-2">
                Discover the experience
              </Button>
            </Reveal>

            <Reveal delay={0.12} className="mt-10">
              <dl className="flex flex-col">
                {details.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid grid-cols-1 gap-2 border-t border-border py-5 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
                  >
                    <dt className="type-label text-accent">{detail.label}</dt>
                    <dd className="type-small text-muted">
                      {detail.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="/contact" variant="primary">
                Book a Private Viewing
              </Button>
              <Button href={DIRECTIONS_URL} variant="link">
                Get Directions
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
