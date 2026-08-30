import Section from "@/components/sections/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import TextReveal from "@/components/motion/TextReveal";
import TempleArch from "@/components/ornament/TempleArch";
import HeritageBackground from "@/components/ornament/HeritageBackground";

/**
 * 06 — THE COURT. The "why" behind the archive that follows it: the house's
 * vocabulary is a royal-atelier vocabulary, translated for wear.
 *
 * DEEP TERRACOTTA (Section surface="accent"), so the pink-palace mural glows
 * against it. Every art layer is edge-anchored and warmed by .filter-antique;
 * the centre stays clean for the arch and the passage. Two layers drift on
 * separate Parallax speeds for depth — the mural slow, the peacock a little
 * faster — which is the whole 3D of the band: no transforms on the type.
 */
export default function TheCourt() {
  return (
    <Section
      id="court"
      surface="accent"
      className="relative overflow-hidden"
      contained={false}
    >
      {/* Mural — right edge, slow */}
      <Parallax
        className="pointer-events-none absolute inset-y-0 right-0 w-[52%] md:w-[42%]"
        distance={70}
        scale={1.14}
      >
        <HeritageBackground
          image="/backgrounds/miniature-pink-palace.jpg"
          imageRatio="540 / 1000"
          antique
          place="right"
          strength="quiet"
          scale={{ base: 100, md: 100, lg: 100 }}
          fade="left"
        />
      </Parallax>

      {/* Peacock — left edge, a little faster */}
      <Parallax
        className="pointer-events-none absolute inset-y-0 left-0 w-[36%] md:w-[26%]"
        distance={120}
        scale={1.14}
      >
        <HeritageBackground
          art="peacock"
          place="left"
          strength="present"
          scale={{ base: 80, md: 64, lg: 54 }}
          fade="right"
          className="text-[var(--color-brand-gold-soft)]"
          hideBelow="sm"
        />
      </Parallax>

      <Container className="relative">
        <div className="mx-auto grid max-w-3xl gap-8">
          {/* The arch, framing the passage */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto h-40 w-64 text-[var(--color-brand-gold-leaf)] opacity-60"
          >
            <TempleArch columns={false} />
          </div>

          <Reveal className="flex flex-col items-center gap-5 text-center">
            <span className="type-label text-accent-light">The Court</span>
            <h2 className="type-h2 text-text-inverse">
              <TextReveal mode="scroll" text={"Where the house\nlearned its hand."} />
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="type-lead mx-auto max-w-xl text-center text-muted-inverse">
              Every motif we set was first drawn for a court — a durbar hall, a
              wedding procession, a queen&rsquo;s own commission. We keep that
              vocabulary and translate it, so what was painted on a palace wall
              can be worn to dinner.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="flex justify-center">
            <Button href="/about#journey" variant="link" inverse>
              Read the journey
            </Button>
          </Reveal>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-[var(--color-brand-gold)] opacity-30"
      />
    </Section>
  );
}
