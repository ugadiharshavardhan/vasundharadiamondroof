import Media from "@/components/ui/Media";
import Reveal from "@/components/motion/Reveal";
import Ornament from "@/components/ornament/Ornament";
import EmblemField from "@/components/ornament/Emblem";
import { lifestyleAssets } from "@/data/assets";
import { SHOWROOM, DIRECTIONS_URL } from "@/data/contact";

/**
 * THE SHOWROOM — the dark band that closes /contact.
 *
 * It used to be the right-hand column of the enquiry form: a square image
 * and three stacked address blocks, competing with the form for the same
 * eye at the same weight. Two things were wrong with that. The page asked
 * you to do two unrelated jobs at once — fill in a form, or memorise an
 * address — and neither got the room to be done well. And the whole page
 * sat on one ivory ground from the intro down, so /contact was the one
 * route with no chapter rhythm at all.
 *
 * As its own band on deep oxblood it gets to be the second half of a
 * sentence: ask us here, or simply come. The photograph runs large, the
 * details are a ruled list beside it, and the page ends on the deepest
 * ground on the site — the same one the landing page closes with.
 */
export default function ShowroomDetails() {
  return (
    <section
      id="showroom"
      className="world-jewel relative scroll-mt-24 overflow-hidden py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-accent"
      >
        <EmblemField
          id="showroom"
          scale={128}
          strength="quiet"
          className="[mask-image:linear-gradient(to_left,black_0%,transparent_52%)]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[var(--container-content)] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            {/* Mounted in a gold hairline with a margin, the way the archive
                mounts its documents — a showroom is a place, and a place
                deserves a frame rather than a bleed. */}
            <div className="border border-border p-2">
              <Media asset={lifestyleAssets.showroom} ratio="landscape" sizes="half" />
            </div>
          </Reveal>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal className="flex flex-col gap-5">
              <span className="type-label text-accent">The Flagship</span>
              <h2 className="type-h2 text-text">Or simply come and see us.</h2>
              <Ornament className="my-1 w-32" size="sm" />
              <p className="type-lead text-muted">
                The counter is open six days a week, and the viewing room can be set aside
                for anything that deserves quiet.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-10">
              <dl className="flex flex-col">
                <Detail label="Address">
                  <address className="not-italic">
                    {SHOWROOM.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-label mt-3 inline-block text-accent underline underline-offset-4 transition-colors hover:text-text"
                  >
                    Get directions &rarr;
                  </a>
                </Detail>

                <Detail label="Hours">
                  {SHOWROOM.hoursDetail.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </Detail>

                <Detail label="Reach Us">
                  <a
                    href={`tel:${SHOWROOM.phoneHref}`}
                    className="block transition-colors hover:text-accent"
                  >
                    {SHOWROOM.phone}
                  </a>
                  <a
                    href={`mailto:${SHOWROOM.email}`}
                    className="block transition-colors hover:text-accent"
                  >
                    {SHOWROOM.email}
                  </a>
                </Detail>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * One ruled row. The label sits in its own narrow column from `sm` up so the
 * three values line up on a single left edge — a ragged left is what made
 * the old stacked version read as three unrelated blocks.
 */
function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-2 border-t border-border py-6 first:border-t-0 first:pt-0 sm:grid-cols-[7rem_1fr] sm:gap-6">
      <dt className="type-label text-accent">{label}</dt>
      <dd className="type-body text-muted">{children}</dd>
    </div>
  );
}
