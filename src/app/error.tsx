"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Replace with the project's error reporting service when one is chosen.
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60dvh] w-full max-w-[var(--container-content)] flex-col items-start justify-center gap-6 px-6 pt-[calc(var(--header-height)+6rem)] pb-24 md:px-10 lg:px-16">
      <span className="type-label text-accent">Something went wrong</span>
      <h1 className="type-h1 max-w-xl text-text">We couldn&rsquo;t load this page.</h1>
      <p className="type-body max-w-md text-muted">
        This is on us, not you. Try again — and if it keeps happening, the showroom is
        reachable by phone.
      </p>
      <button
        type="button"
        onClick={reset}
        className="type-label inline-flex w-fit items-center gap-3 bg-text px-7 py-3.5 text-background transition-colors duration-[var(--duration-medium)] hover:bg-accent"
      >
        Try Again
      </button>
    </div>
  );
}
