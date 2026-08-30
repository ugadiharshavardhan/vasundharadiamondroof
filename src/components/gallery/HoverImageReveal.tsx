"use client";

import { useRef, useState, useCallback, useEffect, useMemo, type CSSProperties } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  type Transition as MotionTransition,
} from "framer-motion";

export interface HoverItem {
  text?: string;
  image?: { src?: string; srcSet?: string; alt?: string };
  link?: string;
}

export interface ItemsValue {
  itemCount?: number;
  [key: string]: unknown;
}

const MAX_ITEMS = 6;

export interface FontValue {
  fontFamily?: string;
  fontWeight?: number | string;
  fontSize?: number | string;
  letterSpacing?: number | string;
  lineHeight?: number | string;
  textAlign?: CSSProperties["textAlign"];
  [key: string]: unknown;
}

export interface HoverImageRevealProps {
  items?: ItemsValue;
  font?: FontValue;
  textColor?: string;
  dimColor?: string;
  align?: "left" | "center" | "right";
  rowGap?: number;
  imageWidth?: number;
  imageHeight?: number;
  rounded?: number;
  offsetX?: number;
  offsetY?: number;
  followStrength?: number;
  transition?: MotionTransition;
  backgroundColor?: string;
  style?: CSSProperties;
}

export const VASUNDHARA_GALLERY_ITEMS_DATA: { text: string; src: string; link: string }[] = [
  {
    text: "WEDDING COLLECTION",
    src: "/images/drive/VD 12.03.25_96762 copy.jpg",
    link: "/wedding",
  },
  {
    text: "ROYAL HERITAGE JEWELLERY",
    src: "/images/drive/VD 12.03.25_96666 copy.jpg",
    link: "/collections",
  },
  {
    text: "SUMMER & DAILY WEAR",
    src: "/images/summer/VD 11.03.25_ 1147 copy.jpg",
    link: "/collections#contemporary-heritage",
  },
  {
    text: "HANDCRAFTED MASTERPIECES",
    src: "/images/drive/VD 12.03.25_97147 copy.jpg",
    link: "/craftsmanship",
  },
  {
    text: "THE ROYAL ARCHIVE",
    src: "/images/drive/VD 12.03.25_97126 copy.jpg",
    link: "/about#archive",
  },
  {
    text: "PRIVATE COMMISSIONS",
    src: "/images/collections/Vasundara Juwel's opening Ceremony_24 SNAPS_AUG_177.jpg",
    link: "/contact",
  },
];

const DEFAULT_ITEMS: ItemsValue = {
  itemCount: 6,
  item1: {
    text: VASUNDHARA_GALLERY_ITEMS_DATA[0].text,
    image: { src: VASUNDHARA_GALLERY_ITEMS_DATA[0].src },
    link: VASUNDHARA_GALLERY_ITEMS_DATA[0].link,
  },
  item2: {
    text: VASUNDHARA_GALLERY_ITEMS_DATA[1].text,
    image: { src: VASUNDHARA_GALLERY_ITEMS_DATA[1].src },
    link: VASUNDHARA_GALLERY_ITEMS_DATA[1].link,
  },
  item3: {
    text: VASUNDHARA_GALLERY_ITEMS_DATA[2].text,
    image: { src: VASUNDHARA_GALLERY_ITEMS_DATA[2].src },
    link: VASUNDHARA_GALLERY_ITEMS_DATA[2].link,
  },
  item4: {
    text: VASUNDHARA_GALLERY_ITEMS_DATA[3].text,
    image: { src: VASUNDHARA_GALLERY_ITEMS_DATA[3].src },
    link: VASUNDHARA_GALLERY_ITEMS_DATA[3].link,
  },
  item5: {
    text: VASUNDHARA_GALLERY_ITEMS_DATA[4].text,
    image: { src: VASUNDHARA_GALLERY_ITEMS_DATA[4].src },
    link: VASUNDHARA_GALLERY_ITEMS_DATA[4].link,
  },
  item6: {
    text: VASUNDHARA_GALLERY_ITEMS_DATA[5].text,
    image: { src: VASUNDHARA_GALLERY_ITEMS_DATA[5].src },
    link: VASUNDHARA_GALLERY_ITEMS_DATA[5].link,
  },
};

const DEFAULT_FONT: FontValue = {
  fontFamily: "var(--font-display)",
  fontWeight: 400,
  fontSize: "clamp(1.75rem, 4.2vw, 3.5rem)",
  lineHeight: "1.15em",
  letterSpacing: "0.02em",
  textAlign: "center",
};

const DEFAULT_TRANSITION: MotionTransition = {
  type: "spring",
  stiffness: 320,
  damping: 32,
  mass: 0.75,
};

const alignToFlex: Record<string, CSSProperties["alignItems"]> = {
  left: "flex-start",
  center: "center",
  right: "flex-end",
};
const alignToText: Record<string, CSSProperties["textAlign"]> = {
  left: "left",
  center: "center",
  right: "right",
};

