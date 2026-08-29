// src/app/playground/page.tsx
import type { Metadata } from "next";
import Parallax from "@/components/motion/Parallax";
import TiltCard from "@/components/motion/TiltCard";
import SpotlightCard from "@/components/motion/SpotlightCard";
import MagneticButton from "@/components/motion/MagneticButton";
import Marquee from "@/components/motion/Marquee";
import TextReveal from "@/components/motion/TextReveal";
import CountUp from "@/components/motion/CountUp";
import Button from "@/components/ui/Button";
import LightboxDemo from "./LightboxDemo";
import TempleArch from "@/components/ornament/TempleArch";
import ScatterMotif from "@/components/ornament/ScatterMotif";

export const metadata: Metadata = {
  title: "Playground",
  robots: { index: false, follow: false },
};

/**
 * TEMPORARY dev harness for the motion library — deleted in Task 24.
 * Each foundation task adds a labelled block here and verifies it on
 * /playground before wiring the component into a real page.
 */
export default function PlaygroundPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-40">
      <h1 className="type-h1 mb-24">Motion playground</h1>

      <section className="mb-[120vh]">
        <h2 className="type-label text-accent mb-6">Parallax</h2>
        <div className="relative h-64 overflow-hidden border border-border">
          <Parallax className="absolute inset-0" distance={120} scale={1.2}>
            <div className="h-full w-full bg-[var(--color-brand-parchment)]" />
          </Parallax>
        </div>
        <p className="type-small text-muted mt-4">
          Scroll: the parchment block should drift vertically inside its frame,
          slower than the page.
        </p>
      </section>

      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">TiltCard</h2>
        <TiltCard className="border border-border bg-surface p-12">
          <p className="type-h3 text-text">Hover me</p>
        </TiltCard>
        <p className="type-small text-muted mt-4">
          Mouse: tilts toward the cursor with a gold glare, springs back on
          leave. Touch / reduced-motion: static, no transform.
        </p>
      </section>

      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">SpotlightCard</h2>
        <SpotlightCard className="p-12">
          <p className="type-h3 text-text">Glass + spotlight</p>
        </SpotlightCard>
        <p className="type-small text-muted mt-4">
          Mouse: a soft gold light tracks the cursor over a frosted panel.
          Touch / reduced-motion: plain frosted panel, no light.
        </p>
      </section>

      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">MagneticButton</h2>
        <MagneticButton>
          <Button href="/playground" variant="secondary">Pull me</Button>
        </MagneticButton>
        <p className="type-small text-muted mt-4">
          Mouse: the button follows the cursor a little, springs back on leave.
          Touch / reduced-motion: no movement.
        </p>
      </section>

      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">Marquee</h2>
        <Marquee pxPerSecond={50}>
          {["Rajputana", "Mughal", "Heirloom", "Contemporary", "Temple", "Polki"].map((t) => (
            <span key={t} className="type-h3 text-text whitespace-nowrap border border-border px-8 py-6">
              {t}
            </span>
          ))}
        </Marquee>
        <p className="type-small text-muted mt-4">
          Auto-scrolls left, seamless loop, slows on hover. Reduced motion: a
          single row you can scroll by hand.
        </p>
      </section>

      <section className="mb-[110vh]">
        <h2 className="type-label text-accent mb-6">TextReveal mode=&quot;scroll&quot;</h2>
        <p className="type-h3 text-text">
          <TextReveal
            mode="scroll"
            text={"Where the house\nlearned its hand."}
          />
        </p>
        <p className="type-small text-muted mt-4">
          Scroll through: words brighten one after another, tied to scroll
          position. Reduced motion: all words solid immediately.
        </p>
      </section>

      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">CountUp</h2>
        <p className="type-display text-text">
          <CountUp to={25} /> <span className="type-h2">years</span>
        </p>
        <p className="type-small text-muted mt-4">
          Ramps 0 → 25 once on scroll-in. Reduced motion: shows 25 immediately.
        </p>
      </section>

      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">Lightbox</h2>
        <LightboxDemo />
        <p className="type-small text-muted mt-4">
          Opens a frosted dialog. Esc / backdrop closes, arrows step, page
          scroll is locked while open, focus returns to the trigger on close.
        </p>
      </section>

      <section className="mb-[120vh]">
        <h2 className="type-label text-accent mb-6">TempleArch</h2>
        <div className="relative mx-auto h-96 w-80 text-[var(--color-brand-gold)]">
          <TempleArch />
        </div>
        <p className="type-small text-muted mt-4">
          Scroll into view: the arch writes itself on, scrubbed to scroll.
          Reduced motion: fully drawn.
        </p>
      </section>

      <section className="mb-40">
        <h2 className="type-label text-accent mb-6">ScatterMotif + antique filter</h2>
        <div className="relative h-64 overflow-hidden border border-border bg-[var(--color-brand-parchment)] text-[var(--color-brand-rose)]">
          <ScatterMotif id="pg" strength={0.14} />
        </div>
        <img
          src="/backgrounds/miniature-pink-palace.jpg"
          alt=""
          className="filter-antique mt-6 h-48 w-full object-cover"
        />
        <p className="type-small text-muted mt-4">
          Top: a faint scattered motif field, seed-stable. Bottom: the palace
          mural warmed — the blue peacocks should read brown-gold, not blue.
        </p>
      </section>
    </main>
  );
}
