import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import ClipReveal from "@/components/motion/ClipReveal";
import Ornament from "@/components/ornament/Ornament";
import { VISIT } from "@/data/landing";
import { SHOWROOM, DIRECTIONS_URL } from "@/data/contact";

/**
 * 13 — VISIT THE HOUSE.
 *
 * The close, on the teal-night ground the hero opened on — the page ends
 * where it began, which is the whole reason WORLD 01 is used twice and not
 * three times.
 *
 * Address, phone, email and hours are read from src/data/contact.ts rather
 * than restated here. They already appear on /contact and in the footer, and
 * a showroom address that is right in two places and stale in a third is
 * worse than one that is missing.
 */
export default function VisitTheHouse() {
  return (
    <section
      id="visit"
      className="world-jewel scroll-mt-24 py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ClipReveal direction="bottom" className="block" innerClassName="block">
              <Media asset={VISIT.media} ratio="landscape" sizes="half" />
            </ClipReveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal className="flex flex-col gap-5">
              <span className="type-label text-accent">{VISIT.eyebrow}</span>
              <h2 className="type-h2 text-text">{VISIT.title}</h2>
              <Ornament className="my-2 w-32" size="sm" />
              <p className="type-lead text-muted">{VISIT.body}</p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <dl className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <dt className="type-label text-accent">The Showroom</dt>
                  <dd className="type-small text-muted">
                    {SHOWROOM.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    <a
                      href={DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-accent underline underline-offset-4 hover:text-text"
                    >
                      Get directions
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col gap-2">
                  <dt className="type-label text-accent">Opening Hours</dt>
                  <dd className="type-small text-muted">
                    {SHOWROOM.hoursDetail.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>

                <div className="flex flex-col gap-2">
                  <dt className="type-label text-accent">Speak to the House</dt>
                  <dd className="type-small flex flex-col gap-1 text-muted">
                    <a href={`tel:${SHOWROOM.phoneHref}`} className="hover:text-text">
                      {SHOWROOM.phone}
                    </a>
                    <a href={`mailto:${SHOWROOM.email}`} className="hover:text-text">
                      {SHOWROOM.email}
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col gap-2">
                  <dt className="type-label text-accent">Private Viewing</dt>
                  <dd className="type-small text-muted">{VISIT.privateViewing}</dd>
                </div>
              </dl>
            </Reveal>

            {/* No `inverse` on either button. .world-jewel has ALREADY
                flipped the palette for this whole band, so asking Button to
                flip it again lands the primary on bg-background — which in
                this world IS the teal-night behind it, and the button
                disappears. Inside a .world-* section, always use the plain
                variants; `inverse` is for dark grounds that are not worlds,
                such as the hero. */}
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary">
                Book a Private Viewing
              </Button>
              <Button href="/contact" variant="secondary">
                Contact the House
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
