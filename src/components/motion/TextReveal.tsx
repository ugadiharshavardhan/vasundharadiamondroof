"use client";

import { useEffect, useRef } from "react";
import { textReveal, settleTextReveal } from "@/animations/textReveal";
import { scrollText, settleScrollText } from "@/animations/scrollText";
import {
  registerGsap,
  prefersReducedMotion,
  onReducedMotionChange,
} from "@/animations/utils";

/**
 * Splits text into words and reveals them in a cascade. Renders an inline
 * <span> — wrap it in whatever heading tag you need:
 *   <h1 className="type-display"><TextReveal text={title} /></h1>
 *
 * A "\n" in `text` forces a hard line break, and the tagline lockup depends
 * on it: "Countless Tales \n of Precious" has to break in that one place at
 * every width, because the two lines are a designed shape rather than a
 * sentence that happens to wrap. Leaving it to `max-w` and the browser
 * re-breaks the lockup on every viewport, which is how a display line ends
 * up reading as three ragged ones on a laptop.
 */
export default function TextReveal({
  text,
  className,
  delay = 0,
  mode = "immediate",
}: {
  text: string;
  className?: string;
  delay?: number;
  mode?: "immediate" | "scroll";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const lines = text.split("\n").map((line) => line.trim().split(" "));

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    registerGsap();
    const wordEls = Array.from(container.querySelectorAll<HTMLElement>("[data-word]"));

    let cleanup: (() => void) | undefined;

    const apply = () => {
      cleanup?.();
      if (prefersReducedMotion()) {
        if (mode === "scroll") settleScrollText(wordEls);
        else settleTextReveal(wordEls);
        cleanup = undefined;
      } else if (mode === "scroll") {
        cleanup = scrollText(container, wordEls);
      } else {
        cleanup = textReveal(wordEls, { delay });
      }
    };

    apply();
    const unsubscribe = onReducedMotionChange(apply);

    return () => {
      unsubscribe();
      cleanup?.();
    };
  }, [text, delay, mode]);

  return (
    <span ref={ref} className={className}>
      {lines.map((words, lineIndex) => (
        // `block` per line rather than a <br>: the words inside are
        // inline-block and animate on their own transforms, and a <br>
        // between transformed inline-blocks positions unpredictably.
        <span key={lineIndex} className="block">
          {words.map((word, index) => (
            <span key={index} data-word className="inline-block">
              {word}
              {index < words.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
