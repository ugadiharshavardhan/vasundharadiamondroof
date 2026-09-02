import type { Metadata, Viewport } from "next";
import { Scene } from "@/components/sketchbook/Scene";

export const metadata: Metadata = {
  title: "Meng To — Singapore Sketchbook",
  description:
    "A tactile personal portfolio built as a Singapore sketchbook, with nine illustrated plates, curled page turns, a draggable magnifying glass, zoom controls, a botanical paper atmosphere, and an editorial index.",
};

export const viewport: Viewport = {
  themeColor: "#ece7dc",
};

export default function SketchbookPage() {
  return (
    <main className="w-full min-h-screen bg-[#ece7dc]">
      <Scene />
    </main>
  );
}
