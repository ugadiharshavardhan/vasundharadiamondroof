"use client";

import Button from "@/components/ui/Button";
import ScrollExpand from "@/components/motion/ScrollExpand";
import { editorialAssets } from "@/data/assets";

export default function WornAcrossGenerations() {
  const mediaSrc =
    editorialAssets.generations.src ?? "/images/drive/VD 12.03.25_96696 copy.jpg";

  return (
    <section id="generations" className="relative scroll-mt-24 bg-background">
      <ScrollExpand
        src={mediaSrc}
        alt="A story worn across generations"
        title="Countless Tales of Precious"
        scrollHint="Scroll to Expand"
        useWindowScroll
        startWidth={44}
        startHeight={60}
        startRadius={32}
        mediaZoom={1.25}
        scrollDistance={1.6}
        holdDistance={0.8}
        overlayScrim={0.58}
      >
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center text-white">
          <span className="type-label flex items-center gap-3 text-[#d8ab68] tracking-[0.25em] font-medium uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-current opacity-70" />
            A Legacy Worn
            <span aria-hidden="true" className="h-px w-8 bg-current opacity-70" />
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-normal leading-tight text-white drop-shadow-md">
            A story worn across generations.
          </h2>

          <p className="type-lead max-w-lg text-white/85 drop-shadow-sm font-sans leading-relaxed">
            The pieces that matter are not bought and worn. They are kept, fastened on somebody else,
            and told about.
          </p>

          <Button href="/collections" variant="primary" className="mt-2 shadow-lg">
            Discover the Craftsmanship
          </Button>
        </div>
      </ScrollExpand>
    </section>
  );
}

