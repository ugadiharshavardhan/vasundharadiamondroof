"use client";

import { useMemo, useState } from "react";
import Media from "@/components/ui/Media";
import RevealGroup from "@/components/motion/RevealGroup";
import TiltCard from "@/components/motion/TiltCard";
import Parallax from "@/components/motion/Parallax";
import Lightbox from "@/components/ui/Lightbox";
import { img } from "@/data/assets";
import { cn } from "@/lib/utils";

type Item = { src: string; alt: string };
type Filter = "all" | "royal" | "summer";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "royal", label: "Royal" },
  { id: "summer", label: "Summer" },
];

export default function GalleryGrid({
  royal,
  summer,
}: {
  royal: Item[];
  summer: Item[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const items = useMemo(() => {
    if (filter === "royal") return royal;
    if (filter === "summer") return summer;
    return [...royal, ...summer];
  }, [filter, royal, summer]);

  return (
    <>
      {/* Segmented filter */}
      <div className="mb-12 flex w-max gap-2 border border-border p-1">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={cn(
              "type-label px-5 py-2 transition-colors",
              filter === f.id
                ? "bg-[var(--color-text)] text-[var(--color-background)]"
                : "text-muted hover:text-text",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <RevealGroup
        key={filter}
        className="gap-6 md:columns-2 lg:columns-3"
        stagger={0.05}
      >
        {items.map((item, i) => {
          const ratio: "landscape" | "portrait" | "square" =
            i % 3 === 0 ? "landscape" : i % 2 === 0 ? "portrait" : "square";
          return (
            <figure
              key={`${filter}-${item.src}`}
              className="mb-6 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
                className="block w-full"
                aria-label={`Open ${item.alt}`}
              >
                <TiltCard max={6} className="overflow-hidden">
                  <Parallax distance={30} scale={1.06}>
                    <Media
                      asset={img(item.src, item.alt)}
                      ratio={ratio}
                      sizes="gridThree"
                      treatment="warm"
                    />
                  </Parallax>
                </TiltCard>
              </button>
            </figure>
          );
        })}
      </RevealGroup>

      <Lightbox
        open={open}
        index={index}
        items={items}
        onClose={() => setOpen(false)}
        onIndex={setIndex}
      />
    </>
  );
}
