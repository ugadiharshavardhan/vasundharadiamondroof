"use no memo";

/**
 * The hero's 3D scene: a dark cinematic chamber with the jewellery at its centre.
 *
 * User Interaction & Animation:
 * - Steady, noble presentation during scroll (rotation minimized).
 * - GPU Clipping Plane: When descending into the velvet box, the lower hoop is
 *   automatically clipped at the slot line so ONLY the diamond crown and upper
 *   setting appear protruding from the plush velvet cushion.
 */

import { useEffect, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import {
  type Group,
  type DirectionalLight,
  type AmbientLight,
  type FogExp2,
  type PerspectiveCamera,
} from "three";
import Centerpiece from "./Centerpiece";
import { pokeRender, HANDOFF_CAMERA, type HeroSeqState } from "./heroSeqState";
import {
  getTargetTransform,
  HANDOFF_FILL,
  HANDOFF_REST_Z,
  type TargetTransform,
} from "./handoff";
import type { QualityPreset } from "./quality";

type HeroSceneProps = {
  seq: HeroSeqState;
  interactive: boolean;
  reducedMotion: boolean;
  mobile: boolean;
  preset: QualityPreset;
  modelUrl?: string | null;
  targetRef?: RefObject<HTMLElement | null>;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const BREATH = 0.006;
const MAX_TILT = 0.04;

type Lf = {
  form: "rect" | "circle";
  intensity: number;
  color: string;
  position: [number, number, number];
  scale: [number, number, number];
};
const LIGHTFORMERS: Lf[] = [
  { form: "rect", intensity: 2.2, color: "#fff1dc", position: [2.6, 3, 2], scale: [5, 5, 1] },
  { form: "rect", intensity: 1.05, color: "#e6b489", position: [-3.2, 1, -2], scale: [4, 6, 1] },
  { form: "circle", intensity: 1.5, color: "#ffffff", position: [0, -2.4, 1.6], scale: [3, 3, 1] },
  { form: "rect", intensity: 0.6, color: "#7c4a5a", position: [0, 2.6, -4], scale: [8, 3, 1] },
];

export default function HeroScene({
  seq,
  interactive,
  reducedMotion,
  mobile,
  preset,
  modelUrl,
  targetRef,
}: HeroSceneProps) {
  const groupRef = useRef<Group>(null);
  const keyRef = useRef<DirectionalLight>(null);
  const rimRef = useRef<DirectionalLight>(null);
  const ambientRef = useRef<AmbientLight>(null);
  const fogRef = useRef<FogExp2>(null);

  const tilt = useRef({ x: 0, y: 0 });
  const pointer = useRef({ x: 0, y: 0 });

  // Controlled, gentle interactive user rotation
  const userRotationY = useRef(0);
  const userRotationX = useRef(0);
  const velocityY = useRef(0);
  const velocityX = useRef(0);
  const isDragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  // (GPU clipping plane removed — ring floats freely to target)

  const targetPose = useRef<TargetTransform | null>(null);
  const tiltEnabled = preset.pointerTilt && interactive && !reducedMotion;

  useEffect(() => {
    if (reducedMotion) return;

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest?.("a, button, nav")) return;

      isDragging.current = true;
      lastPointer.current = { x: e.clientX, y: e.clientY };
      velocityY.current = 0;
      velocityX.current = 0;
      pokeRender();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (tiltEnabled) {
        pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      }

      if (isDragging.current) {
        const dx = e.clientX - lastPointer.current.x;
        const dy = e.clientY - lastPointer.current.y;
        lastPointer.current = { x: e.clientX, y: e.clientY };

        const sensitivityX = (dx / (window.innerWidth || 1)) * 1.5;
        const sensitivityY = (dy / (window.innerHeight || 1)) * 0.8;

        userRotationY.current += sensitivityX;
        userRotationX.current = Math.max(
          -0.18,
          Math.min(0.18, userRotationX.current + sensitivityY)
        );

        velocityY.current = sensitivityX;
        velocityX.current = sensitivityY;

        pokeRender();
      } else if (tiltEnabled) {
        pokeRender();
      }
    };

    const onPointerUp = () => {
      isDragging.current = false;
      pokeRender();
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [tiltEnabled, reducedMotion]);

  useEffect(() => {
    const el = targetRef?.current;
    if (!el) return;
    const cam = mobile ? HANDOFF_CAMERA.mobile : HANDOFF_CAMERA.desktop;
    const fill = mobile ? HANDOFF_FILL.mobile : HANDOFF_FILL.desktop;
    const restZ = mobile ? HANDOFF_REST_Z.mobile : HANDOFF_REST_Z.desktop;

    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width < 2) return;
      targetPose.current = getTargetTransform(
        { left: r.left, top: r.top, width: r.width, height: r.height },
        cam,
        { width: window.innerWidth, height: window.innerHeight },
        fill,
        restZ,
      );
      pokeRender();
    };

    measure();
    const raf1 = requestAnimationFrame(measure);
    const raf2 = requestAnimationFrame(() => requestAnimationFrame(measure));
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    window.addEventListener("lu-handoff-refresh", measure);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
      window.removeEventListener("lu-handoff-refresh", measure);
    };
  }, [targetRef, mobile]);

  useFrame((state, delta) => {
    const s = seq;
    const cam = state.camera as PerspectiveCamera;

    // Camera
    cam.position.set(s.camX, s.camY, s.camZ);
    if (cam.fov !== s.fov) {
      cam.fov = s.fov;
      cam.updateProjectionMatrix();
    }
    cam.lookAt(0, s.lookY, 0);

    // Controlled interactive momentum decay
    if (!reducedMotion) {
      if (!isDragging.current) {
        if (Math.abs(velocityY.current) > 0.0001) {
          userRotationY.current += velocityY.current;
          velocityY.current *= 0.85;
          pokeRender();
        }
        if (Math.abs(velocityX.current) > 0.0001) {
          userRotationX.current = Math.max(
            -0.18,
            Math.min(0.18, userRotationX.current + velocityX.current)
          );
          velocityX.current *= 0.85;
          pokeRender();
        }
      }
    }

    const breath = tiltEnabled
      ? Math.sin(state.clock.elapsedTime * 0.3) * 0.015 * (1 - s.handoff)
      : 0;

    const near = tiltEnabled
      ? Math.max(0, 1 - Math.hypot(pointer.current.x, pointer.current.y) / 0.9)
      : 0;

    const reach = MAX_TILT * (1 + near * 0.15);
    const targetX = -pointer.current.y * reach;
    const targetY = pointer.current.x * reach;
    const k = 1 - Math.pow(0.002, delta);
    tilt.current.x += (targetX - tilt.current.x) * k;
    tilt.current.y += (targetY - tilt.current.y) * k;

    const g = groupRef.current;
    if (g) {
      const tp = targetPose.current;
      const h = s.handoff;
      const tx = tp ? tp.x : s.pieceX;
      const ty = tp ? tp.y - (mobile ? 0.04 : 0.06) * h : s.pieceY;
      const tz = tp ? tp.z : s.pieceZ;
      const tsc = tp ? tp.scale * 0.92 : s.pieceScale;

      const bow = Math.sin(Math.PI * h);
      const arcX = bow * (mobile ? -0.04 : -0.12);
      const arcY = bow * (mobile ? -0.03 : -0.08);

      const px = lerp(s.pieceX, tx, h) + arcX;
      const py = lerp(s.pieceY, ty, h) + arcY;
      const pz = lerp(s.pieceZ, tz, h) + bow * 0.15;
      const psc = lerp(s.pieceScale, tsc, h);

      g.position.set(px, py, pz);
      g.scale.setScalar(psc * (1 + near * 0.01));

      // Fixed, regal orientation — ZERO continuous spinning and ZERO wild rotations during scroll
      const handoffFade = Math.max(0, 1 - h * 1.5);
      const baseAngleY = 0.22;  // Classic ~12° 3/4 jewellery showcase angle
      const targetAngleY = 0.06; // Clean, straight presentation at target

      const finalRotX =
        userRotationX.current * handoffFade + tilt.current.x * 0.08;
      const finalRotY =
        lerp(baseAngleY, targetAngleY, h) +
        userRotationY.current * handoffFade +
        tilt.current.y * 0.08 +
        breath;
      const finalRotZ = 0;

      g.rotation.set(finalRotX, finalRotY, finalRotZ);

      // Ring floats freely — no clipping needed
      state.gl.clippingPlanes = [];
    }

    if (keyRef.current) keyRef.current.intensity = s.keyIntensity * 1.3;
    if (rimRef.current) rimRef.current.intensity = s.rimIntensity * 1.2;
    if (ambientRef.current) ambientRef.current.intensity = 0.45 + s.envIntensity * 0.25;
    if (fogRef.current) fogRef.current.density = 0.002 + s.fog * 0.05;
    state.gl.toneMappingExposure = s.exposure * 1.05;
  });

  return (
    <>
      <fogExp2 ref={fogRef} attach="fog" args={["#f9f5ea", 0.002]} />

      <ambientLight ref={ambientRef} intensity={0.55} />
      <directionalLight
        ref={keyRef}
        position={[3.2, 4, 3]}
        intensity={1.35}
        color="#fff5ea"
      />
      <directionalLight
        ref={rimRef}
        position={[-3, 1.4, -2.6]}
        intensity={0.85}
        color="#fde4c4"
      />

      {/* 3D Ring Centerpiece */}
      <group ref={groupRef}>
        <Centerpiece modelUrl={modelUrl} mobile={mobile} preset={preset} />
      </group>

      <Environment resolution={preset.envResolution} frames={1} background={false}>
        {LIGHTFORMERS.slice(0, preset.lightformers).map((lf, i) => (
          <Lightformer
            key={i}
            form={lf.form}
            intensity={lf.intensity}
            color={lf.color}
            position={lf.position}
            scale={lf.scale}
          />
        ))}
      </Environment>
    </>
  );
}
