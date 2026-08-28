"use client";

import { useId, useState, type FormEvent } from "react";
import { Rosette } from "@/components/ornament/Ornament";
import { COLLECTIONS } from "@/data/collections";

/**
 * THE ENQUIRY FORM.
 *
 * NOT YET WIRED TO A BACKEND. `handleSubmit` only reflects success in the
 * UI — connect it to an email or CRM endpoint before launch, or every
 * enquiry a visitor sends is silently discarded.
 *
 * IT IS RULED, NOT BOXED. Every field is a line with a label above it,
 * exactly as the rest of the site rules its panels: no filled input wells,
 * no rounded grey rectangles, no drop shadows. A boxed form is the single
 * fastest way to make a heritage page look like a SaaS signup, and it was
 * what this page looked like before. The line is gold and it deepens to
 * full-strength gold on focus, so the field you are typing in is the one
 * with the brightest rule under it.
 *
 * The labels are eyebrows — the same wide-tracked uppercase that names
 * every chapter on the site — rather than sentence-case helper text. At
 * this size and tracking they read as engraving on a form rather than as
 * instructions.
 */
const FIELD_CLASS =
  "w-full border-0 border-b border-border bg-transparent py-3 text-[0.95rem] " +
  "text-text transition-colors duration-[var(--duration-medium)] " +
  "placeholder:text-muted/60 focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const id = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  /* The confirmation replaces the form in place. It is given the rosette and
     real vertical room rather than a green tick and a toast: this is the
     moment a stranger has just asked the house for its time, and it is the
     one screen state on the site that should feel like a reply. */
  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-5 border border-border px-8 py-16 text-center"
      >
        <Rosette className="h-9 w-9 text-accent" />
        <h2 className="type-h3 text-text">Thank you.</h2>
        <p className="type-body max-w-sm text-muted">
          Your enquiry is with us. Someone from the house will write back within one
          business day to arrange a time.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-9">
      <div className="grid gap-9 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Full Name">
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            className={FIELD_CLASS}
          />
        </Field>

        <Field id={`${id}-phone`} label="Phone">
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={FIELD_CLASS}
          />
        </Field>
      </div>

      <Field id={`${id}-email`} label="Email">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          className={FIELD_CLASS}
        />
      </Field>

      <Field id={`${id}-collection`} label="What are you looking for?">
        {/* `appearance-none` strips the OS chevron, which arrives grey-blue
            and is the one piece of native browser chrome that would put an
            off-palette colour on this page. The replacement is drawn below
            and is `pointer-events-none` so it never intercepts the click
            that opens the menu. */}
        <div className="relative">
          <select
            id={`${id}-collection`}
            name="collection"
            defaultValue=""
            className={`${FIELD_CLASS} cursor-pointer appearance-none pr-8`}
          >
            <option value="" disabled>
              Select a collection
            </option>
            {COLLECTIONS.map((collection) => (
              <option key={collection.slug} value={collection.slug}>
                {collection.name}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 bottom-4 text-accent"
          >
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path
                d="M1 1.5 L6 6.5 L11 1.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>
      </Field>

      <Field id={`${id}-message`} label="Message">
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          placeholder="An occasion, a budget, a piece you have seen — anything at all."
          className={`${FIELD_CLASS} resize-none`}
        />
      </Field>

      <div className="mt-2 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="type-label inline-flex w-fit items-center gap-3 bg-text px-8 py-4 text-background transition-colors duration-[var(--duration-medium)] ease-[var(--ease-standard)] hover:bg-accent"
        >
          Request a Viewing
          <span aria-hidden="true">&rarr;</span>
        </button>

        <p className="type-meta max-w-[16rem] text-muted">
          We reply within one business day, and never share an enquiry with anyone outside
          the house.
        </p>
      </div>
    </form>
  );
}

/** Label-above-rule, the only field shape this form uses. */
function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="type-label text-accent">
        {label}
      </label>
      {children}
    </div>
  );
}
