"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface RoyalMandapFrameProps {
  className?: string;
  children?: React.ReactNode;
  variant?: "mandap" | "durbar";
}

/**
 * ROYAL MANDAP ARCH FRAME (Realistic Palace Durbar Experience)
 *
 * Implements a photorealistic Indian palace temple mandap archway
 * featuring authentic carved stone temple pillars with sculpted apsaras,
 * polychrome gopuram carvings, fresh marigold and jasmine garlands,
 * warm royal court illumination, and interactive 3D parallax depth.
 */
export default function RoyalMandapFrame({
  className,
  children,
  variant = "mandap",
}: RoyalMandapFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Subtle 3D tilt & shift transforms for the realistic background
  const bgScale = useTransform(smoothY, [-0.5, 0.5], [1.05, 1.08]);
  const bgTranslateX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const bgTranslateY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    const el = containerRef.current;
    if (el) {
      el.addEventListener("mousemove", handleMouseMove);
      el.addEventListener("mouseleave", handleMouseLeave);
    }
    return () => {
      if (el) {
        el.removeEventListener("mousemove", handleMouseMove);
        el.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [mouseX, mouseY]);

  // Floating gold dust particles
  const dustParticles = [
    { id: 1, x: "12%", y: "85%", size: 4, duration: 6, delay: 0 },
    { id: 2, x: "22%", y: "70%", size: 5, duration: 7, delay: 1.2 },
    { id: 3, x: "32%", y: "90%", size: 3, duration: 5, delay: 0.5 },
    { id: 4, x: "48%", y: "75%", size: 6, duration: 8, delay: 2.1 },
    { id: 5, x: "68%", y: "85%", size: 4, duration: 6.5, delay: 0.8 },
    { id: 6, x: "80%", y: "65%", size: 5, duration: 7.2, delay: 1.8 },
    { id: 7, x: "88%", y: "88%", size: 3, duration: 5.8, delay: 0.3 },
    { id: 8, x: "50%", y: "50%", size: 4, duration: 6.8, delay: 1.5 },
  ];

  const imageSrc =
    variant === "durbar"
      ? "/backgrounds/royal-durbar-arch.jpg"
      : "/backgrounds/royal-mandap-arch.jpg";

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden [perspective:1000px]",
        className
      )}
    >
      {/* 1. Photorealistic Realistic Temple Mandap Arch Background */}
      <motion.div
        style={{
          scale: bgScale,
          x: bgTranslateX,
          y: bgTranslateY,
        }}
        className="pointer-events-none absolute inset-0 z-0 select-none transition-transform duration-300 ease-out"
      >
        <Image
          src={imageSrc}
          alt="Royal Indian Temple Mandap Arch"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center [filter:brightness(1.02)_contrast(1.04)]"
        />

        {/* Luminous Warm Palace Ambience & Center Readability Scrim */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,251,242,0.86)_0%,rgba(255,248,235,0.72)_45%,rgba(240,224,195,0.45)_75%,rgba(35,22,12,0.35)_100%)] mix-blend-normal" />

        {/* Ambient Golden Light Pulse in Central Arch */}
        <motion.div
          animate={{
            opacity: [0.35, 0.65, 0.35],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 h-[450px] w-[550px] rounded-full bg-[radial-gradient(circle,#FFF3B0_0%,#E9B949_40%,transparent_70%)] opacity-40 blur-2xl pointer-events-none"
        />

        {/* Flickering Lantern Light Points */}
        <motion.div
          animate={{
            opacity: [0.6, 0.95, 0.7, 1, 0.6],
            scale: [0.9, 1.1, 0.95, 1.15, 0.9],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[13%] top-[45%] h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,#FFB703_50%,transparent_100%)] blur-md"
        />
        <motion.div
          animate={{
            opacity: [0.7, 1, 0.6, 0.9, 0.7],
            scale: [0.95, 1.15, 0.9, 1.1, 0.95],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
          className="absolute right-[13%] top-[45%] h-12 w-12 translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,#FFB703_50%,transparent_100%)] blur-md"
        />
      </motion.div>

      {/* 2. Floating Golden Dust Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {dustParticles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: [0, 0.85, 0.4, 0.9, 0],
              y: [-10, -80, -160],
              scale: [0.8, 1.3, 0.9],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
            }}
            className="absolute rounded-full bg-[radial-gradient(circle,#FFF9DB_0%,#E0A938_60%,transparent_100%)] shadow-[0_0_10px_#FFD166]"
          />
        ))}
      </div>

      {/* 3. Top & Bottom Subtle Luxury Seam Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FAF5EE] via-[#FAF5EE]/70 to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF5EE] via-[#FAF5EE]/70 to-transparent z-10"
      />

      {/* 4. Foreground Content Stage */}
      <div className="relative z-20 mx-auto w-full">
        {children}
      </div>
    </div>
  );
}
