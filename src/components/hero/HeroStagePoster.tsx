/**
 * Static stand-in for the 3D stage.
 *
 * Rendered underneath the canvas at all times: it's what shows while the
 * WebGL chunk loads, and what stays visible if WebGL can't be created at all
 * (HeroCanvas returns null in that case). A single faceted-stone outline in
 * antique gold — a focal hint, not a picture.
 */
export default function HeroStagePoster() {
  return (
    <div className="lu-poster" aria-hidden="true">
      <svg
        viewBox="0 0 100 100"
        className="lu-poster__gem"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinejoin="round"
      >
        <path d="M25 38 L50 20 L75 38 L50 86 Z" strokeOpacity="0.55" />
        <path d="M25 38 L75 38" strokeOpacity="0.4" />
        <path d="M38 29 L50 20 L62 29" strokeOpacity="0.4" />
        <path d="M38 29 L38 38 M62 29 L62 38" strokeOpacity="0.3" />
        <path
          d="M25 38 L50 86 M75 38 L50 86 M38 38 L50 62 M62 38 L50 62 M50 38 L50 86"
          strokeOpacity="0.28"
        />
      </svg>
    </div>
  );
}
