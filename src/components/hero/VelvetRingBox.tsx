"use client";

import { cn } from "@/lib/utils";

interface VelvetRingBoxProps {
  className?: string;
}

/**
 * VINTAGE DUSTY ROSE VELVET RING BOX
 * 
 * An exquisite photorealistic vintage dusty rose velvet ring presentation box
 * inspired by luxury fine-jewellery bridal ring cases.
 * 
 * Features:
 * - Stepped bevelled French velvet casing with piped corded seam
 * - Plush pillowed velvet cushion bed
 * - Front velvet cushion lip overlay that naturally occludes the lower ring band
 *   so the 3D ring appears authentically inserted into the velvet slot.
 */
export default function VelvetRingBox({ className }: VelvetRingBoxProps) {
  return (
    <div className={cn("relative mx-auto select-none", className)}>
      {/* 1. Ambient Contact Shadow under Box */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 w-[90%] h-12 rounded-[50%] bg-[radial-gradient(closest-side,rgba(70,30,45,0.4)_0%,rgba(100,50,65,0.15)_60%,transparent_100%)] blur-md"
      />

      {/* 2. Main 3D Velvet Box Case */}
      <div className="relative w-[260px] sm:w-[290px] md:w-[310px] aspect-square rounded-[28px] p-2.5 sm:p-3 bg-[linear-gradient(145deg,#df9fb3_0%,#c98499_40%,#ad667d_75%,#8c4a60_100%)] shadow-[0_24px_60px_-15px_rgba(90,35,55,0.45),inset_0_2px_4px_rgba(255,255,255,0.4)] border border-[rgba(255,225,235,0.35)] [transform:rotateX(24deg)_rotateZ(-4deg)] [transform-style:preserve-3d]">
        
        {/* Box Base Edge Bevel */}
        <div className="absolute inset-0 rounded-[28px] border-2 border-[rgba(255,255,255,0.25)] pointer-events-none" />

        {/* Stepped Inner Velvet Tier with Piped Trim */}
        <div className="relative w-full h-full rounded-[22px] p-2.5 bg-[linear-gradient(145deg,#c68297_0%,#b16b81_50%,#945066_100%)] shadow-[inset_0_3px_8px_rgba(60,20,35,0.4),0_6px_16px_rgba(80,25,45,0.3)] border border-[rgba(255,220,230,0.3)]">
          
          {/* Piped Corded Border Rib */}
          <div className="absolute inset-1.5 rounded-[18px] border-2 border-dashed border-[rgba(255,235,242,0.45)] pointer-events-none shadow-[inset_0_1px_2px_rgba(255,255,255,0.3)]" />

          {/* Plush Velvet Pillow Cushion */}
          <div className="relative w-full h-full rounded-[16px] bg-[radial-gradient(ellipse_at_40%_35%,#e8a9bc_0%,#cf869c_45%,#ab6077_85%,#78364b_100%)] shadow-[inset_0_4px_16px_rgba(50,15,28,0.5),0_4px_12px_rgba(60,20,35,0.25)] flex flex-col justify-center items-center overflow-hidden">
            
            {/* Top/Rear Velvet Cushion Roll */}
            <div className="w-[88%] h-[42%] rounded-t-[14px] bg-[linear-gradient(180deg,#e8a9bc_0%,#c77d94_60%,#8a435a_100%)] shadow-[0_4px_10px_rgba(40,10,22,0.4),inset_0_2px_4px_rgba(255,255,255,0.35)]" />
            
            {/* Central Deep Velvet Slot Groove */}
            <div className="relative w-[78%] h-[8px] -my-[3px] z-0 rounded-full bg-[#300e1b] shadow-[inset_0_3px_6px_#15040a,0_0_8px_rgba(30,8,16,0.8)] border-y border-[rgba(90,30,48,0.6)]" />

            {/* Bottom/Front Velvet Cushion Roll */}
            <div className="w-[88%] h-[42%] rounded-b-[14px] bg-[linear-gradient(180deg,#7a354b_0%,#bd748b_40%,#d895aa_100%)] shadow-[inset_0_-2px_4px_rgba(255,255,255,0.25),0_-3px_8px_rgba(40,10,22,0.35)]" />

            {/* Soft velvet light sheen */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.35)_0%,transparent_60%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Foreground velvet cushion lip overlay.
 * Placed on top of the 3D Canvas (z-index: 10) so the lower ring band
 * naturally dips behind the plush front velvet cushion!
 */
export function VelvetCushionForegroundLip({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 select-none",
        className
      )}
    >
      <div className="relative w-[260px] sm:w-[290px] md:w-[310px] aspect-square [transform:rotateX(24deg)_rotateZ(-4deg)] [transform-style:preserve-3d]">
        <div className="absolute inset-0 p-2.5 sm:p-3">
          <div className="w-full h-full p-2.5">
            <div className="relative w-full h-full flex flex-col justify-end items-center overflow-hidden rounded-[16px]">
              {/* Front Velvet Pillow Lip Occluder */}
              <div className="w-[88%] h-[48%] rounded-b-[14px] bg-[linear-gradient(180deg,#7a354b_0%,#bd748b_35%,#d895aa_100%)] shadow-[inset_0_-2px_4px_rgba(255,255,255,0.3),0_-4px_12px_rgba(40,10,22,0.45)] border-t border-[rgba(255,200,220,0.2)]">
                {/* Velvet Crease Shadow directly over the slot */}
                <div className="w-full h-1.5 bg-gradient-to-b from-[#300e1b]/80 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
