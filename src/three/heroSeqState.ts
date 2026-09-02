/**
 * The one mutable object the scroll timeline writes and the 3D scene reads.
 *
 * WHY A PLAIN OBJECT. The scroll sequence must not push React state on every
 * frame (see AGENTS/brief). GSAP tweens the numbers on this object; the
 * scene's `useFrame` copies them onto the camera, the group and the lights.
 * React never re-renders. The object is created once in the hero component
 * and passed by reference to both sides.
 */
export type HeroSeqState = {
  /** Overall 0..1 scroll progress. Set once per ScrollTrigger update. */
  progress: number;

  /** Camera. */
  camX: number;
  camY: number;
  camZ: number;
  fov: number;
  /** Y height the camera looks at — rises toward the gemstone late on. */
  lookY: number;

  /** The jewellery group's HERO pose. `pieceX` negative = left of centre. */
  pieceScale: number;
  pieceX: number;
  pieceY: number;
  pieceZ: number;
  /** Scroll-driven Y spin, in radians, added on top of the idle rotation. */
  pieceSpin: number;

  /* --- The hero → signature "jewellery handoff" --------------------------
   * ONE ring, ONE WebGL scene. `handoff` (0..1, GSAP-eased by the scroll
   * timeline) is the ONLY scroll-driven value: the scene blends the ring from
   * its hero pose toward a world pose it computes itself from the target DOM
   * box's getBoundingClientRect (see @/three/handoff), recomputed on resize
   * only. Nothing here is React state. ----------------------------------- */
  /** 0 = hero pose, 1 = seated in the signature pedestal. */
  handoff: number;
  /** A last, small "set it down carefully" rotation, radians. */
  handoffSettleSpin: number;

  /** Lighting, nudged as the piece takes over the frame. */
  keyIntensity: number;
  rimIntensity: number;
  envIntensity: number;
  /** Renderer tone-mapping exposure — lifts subtly at the very end so the
   *  stone's fire, not a flash, is what carries the transition out. */
  exposure: number;

  /** 0..1 — how far the surroundings have dissolved into the dark. */
  fog: number;
};

/** Desktop opening pose: the ring set to the LEFT, content to its right. */
export function makeHeroSeqState(): HeroSeqState {
  return {
    progress: 0,
    camX: 0,
    camY: 0.1,
    camZ: 6.4,
    fov: 32,
    lookY: 0.04,
    pieceScale: 0.84,
    pieceX: -1.3,
    pieceY: 0.0,
    pieceZ: -0.35,
    pieceSpin: 0,
    handoff: 0,
    handoffSettleSpin: 0,
    keyIntensity: 1.05,
    rimIntensity: 0.7,
    envIntensity: 0.55,
    exposure: 1,
    fog: 0,
  };
}

/**
 * The mobile opening pose — a different composition, not a shrink.
 *
 * The camera sits low and looks straight ahead so the piece rides the upper
 * ~60% of the frame (the "CENTER · 3D JEWELLERY" band), leaving the lower
 * third clear for the headline. It fills roughly 70% of the width. The wider
 * `fov` and nearer `camZ` do that framing; camera movement in the sequence is
 * then just a small dolly + grow, nothing else.
 */
export function makeMobileHeroSeqState(): HeroSeqState {
  return {
    progress: 0,
    camX: 0,
    camY: -0.55,
    camZ: 4.0,
    fov: 40,
    lookY: 0,
    pieceScale: 1.1,
    pieceX: 0,
    pieceY: 0.15,
    pieceZ: -0.2,
    pieceSpin: 0,
    handoff: 0,
    handoffSettleSpin: 0,
    keyIntensity: 1.05,
    rimIntensity: 0.72,
    envIntensity: 0.58,
    exposure: 1,
    fog: 0,
  };
}

/** A calm mid pose used when motion is reduced — the piece, presented, still.
 *  The handoff never runs, so the ring simply rests in the hero. */
export function setReducedMotionPose(s: HeroSeqState): void {
  s.progress = 0;
  s.camX = 0;
  s.camY = 0.12;
  s.camZ = 4.9;
  s.fov = 30;
  s.lookY = 0.06;
  s.pieceScale = 1;
  s.pieceX = 0;
  s.pieceY = -0.02;
  s.pieceZ = -0.35;
  s.pieceSpin = 0.6;
  s.handoff = 0;
  s.handoffSettleSpin = 0;
  s.keyIntensity = 1.15;
  s.rimIntensity = 0.8;
  s.envIntensity = 0.7;
  s.exposure = 1.05;
  s.fog = 0.08;
}

/**
 * The camera pose the handoff settles to by ~80% progress — deliberately
 * close to the hero pose so the camera only *supports* the ring's journey.
 * Shared with @/three/handoff so the target world-pose is computed against
 * exactly the camera the ring will be viewed through when it lands.
 */
export const HANDOFF_CAMERA = {
  desktop: { x: 0, y: 0.0, z: 5.9, fov: 32, lookY: 0 },
  mobile: { x: 0, y: -0.35, z: 4.0, fov: 40, lookY: 0 },
} as const;

/**
 * Public path the loader tries first. A `HEAD` probe in the loader means a
 * missing or renamed file degrades quietly to the procedural centrepiece
 * with no console noise — point this at whatever GLB lives in /public/models.
 */
export const HERO_MODEL_URL =
  "/models/diamond_ring_-_day_1_3dinktober2019-ring.glb";

/**
 * A shared heartbeat for the render loop. The scene is `frameloop="never"`,
 * so FrameDriver only calls `advance()` while something is actually moving.
 * A scroll update or a pointer move calls `pokeRender()`, which keeps the
 * loop awake for a short tail afterwards so scrubbed eases and tilt damping
 * finish smoothly. Between pokes — a still pointer on a still page — the GPU
 * idles at zero cost.
 */
export const renderClock = { lastPoke: 0 };

export function pokeRender(): void {
  renderClock.lastPoke =
    typeof performance !== "undefined" ? performance.now() : Date.now();
}
