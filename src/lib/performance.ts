/**
 * Responsive `sizes` presets for next/image.
 *
 * Getting `sizes` wrong is the most common cause of over-fetching: a card in a
 * five-across grid declared as `100vw` downloads a full-viewport image. Each
 * preset below mirrors the breakpoints of the layout it belongs to.
 */
export const IMAGE_SIZES = {
  /** Full-bleed hero / edge-to-edge band. */
  full: "100vw",
  /** Two-column feature row: full width on mobile, half from md up. */
  half: "(max-width: 768px) 100vw, 50vw",
  /** Collection grid: 1 up on mobile, 2 up on sm, 5 up on lg. */
  gridFive:
    "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1440px) 20vw, 288px",
  /** Editorial three-across grid. */
  gridThree: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  /** Signature collection grid: 2 up on mobile, 4 up from md. */
  gridFour: "(max-width: 768px) 50vw, 25vw",
  /** Portrait aside / showroom plate. */
  aside: "(max-width: 768px) 100vw, 40vw",
} as const;

export type ImageSizePreset = keyof typeof IMAGE_SIZES;
