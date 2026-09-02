"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, hasFinePointer } from "@/animations/utils";
import { cn } from "@/lib/utils";

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  color: string;
}

/**
 * BUTTERFLY CURSOR
 *
 * A luxury interactive flying butterfly cursor with:
 * - Dynamic 3D wing flapping physics
 * - Smooth flight path rotation facing movement direction
 * - Trailing golden dust sparkles
 * - Interactive hover reactions on clickable elements (links, buttons, cards)
 * - Click sparkle bursts
 */
export default function ButterflyCursor({ className }: { className?: string }) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const leftWingRef = useRef<SVGGElement>(null);
  const rightWingRef = useRef<SVGGElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [particles, setParticles] = useState<TrailParticle[]>([]);

  // Physics state
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const velRef = useRef({ x: 0, y: 0 });
  const angleRef = useRef(0);
  const particleIdRef = useRef(0);
  const lastParticleTimeRef = useRef(0);

  useEffect(() => {
    // Only run on fine pointer (desktop mouse) and when not reduced motion
    if (!hasFinePointer() || prefersReducedMotion()) return;

    const onMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      targetRef.current = { x: e.clientX, y: e.clientY };

      // Spawn trail particles when moving
      const now = performance.now();
      const dist = Math.hypot(
        e.clientX - posRef.current.x,
        e.clientY - posRef.current.y
      );

      if (dist > 8 && now - lastParticleTimeRef.current > 45) {
        lastParticleTimeRef.current = now;
        const id = (particleIdRef.current += 1);
        const colors = ["#F5D78A", "#FFD166", "#E05780", "#FFE5EC"];
        const color = colors[id % colors.length];

        setParticles((prev) => [
          // Drop any stale entry with this id before appending — guarantees
          // unique React keys even if an update updater runs twice (StrictMode).
          ...prev.slice(-14).filter((p) => p.id !== id),
          {
            id,
            x: e.clientX + (Math.random() * 8 - 4),
            y: e.clientY + 12 + (Math.random() * 8 - 4),
            size: Math.random() * 3.5 + 2,
            opacity: 0.9,
            color,
          },
        ]);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isClickable = target.closest(
        "a, button, input, select, textarea, [role='button'], .cursor-pointer, [data-clickable]"
      );
      setIsHovering(Boolean(isClickable));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });

    // Animation Loop using requestAnimationFrame
    let animId: number;
    let flapTime = 0;
    let flightFactor = 0;
    let currentWingAngle = 0;

    const tick = () => {
      const ease = 0.18;
      const dx = targetRef.current.x - posRef.current.x;
      const dy = targetRef.current.y - posRef.current.y;

      posRef.current.x += dx * ease;
      posRef.current.y += dy * ease;

      velRef.current = { x: dx * ease, y: dy * ease };
      const speed = Math.hypot(dx, dy);

      // Rotate butterfly smoothly toward travel direction only when moving
      if (speed > 1.2) {
        const targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        let diff = (targetAngle - angleRef.current) % 360;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        angleRef.current += diff * 0.22;
      }

      // Update Cursor position & rotation
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -30%) rotate(${angleRef.current}deg)`;
      }

      // Flap wings ONLY when moving; settle to stationary resting wings when stable
      const isMoving = speed > 0.4;

      if (isMoving) {
        // Ramp up flying factor smoothly
        flightFactor = Math.min(1, flightFactor + 0.18);
        flapTime += Math.min(0.42, 0.18 + speed * 0.025);
        const targetWingAngle = Math.sin(flapTime) * 62 * flightFactor;
        currentWingAngle += (targetWingAngle - currentWingAngle) * 0.4;
      } else {
        // Smoothly settle wings to resting position (0 deg) when stable
        flightFactor = Math.max(0, flightFactor - 0.1);
        currentWingAngle += (0 - currentWingAngle) * 0.25;
      }

      if (leftWingRef.current) {
        leftWingRef.current.style.transform = `rotateY(${currentWingAngle}deg)`;
      }
      if (rightWingRef.current) {
        rightWingRef.current.style.transform = `rotateY(${-currentWingAngle}deg)`;
      }

      // Decay particles
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            y: p.y + 1.2,
            opacity: p.opacity - 0.04,
            size: Math.max(0, p.size - 0.08),
          }))
          .filter((p) => p.opacity > 0 && p.size > 0.5)
      );

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Global CSS to hide system cursor on pointer-fine devices */}
      <style jsx global>{`
        @media (pointer: fine) {
          body, a, button, input, select, textarea, [role="button"], .cursor-pointer {
            cursor: none !important;
          }
        }
      `}</style>

      {/* Trailing Golden Sparkle Particles */}
      <div className="pointer-events-none fixed inset-0 z-[99998] overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              opacity: p.opacity,
              boxShadow: `0 0 6px ${p.color}`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      {/* The Flying Butterfly Cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[99999] [perspective:600px] select-none will-change-transform",
          className
        )}
        style={{
          transform: "translate3d(-100px, -100px, 0)",
        }}
      >
        <div
          className={cn(
            "relative flex items-center justify-center transition-transform duration-200",
            isHovering && "scale-125",
            isClicking && "scale-90"
          )}
        >
          {/* Subtle Golden Glow Halo on Hover */}
          <div
            className={cn(
              "absolute inset-0 -m-3 rounded-full bg-[radial-gradient(circle,#F5D78A_0%,transparent_70%)] opacity-0 blur-sm transition-opacity duration-300",
              isHovering && "opacity-80 scale-125"
            )}
          />

          {/* SVG Butterfly */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible filter drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
          >
            <defs>
              {/* Jewel Wing Gradient (Gold, Rose, Emerald) */}
              <linearGradient id="butterflyWingLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF275" />
                <stop offset="35%" stopColor="#F4A261" />
                <stop offset="70%" stopColor="#E76F51" />
                <stop offset="100%" stopColor="#C9184A" />
              </linearGradient>

              <linearGradient id="butterflyWingRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF275" />
                <stop offset="35%" stopColor="#F4A261" />
                <stop offset="70%" stopColor="#E76F51" />
                <stop offset="100%" stopColor="#C9184A" />
              </linearGradient>

              <linearGradient id="butterflyBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFEAA7" />
                <stop offset="50%" stopColor="#B37E28" />
                <stop offset="100%" stopColor="#4A3410" />
              </linearGradient>

              <linearGradient id="wingInnerTeal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3BA99C" />
                <stop offset="100%" stopColor="#216E65" />
              </linearGradient>
            </defs>

            {/* LEFT WING (Flaps on Y-axis from body center at x: 50) */}
            <g
              ref={leftWingRef}
              style={{
                transformOrigin: "50px 50px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Forewing (Upper Left) */}
              <path
                d="M 50 42 C 40 18, 12 12, 6 32 C 0 50, 24 64, 50 56 Z"
                fill="url(#butterflyWingLeft)"
                stroke="#FFEAA7"
                strokeWidth="1.2"
              />
              {/* Forewing Filigree Veins & Jewels */}
              <path
                d="M 48 45 C 34 32, 22 28, 14 36 M 46 48 C 30 46, 20 48, 14 44"
                stroke="#FFFFFF"
                strokeWidth="0.8"
                opacity="0.8"
              />
              <circle cx="16" cy="34" r="2.2" fill="#FFFFFF" />
              <circle cx="28" cy="28" r="1.8" fill="url(#wingInnerTeal)" />

              {/* Hindwing (Lower Left) */}
              <path
                d="M 50 54 C 36 62, 18 70, 24 86 C 30 96, 46 82, 50 68 Z"
                fill="url(#butterflyWingLeft)"
                stroke="#FFEAA7"
                strokeWidth="1.2"
              />
              {/* Hindwing Jewel Spot */}
              <ellipse cx="32" cy="80" rx="3.5" ry="4.5" fill="#FFE5EC" stroke="#C9184A" strokeWidth="1" />
              <circle cx="32" cy="80" r="1.8" fill="#FFB703" />
            </g>

            {/* RIGHT WING (Flaps on Y-axis from body center at x: 50) */}
            <g
              ref={rightWingRef}
              style={{
                transformOrigin: "50px 50px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Forewing (Upper Right) */}
              <path
                d="M 50 42 C 60 18, 88 12, 94 32 C 100 50, 76 64, 50 56 Z"
                fill="url(#butterflyWingRight)"
                stroke="#FFEAA7"
                strokeWidth="1.2"
              />
              {/* Forewing Filigree Veins & Jewels */}
              <path
                d="M 52 45 C 66 32, 78 28, 86 36 M 54 48 C 70 46, 80 48, 86 44"
                stroke="#FFFFFF"
                strokeWidth="0.8"
                opacity="0.8"
              />
              <circle cx="84" cy="34" r="2.2" fill="#FFFFFF" />
              <circle cx="72" cy="28" r="1.8" fill="url(#wingInnerTeal)" />

              {/* Hindwing (Lower Right) */}
              <path
                d="M 50 54 C 64 62, 82 70, 76 86 C 70 96, 54 82, 50 68 Z"
                fill="url(#butterflyWingRight)"
                stroke="#FFEAA7"
                strokeWidth="1.2"
              />
              {/* Hindwing Jewel Spot */}
              <ellipse cx="68" cy="80" rx="3.5" ry="4.5" fill="#FFE5EC" stroke="#C9184A" strokeWidth="1" />
              <circle cx="68" cy="80" r="1.8" fill="#FFB703" />
            </g>

            {/* CENTRAL BODY & ANTENNAE (Stays steady in center) */}
            <g id="butterfly-body">
              {/* Slender Abdomen */}
              <ellipse cx="50" cy="54" rx="3" ry="16" fill="url(#butterflyBodyGrad)" />
              {/* Thorax & Head */}
              <circle cx="50" cy="36" r="3.8" fill="#FFEAA7" stroke="#8D6215" strokeWidth="0.8" />

              {/* Antennae with delicate golden tips */}
              <path
                d="M 49 33 C 44 24, 38 18, 32 16 M 51 33 C 56 24, 62 18, 68 16"
                stroke="#FFEAA7"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
              />
              {/* Antenna Gold Drop Tips (Exact pointer feel) */}
              <circle cx="32" cy="16" r="1.6" fill="#FFFFFF" />
              <circle cx="68" cy="16" r="1.6" fill="#FFFFFF" />
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
