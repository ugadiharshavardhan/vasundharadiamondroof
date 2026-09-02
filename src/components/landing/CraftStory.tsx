import Link from "next/link";
import Media from "@/components/ui/Media";
import StoryReveal from "@/components/hero/StoryReveal";
import { houseAssets, craftAssets } from "@/data/assets";

/**
 * "THE STORY BEHIND / THE CRAFT" — the payoff section the hero transition
 * opens into. Warm ivory ground: relief after the dark chamber, and the
 * site's dark→light rhythm kept intact. Content stays server-rendered; the
 * entrance settle lives in <StoryReveal>.
 */
export default function CraftStory() {
  return (
    <StoryReveal>
      <div className="lu-story__grid">
        <div className="lu-story__lede">
          <p className="lu-story__eyebrow">The Story Behind</p>
          <h2 className="lu-story__title">The Craft</h2>
          <p className="lu-story__body">
            Every Vasundhara piece begins as a drawing and passes, by hand,
            through four benches — sourcing, design, setting, finish. Nothing
            moves on until the last bench is satisfied. It is slow, deliberate
            work, and it is the reason a piece outlives the hand that made it.
          </p>
          <Link href="/about" className="lu-story__link lu-underline">
            Read the full story
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="lu-story__figs">
          <figure className="lu-story__fig lu-story__fig--tall">
            <Media
              asset={houseAssets.heritage}
              ratio="portrait"
              sizes="half"
              treatment="warm"
            />
          </figure>
          <figure className="lu-story__fig lu-story__fig--wide">
            <Media
              asset={craftAssets.setting}
              ratio="landscape"
              sizes="half"
              treatment="warm"
            />
            <figcaption className="lu-story__cap">{craftAssets.setting.alt}</figcaption>
          </figure>
        </div>
      </div>
    </StoryReveal>
  );
}
