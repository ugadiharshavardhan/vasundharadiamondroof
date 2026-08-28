import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The single responsive container. Grid gutters step 24 → 40 → 64px and the
 * content column caps at --container-content.
 */
export default function Container({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "nav";
}) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-[var(--container-content)] px-6 md:px-10 lg:px-16",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
