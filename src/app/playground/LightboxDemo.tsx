"use client";
import { useState } from "react";
import Lightbox from "@/components/ui/Lightbox";

const ITEMS = [
  { src: "/images/drive/VD 12.03.25_96666 copy.jpg", alt: "One" },
  { src: "/images/drive/VD 12.03.25_96696 copy.jpg", alt: "Two" },
  { src: "/images/drive/VD 12.03.25_96736 copy.jpg", alt: "Three" },
];

export default function LightboxDemo() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="type-label border border-border px-8 py-4 text-text"
      >
        Open lightbox
      </button>
      <Lightbox
        open={open}
        index={i}
        items={ITEMS}
        onClose={() => setOpen(false)}
        onIndex={setI}
      />
    </>
  );
}
