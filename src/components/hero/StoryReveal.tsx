"use client";

/**
 * Client boundary around the "Our Story" section. Owns the entrance settle
 * (see @/animations/storyReveal); the content itself is passed through as
 * server-rendered `children`.
 */

import { useEffect, useRef, type ReactNode } from "react";
import { buildStoryReveal } from "@/animations/storyReveal";
import "./LegacyUnveiled.css";

export default function StoryReveal({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;
    return buildStoryReveal({ section, inner });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      aria-label="The story behind the craft"
      className="lu-story"
    >
      <div ref={innerRef} className="lu-story__inner">
        {children}
      </div>
    </section>
  );
}
