import { cn } from "@/lib/utils";

/**
 * FOOTER ROYAL MURAL ART
 *
 * Direct vector recreation of the royal Indian palace garden mural:
 * - Left pink pavilion with perched peacock & palm tree
 * - Central-right domed classical chhatri with majestic crowned peacock
 * - Broadleaf tropical palms & flowering rose garden baseline
 * - Crafted in delicate pastel rose, antique gold, emerald and royal blue.
 */
export default function FooterRoyalMural({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full overflow-hidden", className)}
    >
      <svg
        viewBox="0 0 1400 360"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          {/* Subtle background mist gradient */}
          <linearGradient id="mural-mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF4E6" stopOpacity="0" />
            <stop offset="60%" stopColor="#F5E8D6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ECD9C2" stopOpacity="0.8" />
          </linearGradient>

          {/* Pavilion Pink Stone Gradient */}
          <linearGradient id="pink-stone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F1D2CE" />
            <stop offset="50%" stopColor="#E6BFB8" />
            <stop offset="100%" stopColor="#D4A69E" />
          </linearGradient>

          {/* Peacock Blue & Gold Gradients */}
          <linearGradient id="peacock-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2555A8" />
            <stop offset="100%" stopColor="#183B7E" />
          </linearGradient>

          <linearGradient id="peacock-tail" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2C8875" />
            <stop offset="50%" stopColor="#226E5F" />
            <stop offset="100%" stopColor="#1B5549" />
          </linearGradient>
        </defs>

        {/* Distant Trees Silhouette in Soft Grey-Rose */}
        <g opacity="0.35">
          <ellipse cx="440" cy="110" rx="140" ry="45" fill="#D6C4B8" />
          <ellipse cx="490" cy="85" rx="90" ry="32" fill="#CFBCB0" />
          <path d="M430 110 Q420 180 405 280" stroke="#C4B0A4" strokeWidth="6" />
          <ellipse cx="1200" cy="140" rx="90" ry="60" fill="#D2C0B4" />
        </g>

        {/* =========================================================
            1. LEFT PAVILION & PERCHED PEACOCK (approx x: 140 - 450)
            ========================================================= */}
        <g id="left-pavilion-group">
          {/* Palm tree behind/beside pavilion */}
          <g id="left-palm">
            {/* Curved trunk */}
            <path
              d="M190 340 C175 260 178 190 205 130"
              stroke="#8D6E53"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M190 340 C175 260 178 190 205 130"
              stroke="#A88B70"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Palm Fronds radiating */}
            <g transform="translate(205, 130)" stroke="#4E7854" strokeWidth="2.5" fill="none">
              {/* Top and side fronds */}
              <path d="M0 0 C-40 -40 -90 -30 -120 10" strokeWidth="3" />
              <path d="M0 0 C-20 -50 -50 -80 -95 -75" strokeWidth="3" />
              <path d="M0 0 C10 -60 20 -90 -10 -115" strokeWidth="3" />
              <path d="M0 0 C40 -60 70 -75 110 -60" strokeWidth="3" />
              <path d="M0 0 C60 -40 100 -30 130 15" strokeWidth="3" />
              <path d="M0 0 C40 -10 80 15 95 60" strokeWidth="2.5" />
              {/* Leaves pinnae along fronds */}
              <path d="M-60 -25 L-75 -10 M-80 -20 L-95 -5 M-40 -35 L-55 -20" stroke="#68936E" strokeWidth="2" />
              <path d="M-40 -60 L-55 -45 M-65 -70 L-80 -55" stroke="#68936E" strokeWidth="2" />
              <path d="M20 -60 L35 -75 M50 -55 L65 -70 M75 -40 L90 -55" stroke="#68936E" strokeWidth="2" />
            </g>
          </g>

          {/* Left Pavilion (Pink Stone Doorway Architecture) */}
          <g id="left-doorway" transform="translate(180, 150)">
            {/* Pediment Roof */}
            <path d="M0 45 L130 0 L260 45 Z" fill="url(#pink-stone)" stroke="#BA8C84" strokeWidth="2" />
            <rect x="15" y="45" width="230" height="15" fill="#E4BBB4" stroke="#BA8C84" strokeWidth="1.5" />
            {/* Moulding Dentils */}
            <line x1="25" y1="52" x2="235" y2="52" stroke="#BA8C84" strokeWidth="2" strokeDasharray="6 6" />

            {/* Left & Right Fluted Pilasters */}
            <rect x="25" y="60" width="36" height="150" fill="url(#pink-stone)" stroke="#BA8C84" strokeWidth="1.5" />
            <line x1="37" y1="65" x2="37" y2="205" stroke="#D19E96" strokeWidth="1.5" />
            <line x1="49" y1="65" x2="49" y2="205" stroke="#D19E96" strokeWidth="1.5" />

            <rect x="199" y="60" width="36" height="150" fill="url(#pink-stone)" stroke="#BA8C84" strokeWidth="1.5" />
            <line x1="211" y1="65" x2="211" y2="205" stroke="#D19E96" strokeWidth="1.5" />
            <line x1="223" y1="65" x2="223" y2="205" stroke="#D19E96" strokeWidth="1.5" />

            {/* Central Opening with Arched Inset */}
            <rect x="61" y="60" width="138" height="150" fill="#F8EADB" opacity="0.6" stroke="#D6AFA7" strokeWidth="1" />
            <path d="M75 140 L75 85 Q130 65 185 85 L185 140 Z" fill="#EBD2C5" opacity="0.5" />
          </g>

          {/* Left Peacock Perched on Pavilion Roof */}
          <g id="left-peacock" transform="translate(290, 115)">
            {/* Perched Body */}
            <ellipse cx="50" cy="50" rx="22" ry="16" fill="#C59648" stroke="#9A6F28" strokeWidth="1.5" transform="rotate(-15 50 50)" />
            {/* Neck & Head facing left */}
            <path
              d="M60 42 C68 28 66 12 56 4 C50 -1 44 2 46 10 C48 20 40 32 38 42 Z"
              fill="#2A5C94"
              stroke="#1C406B"
              strokeWidth="1.5"
            />
            {/* Head Crest */}
            <line x1="53" y1="0" x2="52" y2="-10" stroke="#2A5C94" strokeWidth="1.5" />
            <line x1="55" y1="1" x2="57" y2="-9" stroke="#2A5C94" strokeWidth="1.5" />
            <circle cx="52" cy="-10" r="2.2" fill="#2A5C94" />
            <circle cx="57" cy="-9" r="2.2" fill="#2A5C94" />
            {/* Beak & Eye */}
            <path d="M44 4 L36 6 L44 9 Z" fill="#D4AF37" />
            <circle cx="49" cy="4" r="1.5" fill="#FFF" />
            <circle cx="49" cy="4" r="0.8" fill="#111" />

            {/* Trailing Tail Feather Train cascading down */}
            <path
              d="M42 55 C30 80 15 130 -8 180 C-4 190 8 180 18 160 C38 120 48 85 52 60 Z"
              fill="url(#peacock-tail)"
              stroke="#175043"
              strokeWidth="1.5"
            />
            {/* Golden scalloped feather eyes */}
            <ellipse cx="28" cy="90" rx="5" ry="7" fill="#D4AF37" stroke="#175043" strokeWidth="1" />
            <ellipse cx="18" cy="125" rx="5" ry="7" fill="#D4AF37" stroke="#175043" strokeWidth="1" />
            <ellipse cx="6" cy="155" rx="5" ry="7" fill="#D4AF37" stroke="#175043" strokeWidth="1" />
            <circle cx="28" cy="90" r="2.5" fill="#1C406B" />
            <circle cx="18" cy="125" r="2.5" fill="#1C406B" />
            <circle cx="6" cy="155" r="2.5" fill="#1C406B" />

            {/* Feet holding cornice */}
            <line x1="48" y1="64" x2="48" y2="78" stroke="#8D6E53" strokeWidth="2" />
            <line x1="56" y1="62" x2="56" y2="76" stroke="#8D6E53" strokeWidth="2" />
          </g>
        </g>

        {/* =========================================================
            2. CENTRAL-RIGHT CHHATRI & GLORIOUS PEACOCK (x: 700 - 1050)
            ========================================================= */}
        <g id="center-right-pavilion-group">
          {/* Tall background palm rising above chhatri */}
          <g id="center-palm">
            <path
              d="M980 340 C1010 240 1025 150 1010 60"
              stroke="#8D6E53"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M980 340 C1010 240 1025 150 1010 60"
              stroke="#A88B70"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <g transform="translate(1010, 60)" stroke="#47734E" strokeWidth="3" fill="none">
              <path d="M0 0 C-40 -40 -100 -30 -140 10" />
              <path d="M0 0 C-20 -60 -60 -90 -110 -80" />
              <path d="M0 0 C20 -70 40 -100 20 -130" />
              <path d="M0 0 C50 -60 90 -80 135 -60" />
              <path d="M0 0 C70 -30 120 -20 150 30" />
              {/* Detailed leaves */}
              <path d="M-60 -30 L-75 -15 M-90 -20 L-105 -5 M-40 -50 L-55 -35" stroke="#68936E" strokeWidth="2" />
              <path d="M40 -50 L55 -65 M70 -40 L85 -55 M95 -20 L110 -35" stroke="#68936E" strokeWidth="2" />
            </g>
          </g>

          {/* Classical Pink Chhatri Colonnade Architecture */}
          <g id="chhatri-pavilion" transform="translate(710, 110)">
            {/* Domed Roof (Cupola) */}
            <path
              d="M20 70 C20 15 130 -15 190 -15 C250 -15 360 15 360 70 Z"
              fill="url(#pink-stone)"
              stroke="#BA8C84"
              strokeWidth="2.5"
            />
            {/* Top Finial */}
            <path d="M190 -15 L190 -35 M184 -35 L196 -35" stroke="#BA8C84" strokeWidth="3" />
            <circle cx="190" cy="-40" r="6" fill="#D4AF37" stroke="#BA8C84" strokeWidth="1.5" />

            {/* Cornice under dome */}
            <rect x="0" y="70" width="380" height="20" fill="#E6BFB8" stroke="#BA8C84" strokeWidth="2" rx="3" />
            <line x1="15" y1="80" x2="365" y2="80" stroke="#BA8C84" strokeWidth="2" strokeDasharray="8 6" />

            {/* Four Classical Fluted Columns */}
            {/* Column 1 */}
            <rect x="30" y="90" width="32" height="150" fill="url(#pink-stone)" stroke="#BA8C84" strokeWidth="2" />
            <line x1="41" y1="95" x2="41" y2="235" stroke="#D19E96" strokeWidth="1.5" />
            <line x1="51" y1="95" x2="51" y2="235" stroke="#D19E96" strokeWidth="1.5" />
            <rect x="24" y="88" width="44" height="8" fill="#D4A69E" />
            <rect x="24" y="234" width="44" height="10" fill="#D4A69E" />

            {/* Column 2 */}
            <rect x="115" y="90" width="30" height="150" fill="url(#pink-stone)" stroke="#BA8C84" strokeWidth="2" />
            <line x1="125" y1="95" x2="125" y2="235" stroke="#D19E96" strokeWidth="1.5" />
            <line x1="135" y1="95" x2="135" y2="235" stroke="#D19E96" strokeWidth="1.5" />
            <rect x="109" y="88" width="42" height="8" fill="#D4A69E" />
            <rect x="109" y="234" width="42" height="10" fill="#D4A69E" />

            {/* Column 3 */}
            <rect x="235" y="90" width="30" height="150" fill="url(#pink-stone)" stroke="#BA8C84" strokeWidth="2" />
            <line x1="245" y1="95" x2="245" y2="235" stroke="#D19E96" strokeWidth="1.5" />
            <line x1="255" y1="95" x2="255" y2="235" stroke="#D19E96" strokeWidth="1.5" />
            <rect x="229" y="88" width="42" height="8" fill="#D4A69E" />
            <rect x="229" y="234" width="42" height="10" fill="#D4A69E" />

            {/* Column 4 */}
            <rect x="318" y="90" width="32" height="150" fill="url(#pink-stone)" stroke="#BA8C84" strokeWidth="2" />
            <line x1="329" y1="95" x2="329" y2="235" stroke="#D19E96" strokeWidth="1.5" />
            <line x1="339" y1="95" x2="339" y2="235" stroke="#D19E96" strokeWidth="1.5" />
            <rect x="312" y="88" width="44" height="8" fill="#D4A69E" />
            <rect x="312" y="234" width="44" height="10" fill="#D4A69E" />

            {/* Plinth Base */}
            <rect x="10" y="240" width="360" height="15" fill="#D4A69E" stroke="#BA8C84" strokeWidth="1.5" />
          </g>

          {/* Grand Peacock Standing on Top of Chhatri Dome */}
          <g id="dome-peacock" transform="translate(730, 70)">
            {/* Peacock Legs standing firmly on dome */}
            <line x1="75" y1="46" x2="80" y2="68" stroke="#C59648" strokeWidth="2.5" />
            <line x1="110" y1="48" x2="115" y2="70" stroke="#C59648" strokeWidth="2.5" />
            {/* Claws */}
            <path d="M76 68 L84 68 M80 66 L80 72" stroke="#9A6F28" strokeWidth="2" />
            <path d="M111 70 L119 70 M115 68 L115 74" stroke="#9A6F28" strokeWidth="2" />

            {/* Regal Upright Body */}
            <path
              d="M48 24 C54 -2 38 -15 28 -25 C20 -32 15 -28 17 -18 C20 -4 30 10 40 28 C45 36 60 48 85 46 C115 44 140 30 150 15 C130 10 90 12 60 18 Z"
              fill="url(#peacock-blue)"
              stroke="#132E64"
              strokeWidth="2"
            />
            {/* Golden-Wing Saddle */}
            <ellipse cx="90" cy="22" rx="36" ry="16" fill="#D4AF37" stroke="#A88218" strokeWidth="1.5" transform="rotate(8 90 22)" />
            {/* Wing scalloped texture */}
            <path d="M65 20 Q75 12 85 20 Q95 12 105 20 Q115 12 125 20" stroke="#84620A" strokeWidth="1.2" />
            <path d="M70 26 Q80 18 90 26 Q100 18 110 26 Q120 18 130 26" stroke="#84620A" strokeWidth="1.2" />

            {/* Crowned Crest on Head */}
            <line x1="26" y1="-28" x2="23" y2="-42" stroke="#2555A8" strokeWidth="1.8" />
            <line x1="28" y1="-27" x2="28" y2="-43" stroke="#2555A8" strokeWidth="1.8" />
            <line x1="30" y1="-27" x2="33" y2="-41" stroke="#2555A8" strokeWidth="1.8" />
            <circle cx="23" cy="-42" r="2.8" fill="#2555A8" />
            <circle cx="28" cy="-43" r="2.8" fill="#2555A8" />
            <circle cx="33" cy="-41" r="2.8" fill="#2555A8" />

            {/* Beak and Eye */}
            <path d="M16 -23 L6 -21 L16 -17 Z" fill="#D4AF37" stroke="#84620A" strokeWidth="1" />
            <circle cx="23" cy="-22" r="2.2" fill="#FFF" />
            <circle cx="23" cy="-22" r="1.1" fill="#111" />

            {/* Glorious Emerald & Turquoise Feather Train Sweeping Right & Down */}
            <path
              d="M110 25 C160 22 230 35 300 70 C340 92 365 120 375 155 C355 160 320 135 270 100 C210 60 150 40 100 35 Z"
              fill="url(#peacock-tail)"
              stroke="#13473B"
              strokeWidth="2"
            />
            {/* Intricate Peacock Feather Eyes radiating across train */}
            <g id="feather-eyes">
              {[
                { x: 155, y: 38, rot: 15 },
                { x: 195, y: 48, rot: 20 },
                { x: 235, y: 62, rot: 28 },
                { x: 275, y: 82, rot: 35 },
                { x: 315, y: 110, rot: 42 },
                { x: 345, y: 140, rot: 50 },
                { x: 180, y: 44, rot: 18 },
                { x: 220, y: 56, rot: 25 },
                { x: 260, y: 74, rot: 32 },
                { x: 295, y: 98, rot: 40 },
                { x: 330, y: 126, rot: 48 },
              ].map((eye, i) => (
                <g key={i} transform={`translate(${eye.x}, ${eye.y}) rotate(${eye.rot})`}>
                  {/* Outer emerald border */}
                  <ellipse cx="0" cy="0" rx="8" ry="11" fill="#2E8B7A" stroke="#13473B" strokeWidth="1.2" />
                  {/* Golden-bronze ring */}
                  <ellipse cx="0" cy="0" rx="6" ry="8.5" fill="#D4AF37" />
                  {/* Royal Blue Inner Pupil */}
                  <ellipse cx="0" cy="0" rx="3.5" ry="5" fill="#183B7E" />
                  <circle cx="0" cy="-1.5" r="1.5" fill="#2555A8" />
                </g>
              ))}
            </g>
          </g>
        </g>

        {/* =========================================================
            3. RIGHT TROPICAL BANANA PALMS & BROADLEAF FLORA (x: 1080 - 1380)
            ========================================================= */}
        <g id="right-banana-palms" transform="translate(1080, 120)">
          {/* Main Banana Plant Stem */}
          <path d="M140 230 C150 160 160 90 180 30" stroke="#608665" strokeWidth="10" strokeLinecap="round" />
          {/* Huge Tropical Banana Leaves */}
          <g stroke="#2C5B33" strokeWidth="2.5" fill="#4B7C53">
            {/* Top Leaf */}
            <path d="M180 30 C150 -30 90 -60 30 -50 C60 -20 120 10 180 30 Z" />
            <line x1="180" y1="30" x2="30" y2="-50" stroke="#77A87F" strokeWidth="2.5" />
            {/* Right Leaf */}
            <path d="M180 30 C220 -20 270 -30 310 10 C270 20 220 30 180 30 Z" />
            <line x1="180" y1="30" x2="310" y2="10" stroke="#77A87F" strokeWidth="2.5" />
            {/* Bottom-left arching leaf */}
            <path d="M170 70 C120 40 60 60 10 110 C50 110 110 90 170 70 Z" />
            <line x1="170" y1="70" x2="10" y2="110" stroke="#77A87F" strokeWidth="2.5" />
            {/* Bottom-right arching leaf */}
            <path d="M175 90 C220 70 270 90 300 150 C260 140 210 120 175 90 Z" />
            <line x1="175" y1="90" x2="300" y2="150" stroke="#77A87F" strokeWidth="2.5" />
          </g>
        </g>

        {/* =========================================================
            4. CONTINUOUS BOTANICAL GARDEN BASELINE (Roses, Marigolds & Shrubs)
            ========================================================= */}
        <g id="garden-baseline" transform="translate(0, 270)">
          {/* Ground Foliage Bushes */}
          {Array.from({ length: 28 }).map((_, idx) => {
            const x = idx * 52 + 10;
            const h = 40 + ((idx * 17) % 35);
            return (
              <g key={idx} transform={`translate(${x}, ${70 - h})`}>
                {/* Bush Stem & leaves */}
                <path d={`M10 ${h} Q15 ${h / 2} 10 0`} stroke="#567E5B" strokeWidth="2" />
                <ellipse cx="4" cy="18" rx="7" ry="14" fill="#6B9370" transform="rotate(-35 4 18)" />
                <ellipse cx="16" cy="18" rx="7" ry="14" fill="#6B9370" transform="rotate(35 16 18)" />

                {/* Pink Rose or Orange Marigold Bloom */}
                {idx % 2 === 0 ? (
                  /* Pink Rose */
                  <g transform="translate(10, 0)">
                    <circle cx="0" cy="0" r="9" fill="#E8929A" stroke="#C9646E" strokeWidth="1.2" />
                    <circle cx="0" cy="0" r="5.5" fill="#F4B4BA" />
                    <path d="M-3 -3 Q0 -6 3 -3 Q6 0 3 3 Q0 6 -3 3 Z" fill="#C9646E" />
                  </g>
                ) : (
                  /* Golden Marigold */
                  <g transform="translate(10, 0)">
                    <circle cx="0" cy="0" r="8" fill="#F5A623" stroke="#D07F08" strokeWidth="1.2" />
                    <circle cx="0" cy="0" r="4.5" fill="#F8D168" />
                    <circle cx="0" cy="0" r="2" fill="#D07F08" />
                  </g>
                )}
              </g>
            );
          })}

          {/* Golden grass baseline */}
          <path
            d="M0 72 C200 68 400 74 600 70 C800 66 1000 72 1200 68 C1300 70 1400 72 1400 72 L1400 90 L0 90 Z"
            fill="#EADBCB"
            opacity="0.75"
          />
        </g>
      </svg>
    </div>
  );
}