export default function HoverImageReveal({
  items = DEFAULT_ITEMS,
  font = DEFAULT_FONT,
  textColor = "var(--color-brand-charcoal, #2B2019)",
  dimColor = "color-mix(in srgb, var(--color-brand-charcoal, #2B2019) 35%, transparent)",
  align = "center",
  rowGap = 20,
  imageWidth = 320,
  imageHeight = 420,
  rounded = 18,
  offsetX = 160,
  offsetY = 0,
  followStrength = 0,
  transition = DEFAULT_TRANSITION,
  backgroundColor = "transparent",
  style,
}: HoverImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<{ left: number; top: number } | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const stiffness = 80 + followStrength * 5;
  const springCfg = { stiffness, damping: 24, mass: 0.4 };
  const x = useSpring(rawX, springCfg);
  const y = useSpring(rawY, springCfg);

  const data = items || DEFAULT_ITEMS;
  const list: HoverItem[] = useMemo(() => {
    const count = Math.max(
      1,
      Math.min(MAX_ITEMS, (data.itemCount as number) || 6)
    );
    const itemsList: HoverItem[] = [];
    for (let i = 1; i <= count; i++) {
      const it = data[`item${i}`] as HoverItem | undefined;
      const fallback = VASUNDHARA_GALLERY_ITEMS_DATA[i - 1];
      itemsList.push({
        text: it?.text ?? fallback?.text ?? `Item ${i}`,
        image: it?.image ?? (fallback ? { src: fallback.src } : undefined),
        link: it?.link ?? fallback?.link,
      });
    }
    return itemsList;
  }, [data]);
  const anyActive = hovered !== null;

  // Preload and pre-decode all gallery images immediately on mount so hover is instant with 0ms lag
  useEffect(() => {
    list.forEach((item) => {
      if (item.image?.src) {
        const img = new Image();
        img.src = item.image.src;
        if (img.decode) {
          img.decode().catch(() => {});
        }
      }
    });
  }, [list]);

  const updateRect = useCallback(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      rectRef.current = { left: rect.left, top: rect.top };
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("resize", updateRect, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("resize", updateRect);
    };
  }, [updateRect]);

  const onPointerEnter = (e: React.PointerEvent) => {
    updateRect();
    if (!rectRef.current) return;
    rawX.set(e.clientX - rectRef.current.left + offsetX);
    rawY.set(e.clientY - rectRef.current.top + offsetY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!rectRef.current) updateRect();
    if (!rectRef.current) return;
    rawX.set(e.clientX - rectRef.current.left + offsetX);
    rawY.set(e.clientY - rectRef.current.top + offsetY);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setHovered(null)}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "visible",
        backgroundColor,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: alignToFlex[align],
        gap: `${rowGap}px`,
        padding: "24px 16px",
        boxSizing: "border-box",
        cursor: "default",
        ...(font as CSSProperties),
        ...style,
      }}
    >
      {/* Floating Image Preview with Silky-Smooth Inter-Image Transitions */}
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          width: imageWidth,
          height: imageHeight,
          borderRadius: rounded,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 10,
          boxShadow: "0 24px 64px -16px rgba(0, 0, 0, 0.45)",
          border: "2px solid var(--color-brand-gold, #b78a4c)",
          willChange: "transform, opacity",
          transform: "translate3d(0, 0, 0)",
        }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{
          opacity: anyActive ? 1 : 0,
          scale: anyActive ? 1 : 0.94,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className="relative h-full w-full bg-[#1e1410] overflow-hidden">
          {list.map((item, i) => {
            const yPos =
              hovered === null
                ? "100%"
                : i < hovered
                  ? "-100%"
                  : i > hovered
                    ? "100%"
                    : "0%";
            const isActive = hovered === i;
            if (!item.image?.src) return null;

            return (
              <motion.div
                key={item.image.src}
                initial={false}
                animate={{
                  y: yPos,
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.06,
                }}
                transition={{
                  y: transition,
                  opacity: { duration: 0.28, ease: "easeInOut" },
                  scale: { duration: 0.35, ease: "easeOut" },
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  overflow: "hidden",
                  pointerEvents: "none",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image.src}
                  alt={item.image?.alt || item.text || ""}
                  loading="eager"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Text items */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: alignToFlex[align],
          gap: `${rowGap}px`,
          width: "100%",
        }}
      >
        {list.map((item, i) => {
          const isHovered = hovered === i;
          const color = anyActive ? (isHovered ? textColor : dimColor) : textColor;
          const copyStyle: CSSProperties = {
            display: "block",
            color,
            transition: "color 0.25s ease, transform 0.25s ease",
            whiteSpace: "nowrap",
            textAlign: alignToText[align],
          };
          const inner = (
            <div
              style={{
                position: "relative",
                transform: isHovered ? "translateX(6px)" : "translateX(0)",
                transition: "transform 0.25s ease",
              }}
            >
              <span
                style={copyStyle}
                className="font-serif tracking-[0.05em] uppercase hover:text-[var(--color-brand-gold)]"
              >
                {item.text}
              </span>
            </div>
          );
          return (
            <div
              key={i}
              onPointerEnter={() => setHovered(i)}
              style={{
                cursor: item.link ? "pointer" : "default",
                padding: "2px 0",
              }}
            >
              {item.link ? (
                <a
                  href={item.link}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  {inner}
                </a>
              ) : (
                inner
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
