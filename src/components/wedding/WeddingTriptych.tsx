import Media from "@/components/ui/Media";
import RevealGroup from "@/components/motion/RevealGroup";
import { weddingAssets } from "@/data/assets";
import type { AssetRef } from "@/data/assets";

const PANELS: { eyebrow: string; title: string; description: string; media: AssetRef }[] =
  [
    {
      eyebrow: "The Bride",
      title: "Every piece, chosen for her.",
      description:
        "The suite is built around her outfit and her ceremonies, not a fixed catalogue — necklace, jhumkas, kadas, and a ring, designed as one conversation.",
      media: weddingAssets.bride,
    },
    {
      eyebrow: "The Groom",
      title: "Fewer pieces. Each one matters more.",
      description:
        "A kada, a set of buttons, sometimes a chain — the groom's jewellery is smaller in number and larger in the amount of thought that goes into each one.",
      media: weddingAssets.groom,
    },
    {
      eyebrow: "The Engagement",
      title: "One ring, decided together.",
      description:
        "Most rings here are chosen at the bench, not the counter — the two of you, a tray of stones, and as long as it takes.",
      media: weddingAssets.engagement,
    },
  ];

/**
 * "Bride / Groom / Engagement" — three editorial panels. Each panel's image
 * uses CSS position: sticky, bounded to a modest extra scroll height, so it
 * holds briefly as the caption settles in. This is plain scroll — nothing
 * intercepts the wheel or extends beyond ~1.6 screens per panel — so it never
 * traps the user the way a scroll-jacked pin can. On mobile the extra height
 * and sticky positioning are both dropped: image, then caption, in normal flow.
 */
export default function WeddingTriptych() {
  return (
    <section className="bg-surface-inverse">
      {PANELS.map((panel) => (
        <div key={panel.eyebrow} className="relative md:h-[160dvh]">
          <div className="on-inverse flex flex-col md:sticky md:top-[var(--header-height)] md:h-[calc(100dvh-var(--header-height))] md:flex-row">
            <div className="relative h-[70dvh] w-full md:h-full md:w-3/5">
              {/* h-full/w-full below make the ratio prop a no-op by design —
                  this panel is sized by its flex parent, not by aspect-ratio. */}
              <Media
                asset={panel.media}
                ratio="portrait"
                sizes="half"
                className="h-full w-full"
              />
            </div>

            <RevealGroup
              className="flex w-full flex-col justify-center gap-5 px-6 py-12 md:w-2/5 md:px-12 lg:px-16"
              stagger={0.08}
            >
              <span className="type-label text-accent-light">{panel.eyebrow}</span>
              <h3 className="type-h2 text-text-inverse">{panel.title}</h3>
              <p className="type-body max-w-sm text-muted-inverse">{panel.description}</p>
            </RevealGroup>
          </div>
        </div>
      ))}
    </section>
  );
}
