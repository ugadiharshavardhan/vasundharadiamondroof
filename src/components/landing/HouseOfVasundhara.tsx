import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import ClipReveal from "@/components/motion/ClipReveal";
import Ornament from "@/components/ornament/Ornament";
import WhiteReliefArt from "@/components/ornament/WhiteReliefArt";
import { img } from "@/data/assets";
import { HOUSE_INTRO } from "@/data/landing";

export default function HouseOfVasundhara() {
  return (
    <section
      id="house"
      className="relative scroll-mt-24 overflow-hidden bg-background py-[var(--spacing-section)] md:py-[var(--spacing-section-lg)]"
    >
      {/* 3D Embossed White Botanical Bas-Relief Art */}
      <WhiteReliefArt variant="tree-right" opacity={0.65} />

      {/* Soft Ambient Gold Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(216,165,70,0.06)_0%,transparent_65%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal className="flex flex-col gap-5">
              <span className="type-label text-accent">{HOUSE_INTRO.eyebrow}</span>
              <h2 className="type-h2 text-text">{HOUSE_INTRO.title}</h2>
              <Ornament className="my-2 w-32" size="sm" />
              {HOUSE_INTRO.body.map((paragraph) => (
                <p key={paragraph} className="type-body text-muted">
                  {paragraph}
                </p>
              ))}
              <Button
                href={HOUSE_INTRO.cta.href}
                variant="secondary"
                className="mt-4 self-start"
              >
                {HOUSE_INTRO.cta.label}
              </Button>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <ClipReveal direction="bottom" className="block" innerClassName="block">
              <Media
                asset={img("/images/drive/VD 12.03.25_96666 copy.jpg", "The House of Vasundhara Royal Heritage Jewellery")}
                ratio="portrait"
                sizes="half"
                treatment="warm"
              />
            </ClipReveal>

            <Reveal
              delay={0.2}
              className="mt-6 w-2/3 md:absolute md:-bottom-10 md:-left-10 md:mt-0 md:w-[46%] lg:-left-16"
            >
              <div className="border border-[var(--color-brand-gold)] bg-background p-2 shadow-[0_18px_48px_-24px_rgba(160,115,61,0.35)]">
                <Media
                  asset={img("/images/drive/VD 12.03.25_96953 copy.jpg", "Artisan at the bench from the family archive")}
                  ratio="portrait"
                  sizes="gridFour"
                />
              </div>
              <span className="type-label mt-3 block text-accent">
                {HOUSE_INTRO.archivalCaption}
              </span>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
