"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Hides the global chrome (Header, Footer) on routes that supply their own.
 *
 * `/landing` is a full-viewport cinematic hero with its own top bar and
 * scroll cue; the floating nav pill and the mural footer would both fight
 * it. Wrapping each of them in <SiteChrome> keeps every other route
 * untouched, and — because the wrapped element is passed as `children` —
 * the Footer stays a Server Component; it's just not mounted here.
 */
const CHROMELESS_ROUTES = new Set<string>(["/landing"]);

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname && CHROMELESS_ROUTES.has(pathname)) return null;
  return <>{children}</>;
}
