import { cn } from "@/lib/utils";

/**
 * An elegant, anatomically realistic female hand silhouette with diamond bangles,
 * reaching gracefully towards the brand mark in TheReach section.
 */
export function ReachingHand({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 340"
      aria-hidden="true"
      focusable="false"
      className={cn("h-auto w-full", className)}
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill="currentColor" stroke="none">
        {/* Forearm & Wrist flowing into palm */}
        <path
          d="M -30 250
             C 30 240, 85 228, 125 208
             C 155 192, 178 180, 198 174
             C 215 168, 230 162, 238 152
             C 246 142, 248 128, 242 118
             C 234 105, 218 102, 198 110
             C 170 120, 138 135, 108 150
             C 72 168, 25 185, -30 195 Z"
        />

        {/* Index Finger (Tapered & graceful) */}
        <path
          d="M 228 118 
             C 250 102, 288 82, 332 60
             C 350 50, 372 40, 386 34
             C 394 30, 400 34, 396 41
             C 391 50, 375 62, 355 76
             C 318 102, 275 128, 238 140 Z"
        />

        {/* Middle Finger (Longest & elegant) */}
        <path
          d="M 235 132 
             C 260 120, 305 100, 352 80
             C 376 70, 402 58, 418 50
             C 426 46, 432 50, 428 57
             C 421 68, 401 84, 376 100
             C 332 128, 280 152, 242 158 Z"
        />

        {/* Ring Finger */}
        <path
          d="M 238 146 
             C 262 138, 304 124, 345 108
             C 368 98, 392 88, 404 82
             C 410 79, 415 83, 412 89
             C 405 97, 385 112, 362 126
             C 322 150, 275 168, 242 170 Z"
        />

        {/* Little (Pinky) Finger */}
        <path
          d="M 235 160 
             C 258 156, 292 146, 325 134
             C 344 126, 364 118, 374 114
             C 379 112, 383 116, 379 121
             C 373 128, 355 140, 335 152
             C 300 172, 260 182, 232 182 Z"
        />

        {/* Thumb (Swung down gracefully) */}
        <path
          d="M 185 165 
             C 200 180, 218 202, 234 222
             C 243 234, 252 248, 257 256
             C 260 262, 254 265, 248 261
             C 238 253, 222 236, 206 216
             C 188 194, 174 176, 166 166 Z"
        />

        {/* Royal Indian Diamond Bangles around Wrist */}
        <g stroke="currentColor" strokeWidth="2.5" fill="none" opacity="0.85">
          <ellipse cx="130" cy="172" rx="14" ry="30" transform="rotate(-20 130 172)" />
          <ellipse cx="114" cy="178" rx="14" ry="30" transform="rotate(-20 114 178)" />
          <ellipse cx="98" cy="184" rx="14" ry="30" transform="rotate(-20 98 184)" />
        </g>
      </g>
    </svg>
  );
}
