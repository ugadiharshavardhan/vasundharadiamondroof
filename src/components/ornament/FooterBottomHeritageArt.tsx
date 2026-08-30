import { cn } from "@/lib/utils";

/**
 * FOOTER BOTTOM HERITAGE ART
 *
 * Dedicated bottom baseline artwork showcasing royal Indian heritage motifs:
 * - Trees Art (Royal Flowering Trees & Banyan foliage)
 * - Peacock Art (Regal peacocks with trailing trains)
 * - People Art (Court dancing ladies & palace musicians)
 * - Kings on Horse Art (Royal Rajput King & equestrian riders with spears)
 *
 * Rendered along the bottom border of the footer in antique gold hairline ink.
 */
export default function FooterBottomHeritageArt({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative w-full overflow-hidden text-[var(--color-brand-gold)] opacity-70",
        className
      )}
    >
      <svg
        viewBox="0 0 1200 130"
        preserveAspectRatio="xMidYMax meet"
        className="h-24 sm:h-28 md:h-32 w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Ground baseline hillocks */}
        <path
          d="M0 126 C150 120 280 128 420 122 C560 116 700 126 840 120 C980 114 1100 124 1200 126"
          strokeWidth="1.2"
          opacity="0.6"
        />

        {/* 1. LEFT: Flowering Trees & Peacock */}
        <g transform="translate(60, 0)">
          {/* Tree trunk & canopy */}
          <path d="M60 126 C56 95 62 70 70 45" strokeWidth="1.4" />
          <path d="M72 126 C76 96 74 72 70 45" strokeWidth="1.4" />
          {/* Branches */}
          <path d="M68 80 C48 65 32 50 25 35" />
          <path d="M70 65 C88 52 105 40 115 25" />
          <path d="M69 50 C58 35 55 20 54 10" />
          {/* Foliage clusters / blossoms */}
          <circle cx="25" cy="35" r="14" strokeDasharray="3 3" opacity="0.7" />
          <circle cx="70" cy="20" r="18" strokeDasharray="3 3" opacity="0.7" />
          <circle cx="115" cy="25" r="15" strokeDasharray="3 3" opacity="0.7" />
          {/* Lotus blossoms in tree */}
          <circle cx="25" cy="35" r="3" fill="currentColor" />
          <circle cx="70" cy="20" r="3.5" fill="currentColor" />
          <circle cx="115" cy="25" r="3" fill="currentColor" />

          {/* Peacock standing beside tree */}
          <g transform="translate(130, 60) scale(0.65)">
            {/* Body & neck */}
            <path d="M40 70 C30 50 35 30 50 20 C58 14 65 18 64 26 C62 38 52 50 56 68 Z" strokeWidth="1.3" />
            {/* Crest on head */}
            <path d="M58 14 L62 4 M60 14 L66 6 M62 15 L70 9" strokeWidth="0.9" />
            <circle cx="62" cy="4" r="1.5" fill="currentColor" />
            <circle cx="66" cy="6" r="1.5" fill="currentColor" />
            <circle cx="70" cy="9" r="1.5" fill="currentColor" />
            {/* Beak & eye */}
            <path d="M66 22 L74 24" />
            <circle cx="60" cy="20" r="1" fill="currentColor" />
            {/* Legs */}
            <path d="M48 70 L46 95 M54 70 L56 95" strokeWidth="1.2" />
            {/* Sweeping Peacock Train / Tail */}
            <path d="M38 55 C20 65 5 80 -25 90" strokeWidth="1.1" />
            <path d="M36 58 C15 72 -5 88 -35 96" strokeWidth="1.1" />
            <path d="M34 62 C10 78 -12 94 -45 100" strokeWidth="1.1" />
            {/* Eyes of the feathers */}
            <ellipse cx="-25" cy="90" rx="4" ry="6" transform="rotate(-15 -25 90)" />
            <ellipse cx="-35" cy="96" rx="4" ry="6" transform="rotate(-10 -35 96)" />
            <ellipse cx="-45" cy="100" rx="4" ry="6" transform="rotate(-5 -45 100)" />
          </g>
        </g>

        {/* 2. CENTER-LEFT: People / Royal Court Dancing Ladies & Palace Musicians */}
        <g transform="translate(360, 25)">
          {/* Dancing Lady 1 with odhni/veil */}
          <g transform="translate(0, 0) scale(0.85)">
            {/* Head & Jooda / Hair Bun */}
            <circle cx="40" cy="30" r="7" strokeWidth="1.2" />
            <circle cx="34" cy="28" r="4" fill="currentColor" opacity="0.4" />
            {/* Profile face & Nose ring */}
            <path d="M45 28 L48 30 L45 33" strokeWidth="0.9" />
            <circle cx="48" cy="31" r="1" fill="currentColor" />
            {/* Torso & Choli */}
            <path d="M40 37 L38 55 L44 55 Z" strokeWidth="1.2" />
            {/* Raised gracefully curved arms */}
            <path d="M38 42 C28 32 20 25 24 16 C26 12 32 15 36 22" strokeWidth="1.1" />
            <path d="M42 42 C52 35 62 30 65 22 C67 18 62 16 56 24" strokeWidth="1.1" />
            {/* Flared ghagra skirt */}
            <path
              d="M38 55 C22 75 12 95 8 112 C28 116 52 116 72 112 C68 95 58 75 44 55 Z"
              strokeWidth="1.3"
            />
            {/* Odhni (flowing veil) */}
            <path
              d="M36 28 C20 40 10 60 4 85 C14 90 20 75 22 60"
              strokeWidth="0.9"
              strokeDasharray="2 2"
              opacity="0.8"
            />
          </g>

          {/* Lady Musician with Veena / Tambura */}
          <g transform="translate(90, 8) scale(0.8)">
            {/* Seated figure */}
            <circle cx="40" cy="34" r="7" strokeWidth="1.2" />
            <path d="M40 41 L37 62 L45 62 Z" strokeWidth="1.2" />
            {/* Seated folded legs */}
            <path d="M35 62 C20 72 15 95 20 104 C40 106 60 106 75 104 C70 90 60 75 47 62" strokeWidth="1.3" />
            {/* Tambura / Long Instrument held diagonally */}
            <path d="M15 100 L68 25" strokeWidth="1.4" />
            <circle cx="18" cy="98" r="9" strokeWidth="1.2" />
            <path d="M68 25 L74 20 M65 28 L71 23" strokeWidth="1" />
            {/* Hands playing */}
            <path d="M38 46 L32 75 M44 48 L48 60" strokeWidth="1" />
          </g>
        </g>

        {/* 3. CENTER-RIGHT: Royal King on Horse (Rajput Equestrian King with Chhatra) */}
        <g transform="translate(620, 10)">
          {/* Horse */}
          <g transform="scale(0.88)">
            {/* Horse Body */}
            <path
              d="M45 75 C60 70 95 70 115 78 C125 90 120 105 108 112 C85 110 60 110 40 108 Z"
              strokeWidth="1.4"
            />
            {/* Horse Arching Neck & Regal Head */}
            <path
              d="M110 75 C120 60 128 42 135 32 C142 26 148 30 146 38 C142 48 135 60 125 78"
              strokeWidth="1.4"
            />
            {/* Horse Muzzle & Ears */}
            <path d="M148 30 L156 36 L148 42" strokeWidth="1.1" />
            <path d="M136 28 L138 20 L142 26" strokeWidth="1" />
            {/* Horse Tail flowing */}
            <path d="M42 80 C28 92 20 108 18 124 C24 122 30 105 38 92" strokeWidth="1.2" />
            {/* Prancing Horse Legs (front lifted, back planted) */}
            <path d="M50 108 L46 130 L40 130" strokeWidth="1.3" />
            <path d="M62 108 L60 130 L66 130" strokeWidth="1.3" />
            <path d="M102 108 L114 124 L122 120" strokeWidth="1.3" />
            <path d="M112 105 L126 114 L132 108" strokeWidth="1.3" />
            {/* Bridle & Reins */}
            <path d="M148 38 L100 58" strokeWidth="0.8" strokeDasharray="3 2" />

            {/* King / Royal Rider */}
            {/* Royal Turban (Pagri) with Sarpech jewel feather */}
            <path d="M85 30 C80 20 95 14 102 22 C105 28 98 34 88 34 Z" strokeWidth="1.3" />
            <path d="M96 16 L98 6 L102 12" strokeWidth="1" />
            <circle cx="98" cy="6" r="1.5" fill="currentColor" />
            {/* Face in profile */}
            <path d="M96 28 L100 32 L96 35" strokeWidth="0.9" />
            {/* Royal Angrakha robe & torso */}
            <path d="M88 34 L82 60 L98 60 L95 34 Z" strokeWidth="1.3" />
            {/* Arms holding reins & Royal Spear/Standard */}
            <path d="M88 40 L98 55" strokeWidth="1.2" />
            <path d="M92 42 L110 10" strokeWidth="1.4" />
            {/* Spear Tip / Royal pennant */}
            <path d="M110 10 L114 4 L118 10 Z" fill="currentColor" opacity="0.7" />
            <path d="M114 10 C124 12 128 18 122 22" strokeWidth="0.9" />
            {/* Royal Chhatra (Parasol held over king) */}
            <path d="M70 50 L55 -5" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
            <path d="M35 -5 C45 -18 65 -18 75 -5 Z" strokeWidth="1.2" opacity="0.8" />
            <path d="M55 -18 L55 -24" strokeWidth="1" opacity="0.8" />
          </g>
        </g>

        {/* 4. RIGHT: Royal Peacock & Flowering Tree */}
        <g transform="translate(960, 0)">
          {/* Facing-in Peacock */}
          <g transform="translate(30, 60) scale(0.65) scale(-1, 1)">
            <path d="M40 70 C30 50 35 30 50 20 C58 14 65 18 64 26 C62 38 52 50 56 68 Z" strokeWidth="1.3" />
            <path d="M58 14 L62 4 M60 14 L66 6 M62 15 L70 9" strokeWidth="0.9" />
            <circle cx="62" cy="4" r="1.5" fill="currentColor" />
            <circle cx="66" cy="6" r="1.5" fill="currentColor" />
            <circle cx="70" cy="9" r="1.5" fill="currentColor" />
            <path d="M66 22 L74 24" />
            <circle cx="60" cy="20" r="1" fill="currentColor" />
            <path d="M48 70 L46 95 M54 70 L56 95" strokeWidth="1.2" />
            <path d="M38 55 C20 65 5 80 -25 90" strokeWidth="1.1" />
            <path d="M36 58 C15 72 -5 88 -35 96" strokeWidth="1.1" />
            <path d="M34 62 C10 78 -12 94 -45 100" strokeWidth="1.1" />
            <ellipse cx="-25" cy="90" rx="4" ry="6" transform="rotate(-15 -25 90)" />
            <ellipse cx="-35" cy="96" rx="4" ry="6" transform="rotate(-10 -35 96)" />
            <ellipse cx="-45" cy="100" rx="4" ry="6" transform="rotate(-5 -45 100)" />
          </g>

          {/* Right Flowering Tree */}
          <g transform="translate(100, 0)">
            <path d="M50 126 C46 95 52 70 60 45" strokeWidth="1.4" />
            <path d="M62 126 C66 96 64 72 60 45" strokeWidth="1.4" />
            <path d="M58 80 C38 65 22 50 15 35" />
            <path d="M60 65 C78 52 95 40 105 25" />
            <circle cx="15" cy="35" r="13" strokeDasharray="3 3" opacity="0.7" />
            <circle cx="60" cy="22" r="16" strokeDasharray="3 3" opacity="0.7" />
            <circle cx="105" cy="25" r="14" strokeDasharray="3 3" opacity="0.7" />
            <circle cx="15" cy="35" r="3" fill="currentColor" />
            <circle cx="60" cy="22" r="3.5" fill="currentColor" />
            <circle cx="105" cy="25" r="3" fill="currentColor" />
          </g>
        </g>
      </svg>
    </div>
  );
}
