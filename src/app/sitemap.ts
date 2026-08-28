import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { NAV_LINKS } from "@/components/navigation/nav-links";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return NAV_LINKS.map((link) => ({
    url: new URL(link.href, SITE_URL).toString(),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: link.href === "/" ? 1 : 0.8,
  }));
}
