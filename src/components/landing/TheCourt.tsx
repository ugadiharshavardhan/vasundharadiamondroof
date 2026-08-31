import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import Ornament from "@/components/ornament/Ornament";
import RoyalMandapFrame from "@/components/ornament/RoyalMandapFrame";

/**
 * 06 — THE COURT. Royal palace durbar heritage aesthetic framed inside
 * an intricate animated Royal Temple Mandap Archway with traditional brass
 * deepams, blooming lotuses, sculpted apsaras, and floating golden particles.
 */
export default function TheCourt() {
  return (
    <section
      id="court"
      className="relative scroll-mt-24 overflow-hidden bg-[radial-gradient(ellipse_at_center,#fffaf0_0%,#fbf2e3_50%,#f5e3cc_100%)] py-16 sm:py-24 md:py-32 text-[var(--color-brand-charcoal)]"
    >
      {/* Ornate Animated Royal Mandap Frame */}
      <RoyalMandapFrame className="min-h-[580px] sm:min-h-[640px] md:min-h-[720px] flex items-center justify-center">
        <Container className="relative z-20 px-4 sm:px-6">
          <div className="mx-auto max-w-2xl rounded-3xl sm:rounded-[2.5rem] bg-[rgba(255,252,247,0.85)] p-6 sm:p-10 md:p-14 shadow-[0_20px_60px_-15px_rgba(180,130,50,0.22)] border border-[rgba(216,165,70,0.4)] backdrop-blur-md text-center">
            {/* Top Ornamental Gold Medallion */}
            <div className="mx-auto mb-4 flex items-center justify-center gap-3 text-[var(--color-brand-gold)]">
              <span className="h-px w-8 bg-current opacity-60" />
              <span className="font-serif text-lg tracking-widest text-[#B37E28]">✦ ✤ ✦</span>
              <span className="h-px w-8 bg-current opacity-60" />
            </div>

            <Reveal className="flex flex-col items-center gap-4 text-center">
              <span className="type-label inline-block rounded-full bg-[rgba(216,165,70,0.12)] px-4 py-1.5 text-accent uppercase tracking-[0.25em] font-semibold text-xs border border-[rgba(216,165,70,0.3)]">
                The Royal Court
              </span>
              <h2 className="type-h2 text-text font-serif leading-tight">
                <TextReveal mode="scroll" text={"Where the house\nlearned its hand."} />
              </h2>
              <Ornament className="my-1 w-32" size="sm" />
            </Reveal>

            <Reveal delay={0.1}>
              <p className="type-lead mx-auto mt-4 max-w-lg text-center text-muted font-sans leading-relaxed text-sm sm:text-base md:text-lg">
                Every motif we set was first drawn for a court — a durbar hall, a
                royal wedding procession, a queen&rsquo;s own commission. We keep that
                vocabulary alive and translate it into timeless contemporary heirlooms.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/about#journey" variant="primary" className="shadow-lg hover:shadow-xl transition-all">
                Discover the Royal Journey &rarr;
              </Button>
              <Button href="/collections" variant="link" className="font-serif italic text-accent">
                Explore Royal Masterpieces
              </Button>
            </Reveal>
          </div>
        </Container>
      </RoyalMandapFrame>

      {/* Subtle Bottom Gold Hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent_0%,#D8A546_50%,transparent_100%)] opacity-70"
      />
    </section>
  );
}


