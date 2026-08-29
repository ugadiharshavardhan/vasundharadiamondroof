"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { setScrollLocked } from "@/animations/scroll";
import { prefersReducedMotion } from "@/animations/utils";
import { cn } from "@/lib/utils";

type Item = { src: string; alt: string };

/**
 * Controlled image dialog. House-styled after Origin UI's dialog: a frosted
 * oxblood backdrop, a single large frame, prev/next, and full keyboard
 * support. No dependency — a focus loop and an Escape handler are the whole
 * mechanism.
 */
export default function Lightbox({
  open,
  index,
  items,
  onClose,
  onIndex,
}: {
  open: boolean;
  index: number;
  items: Item[];
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const prev = useCallback(
    () => onIndex((index - 1 + items.length) % items.length),
    [index, items.length, onIndex],
  );
  const next = useCallback(
    () => onIndex((index + 1) % items.length),
    [index, items.length, onIndex],
  );

  // Once-per-open lifecycle: capture the trigger, lock scroll, move focus in;
  // on close, unlock and restore focus. Deps are [open] only so that stepping
  // images (which changes prev/next identity) never re-captures lastFocused.
  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    dialogRef.current?.focus();
    return () => {
      setScrollLocked(false);
      lastFocused.current?.focus?.();
    };
  }, [open]);

  // Keydown listener only. Re-runs when prev/next change (image stepped) —
  // just detaches and re-attaches the listener, which is harmless.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab") {
        // single focus stop — keep focus on the dialog
        e.preventDefault();
        dialogRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, prev, next]);

  if (!open) return null;
  const item = items[index];
  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.alt || "Image viewer"}
      tabIndex={-1}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10",
        "bg-[color-mix(in_srgb,var(--color-brand-oxblood)_88%,transparent)] backdrop-blur-md",
        !prefersReducedMotion() && "animate-[fadeIn_200ms_ease-out]",
      )}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 grid h-11 w-11 place-items-center text-[var(--color-brand-ivory)] hover:text-[var(--color-brand-gold-leaf)]"
      >
        <span aria-hidden="true" className="text-2xl leading-none">&times;</span>
      </button>

      {items.length > 1 ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 md:left-6 z-10 grid h-12 w-12 place-items-center text-[var(--color-brand-ivory)] hover:text-[var(--color-brand-gold-leaf)]"
          >
            <span aria-hidden="true" className="text-3xl leading-none">&#8249;</span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 md:right-6 z-10 grid h-12 w-12 place-items-center text-[var(--color-brand-ivory)] hover:text-[var(--color-brand-gold-leaf)]"
          >
            <span aria-hidden="true" className="text-3xl leading-none">&#8250;</span>
          </button>
        </>
      ) : null}

      <figure className="relative max-h-full w-full max-w-5xl">
        <div className="relative mx-auto aspect-[3/2] w-full">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain [filter:saturate(1.04)_contrast(1.02)]"
          />
        </div>
        <figcaption className="mt-3 text-center type-meta text-[color-mix(in_srgb,var(--color-brand-ivory)_75%,transparent)]">
          {index + 1} / {items.length}
        </figcaption>
      </figure>
    </div>
  );
}
