"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { COLLECTIONS, collectionHref } from "@/data/collections";
import { STORIES } from "@/data/stories";
import { cn } from "@/lib/utils";

type Result = { group: string; label: string; description: string; href: string };

const STATIC_RESULTS: Result[] = [
  {
    group: "Pages",
    label: "The House",
    description: "A tale of our erstwhile journey.",
    href: "/about",
  },
  { group: "Pages", label: "Wedding", description: "The Bridal Edit.", href: "/wedding" },
  {
    group: "Pages",
    label: "Stories",
    description: "Notes from the workshop.",
    href: "/stories",
  },
  {
    group: "Pages",
    label: "Contact",
    description: "Book a private viewing.",
    href: "/contact",
  },
];

const RESULTS: Result[] = [
  ...COLLECTIONS.map((collection) => ({
    group: "Collections",
    label: collection.name,
    description: collection.tagline,
    href: collectionHref(collection),
  })),
  ...STATIC_RESULTS,
  ...STORIES.map((story) => ({
    group: "Stories",
    label: story.title,
    description: story.standfirst,
    href: `/stories#${story.slug}`,
  })),
];

/**
 * Full-screen search, controlled by Header. Plain substring match over a
 * small static index — no search library, nothing async.
 */
export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  function close() {
    setQuery("");
    onClose();
  }

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return RESULTS;
    return RESULTS.filter(
      (result) =>
        result.label.toLowerCase().includes(term) ||
        result.description.toLowerCase().includes(term),
    );
  }, [query]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site search"
      inert={!open}
      className={cn(
        "fixed inset-0 z-[60] flex flex-col bg-background transition-opacity",
        "duration-[var(--duration-medium)] ease-[var(--ease-standard)]",
        open ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <div className="mx-auto flex w-full max-w-[var(--container-content)] items-center gap-4 px-6 pt-6 md:px-10 lg:px-16">
        <label htmlFor={`${id}-search`} className="sr-only">
          Search
        </label>
        <input
          ref={inputRef}
          id={`${id}-search`}
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search collections, stories, pages…"
          className="type-h3 w-full border-0 bg-transparent text-text placeholder:text-muted/50 focus:outline-none"
        />
        <button
          type="button"
          onClick={close}
          aria-label="Close search"
          className="type-label shrink-0 text-muted hover:text-text"
        >
          Close
        </button>
      </div>

      <div className="mx-auto mt-6 w-full max-w-[var(--container-content)] px-6 md:px-10 lg:px-16">
        <div className="h-px bg-border" />
      </div>

      <div className="mx-auto w-full max-w-[var(--container-content)] flex-1 overflow-y-auto px-6 py-8 md:px-10 lg:px-16">
        {results.length === 0 ? (
          <p className="type-body text-muted">Nothing matches &ldquo;{query}&rdquo;.</p>
        ) : (
          <ul className="flex flex-col gap-1">
            {results.map((result) => (
              <li key={`${result.group}-${result.label}`}>
                <Link
                  href={result.href}
                  onClick={close}
                  className="group flex items-baseline justify-between gap-6 border-b border-border py-4"
                >
                  <span className="flex flex-col gap-1">
                    <span className="type-label text-accent">{result.group}</span>
                    <span className="type-h3 text-text group-hover:text-accent">
                      {result.label}
                    </span>
                    <span className="type-small text-muted">{result.description}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1 group-hover:text-accent"
                  >
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
