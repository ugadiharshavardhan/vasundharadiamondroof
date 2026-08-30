import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { editorialAssets } from "@/data/assets";

/**
 * 07 — WORN ACROSS GENERATIONS. The chapter about what a piece MEANS once it
 * leaves the house — kept, but no longer labelled "Heritage".
 *
 * THE ONE BAND WHERE THE JEWELLERY IS THE WHOLE SECTION. Everything else on
 * this page is a composition: a heading, a grid of somethings, a rule, a
 * link. The page needed one place where the image is not illustrating an
 * argument but *is* the argument — a full-bleed frame you scroll into, with
 * a short line of type over it and nothing else. Six words of copy against
 * a 78vh photograph is the correct ratio here; a paragraph would turn it
 * back into another text block with a picture attached.
 *
 * NO CONTAINER, NO GRID, NO CARD. The image bleeds edge to edge and the
 * type is positioned over it rather than beside it. That is what makes this
 * read as an editorial spread rather than as a wider version of the bands
 * above and below it — and it is the reason this section is worth its
 * height.
 *
 * THE SCRIM RUNS SIDEWAYS, not upwards like the hero's. The subject of a
 * two-person photograph is in the middle of the frame, so darkening the
 * bottom would put the veil over the hands and faces the shot exists for.
 * Left-to-right keeps the type legible and leaves the centre-right of the
 * image clean. It is oxblood, the ground the page opened on.
 */
export default function WornAcrossGenerations() {
  const media = editorialAssets.generations;

  return (
    <section
      id="generations"
      className="world-night relative scroll-mt-24 overflow-hidden"
    >
      <div className="relative h-[78dvh] max-h-[880px] min-h-[520px] w-full">
        {/* Same pattern as the hero: an absolutely-positioned box with the
            Media stretched to fill it, so <Media>'s own aspect ratio is
            overridden by explicit width and height. */}
        <div className="absolute inset-0">
          <Media
            asset={media}
            ratio="hero"
            sizes="full"
            treatment="warm"
            className={
              "h-full w-full " +
              /* The placeholder plate is inked at textile strength, which is
                 correct at card size and far too loud full-bleed. Dimmed
                 only while `src` is null — the condition drops out on its
                 own the day the photograph lands. */
              (!media.src ? "opacity-55" : "")
            }
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(66,23,28,0.94)_0%,rgba(66,23,28,0.78)_38%,rgba(66,23,28,0.18)_72%,rgba(66,23,28,0.05)_100%)]"
        />

        <div className="relative flex h-full items-center">
          <div className="mx-auto w-full max-w-[var(--container-content)] px-6 md:px-10 lg:px-16">
            <Reveal className="flex max-w-xl flex-col gap-6">
              <span className="type-label flex items-center gap-4 text-accent-light">
                <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
                A Legacy Worn
              </span>

              <h2 className="type-h2 text-text-inverse">
                A story worn across generations.
              </h2>

              <p className="type-lead max-w-md text-muted-inverse">
                The pieces that matter are not bought and worn. They are kept, fastened on
                somebody else, and told about.
              </p>

              <Button href="/craftsmanship" variant="link" inverse className="mt-2">
                Discover the craftsmanship
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
