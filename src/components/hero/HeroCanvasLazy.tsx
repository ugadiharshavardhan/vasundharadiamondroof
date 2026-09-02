"use client";

/**
 * Client-only entry point for the 3D stage.
 *
 * `ssr: false` keeps three.js and the whole scene out of the server render
 * and out of the initial HTML — no hydration surface. The poster is already
 * painted underneath by the hero, so the `loading` state is empty.
 */

import dynamic from "next/dynamic";

const HeroCanvasLazy = dynamic(() => import("@/three/HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

export default HeroCanvasLazy;
