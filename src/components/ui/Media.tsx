import Image from "next/image";
import PlaceholderArt from "./PlaceholderArt";
import { IMAGE_SIZES, type ImageSizePreset } from "@/lib/performance";
import type { AssetRef } from "@/data/assets";
import { cn } from "@/lib/utils";

type Ratio = "hero" | "portrait" | "square" | "landscape" | "wide";

const RATIO_CLASS: Record<Ratio, string> = {
  hero: "aspect-[16/10]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[3/2]",
  wide: "aspect-[21/9]",
};

/**
 * The only image primitive. Takes an AssetRef from src/data/assets.ts and
 * renders either the real photograph or the placeholder plate, at a fixed
 * aspect ratio so the layout never shifts when real assets land.
 *
 * `priority` marks the LCP image — set it on the first hero only, never on
 * anything below the fold.
 *
 * `treatment="warm"` grades the photograph toward the house's reference
 * light: a gold glow from the upper right, an oxblood shadow settling into
 * the lower left, and a hair more contrast and saturation. It is a NORMAL-
 * blend overlay on purpose — a mix-blend layer breaks against the GSAP
 * reveals that wrap most Media on the site. Use it on hero and editorial
 * imagery; leave archive scans and document shots untreated.
 */
export default function Media({
  asset,
  ratio,
  sizes = "full",
  priority = false,
  treatment = "none",
  className,
}: {
  asset: AssetRef;
  ratio: Ratio;
  sizes?: ImageSizePreset;
  priority?: boolean;
  treatment?: "none" | "warm";
  className?: string;
}) {
  const warm = treatment === "warm";

  return (
    <div className={cn("relative overflow-hidden", RATIO_CLASS[ratio], className)}>
      {asset.src ? (
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={IMAGE_SIZES[sizes]}
          className={cn(
            "object-cover",
            warm && "[filter:saturate(1.06)_contrast(1.03)_brightness(0.99)]",
          )}
        />
      ) : (
        <>
          <PlaceholderArt
            tone={asset.tone}
            variant={asset.variant}
            className="h-full w-full"
          />
          {/* Keeps the description available to assistive tech while the
              real photograph is still outstanding. */}
          <span className="sr-only">{asset.alt}</span>
        </>
      )}

      {warm && asset.src ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_72%_18%,color-mix(in_srgb,var(--color-brand-gold-soft)_16%,transparent),transparent_55%),linear-gradient(202deg,transparent_42%,color-mix(in_srgb,var(--color-brand-oxblood)_30%,transparent))]"
        />
      ) : null}
    </div>
  );
}
