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
 */
export default function Media({
  asset,
  ratio,
  sizes = "full",
  priority = false,
  className,
}: {
  asset: AssetRef;
  ratio: Ratio;
  sizes?: ImageSizePreset;
  priority?: boolean;
  className?: string;
}) {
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
          className="object-cover"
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
    </div>
  );
}
