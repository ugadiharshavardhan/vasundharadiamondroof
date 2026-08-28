import Link from "next/link";
import Image from "next/image";
import { brandAssets } from "@/data/assets";
import { cn } from "@/lib/utils";

/**
 * Renders the supplied logo file when one exists, and a typographic wordmark
 * until then. Swapping in the real lockup is a one-line change in data/assets.
 */
export default function Logo({ inverse = false }: { inverse?: boolean }) {
  const asset = inverse ? brandAssets.logoInverse : brandAssets.logoPrimary;

  return (
    <Link
      href="/"
      className="flex flex-col leading-none"
      aria-label="Vasundhara Diamond Roofs — home"
    >
      {asset.src ? (
        <Image src={asset.src} alt={asset.alt} width={190} height={44} priority />
      ) : (
        <>
          <span
            className={cn(
              "font-display text-2xl tracking-wide md:text-[1.7rem]",
              inverse ? "text-text-inverse" : "text-text",
            )}
          >
            Vasundhara
          </span>
          <span
            className={cn(
              "mt-1 text-[0.6rem] font-semibold tracking-[0.4em] uppercase",
              inverse ? "text-accent-light" : "text-accent",
            )}
          >
            Diamond Roofs
          </span>
        </>
      )}
    </Link>
  );
}
