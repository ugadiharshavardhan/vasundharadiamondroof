import Section from "@/components/sections/Section";
import Media from "@/components/ui/Media";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";
import { cn } from "@/lib/utils";
import { STORIES, type Story } from "@/data/stories";

function Meta({ story }: { story: Story }) {
  return (
    <div className="flex items-center gap-3">
      <span className="type-label text-accent">{story.category}</span>
      <span aria-hidden="true" className="h-px w-6 bg-border" />
      <span className="type-meta text-muted">{story.readingTime}</span>
    </div>
  );
}

/**
 * The lead story runs large and full-width; the rest sit in a smaller,
 * uneven row beneath — a featured piece plus supporting reads, not four
 * identical tiles.
 */
export default function StoryGrid() {
  const [featured, ...rest] = STORIES;

  return (
    <Section spacing="tight">
      {featured ? (
        <Reveal id={featured.slug} className="mb-16 scroll-mt-24 md:mb-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
            <Media
              asset={featured.media}
              ratio="wide"
              sizes="full"
              className="md:col-span-7"
            />
            <div className="flex flex-col gap-4 md:col-span-5">
              <Meta story={featured} />
              <h2 className="type-display text-[2.5rem] text-text md:text-[3rem]">
                {featured.title}
              </h2>
              <p className="type-body text-muted">{featured.standfirst}</p>
            </div>
          </div>
        </Reveal>
      ) : null}

      <RevealGroup
        as="ul"
        className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3"
        stagger={0.08}
      >
        {rest.map((story, index) => (
          <li
            key={story.slug}
            id={story.slug}
            className={cn(
              "flex scroll-mt-24 gap-5",
              index === 0
                ? "flex-col sm:flex-row sm:items-center md:col-span-2"
                : "flex-col",
            )}
          >
            <Media
              asset={story.media}
              ratio={index === 0 ? "landscape" : "portrait"}
              sizes="gridThree"
              className={index === 0 ? "sm:w-1/2 sm:shrink-0" : undefined}
            />
            <div className="flex flex-col gap-3">
              <Meta story={story} />
              <h3 className="type-h3 text-text">{story.title}</h3>
              <p className="type-small text-muted">{story.standfirst}</p>
            </div>
          </li>
        ))}
      </RevealGroup>
    </Section>
  );
}
