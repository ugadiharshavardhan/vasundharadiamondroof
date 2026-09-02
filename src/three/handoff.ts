/**
 * The "jewellery handoff" coordinate mechanism.
 *
 * One job: turn the target DOM box's screen-space rectangle into the
 * world-space pose the ring must hold to appear seated inside it. Screen in,
 * world out. The box lives inside the pinned cinematic stage, so its rect is
 * valid and stable throughout the handoff — this is called on mount / resize /
 * orientation / ScrollTrigger refresh only, never per frame. The scene lerps
 * toward the cached result each frame instead.
 *
 * No React, no r3f. It builds a throwaway PerspectiveCamera from the fixed
 * handoff-camera spec (see HANDOFF_CAMERA) plus the live aspect ratio, so the
 * result is correct at every screen size.
 */

import { PerspectiveCamera, Vector3 } from "three";

export type TargetTransform = {
  x: number;
  y: number;
  z: number;
  scale: number;
};

export type HandoffCam = {
  x: number;
  y: number;
  z: number;
  fov: number;
  lookY: number;
};

/** Fraction of the box's recess width the ring spans when it settles — kept
 *  well under 1 so the gold rim visibly frames it (reads as "inside"). */
export const HANDOFF_FILL = { desktop: 0.46, mobile: 0.44 } as const;

/** How far back the ring sits along Z when placed — perspective recession. */
export const HANDOFF_REST_Z = { desktop: -0.55, mobile: -0.35 } as const;

/** Centerpiece normalises any model to a 1.7-unit longest side. */
const RING_BASE = 1.7;

export function getTargetTransform(
  rect: { left: number; top: number; width: number; height: number },
  cam: HandoffCam,
  viewport: { width: number; height: number },
  fill: number,
  /** How far to set the ring back along Z — perspective then makes it read as
   *  seated *inside* the box's recess rather than floating on its front face. */
  restZ = 0,
): TargetTransform {
  const width = Math.max(1, viewport.width);
  const height = Math.max(1, viewport.height);

  const camera = new PerspectiveCamera(cam.fov, width / height, 0.1, 40);
  camera.position.set(cam.x, cam.y, cam.z);
  camera.lookAt(0, cam.lookY, 0);
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();

  // The box's recess centre on screen → NDC.
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const ndcX = (cx / width) * 2 - 1;
  const ndcY = -((cy / height) * 2 - 1);

  // Ray from the camera through that NDC point, intersected with the world
  // plane z = restZ — so the ring's screen centre is exact at that depth.
  const ray = new Vector3(ndcX, ndcY, 0.5)
    .unproject(camera)
    .sub(camera.position)
    .normalize();
  const dist = camera.position.z - restZ;
  const t = -dist / ray.z;
  const world = camera.position.clone().addScaledVector(ray, t);

  // Pixel → world at the ring's actual resting depth.
  const vFov = (cam.fov * Math.PI) / 180;
  const visibleH = 2 * Math.tan(vFov / 2) * Math.abs(dist);
  const worldPerPx = visibleH / height;
  const scale = (rect.width * fill * worldPerPx) / RING_BASE;

  return { x: world.x, y: world.y, z: restZ, scale };
}
