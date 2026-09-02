"use no memo";

/**
 * The jewellery centrepiece.
 *
 * `<Centerpiece modelUrl="/models/….glb" />` loads a real export: a `HEAD`
 * probe first (so a missing / renamed file degrades quietly to the procedural
 * piece with no console noise), then `useGLTF`, then a bounding-box
 * normalisation so any export lands centred at the origin at a known size,
 * then a material rebuild — the source GLB ships flat, plastic, double-sided
 * materials, so the gold is re-authored as metal and the stone as a proper
 * faceted diamond (with a real transmission pass only on the HIGH tier).
 *
 * If the load fails or is still streaming, an error boundary + Suspense drop
 * back to the procedural solitaire so the frame is never empty.
 *
 * The jewellery is NEVER dropped a quality tier — only the effects around it.
 *
 * `"use no memo"` opts this file out of the React Compiler — R3F drives
 * updates through its own reconciler and `useFrame`, and the compiler's
 * memoisation has known rough edges around both.
 */

import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useGLTF } from "@react-three/drei";
import {
  Box3,
  Vector3,
  FrontSide,
  DoubleSide,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  type Group,
  type Mesh,
  type Material,
} from "three";
import { HERO_MODEL_URL, pokeRender } from "./heroSeqState";
import type { QualityPreset } from "./quality";

type CenterpieceProps = {
  modelUrl?: string | null;
  /** Kept for the procedural fallback's tessellation. */
  mobile?: boolean;
  preset: QualityPreset;
};

export default function Centerpiece({
  modelUrl = null,
  mobile = false,
  preset,
}: CenterpieceProps) {
  const available = useModelAvailable(modelUrl);
  const fallback = <ProceduralSolitaire mobile={mobile} preset={preset} />;

  return (
    <GltfErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        {available && modelUrl ? (
          <LoadedModel url={modelUrl} preset={preset} />
        ) : (
          fallback
        )}
      </Suspense>
    </GltfErrorBoundary>
  );
}

/* ------------------------------------------------------------------ */
/* Real model                                                          */
/* ------------------------------------------------------------------ */

/** Warm antique gold — browned, never a bright costume yellow. */
const GOLD = 0xd7ad68;
const GOLD_DEEP = 0xb07f3f;

/** Is this source material the stone rather than the metal? */
function looksLikeStone(source: Material | Material[] | undefined): boolean {
  const one = Array.isArray(source) ? source[0] : source;
  if (!one) return false;
  const m = one as MeshPhysicalMaterial & { transmission?: number };
  const name = (one.name || "").toLowerCase();
  if (/glass|diamond|crystal|gem|stone|ice|blinn1/.test(name)) return true;
  if ((m.transmission ?? 0) > 0) return true;
  if (one.transparent && (m.opacity ?? 1) < 0.98) return true;
  return false;
}

function makeGold(preset: QualityPreset, deep: boolean): MeshStandardMaterial {
  return new MeshStandardMaterial({
    color: deep ? GOLD_DEEP : GOLD,
    metalness: 1,
    roughness: deep ? 0.36 : 0.24,
    envMapIntensity: preset.tier === "high" ? 1.55 : 1.25,
    side: FrontSide,
  });
}

function makeStone(preset: QualityPreset): MeshPhysicalMaterial {
  if (preset.stoneTransmission) {
    const m = new MeshPhysicalMaterial({
      color: 0xf7fbff,
      metalness: 0,
      roughness: 0.02,
      transmission: 1,
      thickness: 0.5,
      ior: 2.42,
      reflectivity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.2,
      side: preset.stoneDoubleSided ? DoubleSide : FrontSide,
    });
    // Diamond fire — dispersion landed in three r0.174; guard for older builds.
    if ("dispersion" in m) {
      (m as unknown as { dispersion: number }).dispersion = 0.4;
    }
    return m;
  }
  // No transmission pass: a bright, hard, reflective approximation that still
  // reads unmistakably as a diamond and costs almost nothing.
  return new MeshPhysicalMaterial({
    color: 0xeaf2ff,
    metalness: 0.08,
    roughness: 0.03,
    reflectivity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 2.5,
    side: FrontSide,
  });
}

/** Fits any export into a ~1.7-unit box centred on the origin, then rebuilds
 *  its materials. The materials we create hang off the returned clone, so an
 *  effect can dispose exactly them on unmount / tier change; the source
 *  geometry + materials stay untouched in drei's cache. */
function LoadedModel({ url, preset }: { url: string; preset: QualityPreset }) {
  const { scene } = useGLTF(url);

  const prepared = useMemo(() => {
    const clone = scene.clone(true);
    const box = new Box3().setFromObject(clone);
    const size = box.getSize(new Vector3());
    const centre = box.getCenter(new Vector3());
    const longest = Math.max(size.x, size.y, size.z) || 1;
    const scale = 1.7 / longest;

    clone.position.sub(centre);
    clone.scale.setScalar(scale);
    clone.position.multiplyScalar(scale);

    clone.traverse((child) => {
      const mesh = child as Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.frustumCulled = false; // always centre-stage; skip the per-frame test

      const source = mesh.material as Material | Material[] | undefined;
      const one = Array.isArray(source) ? source[0] : source;
      const stone = looksLikeStone(source);
      // The band shares one material across its two meshes ("blinn4SG" in this
      // export); the smaller parts get the deeper tone.
      const deep = !stone && !/blinn4/i.test(one?.name ?? "");

      mesh.material = stone ? makeStone(preset) : makeGold(preset, deep);
    });

    return clone;
  }, [scene, preset]);

  // Dispose the materials WE assigned when `prepared` is replaced or unmounts,
  // and wake the (otherwise sleeping) render loop so the swap actually paints.
  useEffect(() => {
    pokeRender();
    return () => {
      prepared.traverse((child) => {
        const mesh = child as Mesh;
        if (!mesh.isMesh) return;
        const mat = mesh.material as Material | Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
    };
  }, [prepared]);

  return <primitive object={prepared} />;
}

useGLTF.preload(HERO_MODEL_URL);

function useModelAvailable(url: string | null): boolean {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (!url) return;
    let alive = true;
    // Only ever flips to `true` — a missing file leaves the procedural piece
    // in place. setState happens in the async callback, never synchronously.
    fetch(url, { method: "HEAD" })
      .then((res) => {
        if (alive && res.ok) setOk(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [url]);

  return ok;
}

class GltfErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/* ------------------------------------------------------------------ */
/* Procedural solitaire — Suspense / error fallback                    */
/* ------------------------------------------------------------------ */

const P_GOLD = "#c8a465";
const P_GOLD_DEEP = "#a07b40";

function ProceduralSolitaire({
  mobile,
  preset,
}: {
  mobile: boolean;
  preset: QualityPreset;
}) {
  // Lower tessellation off the HIGH tier — the silhouette is unchanged, the
  // triangle count roughly halves.
  const lowPoly = mobile || preset.tier !== "high";
  const bandSeg: [number, number] = lowPoly ? [12, 32] : [20, 64];
  const basketSeg = lowPoly ? 8 : 10;
  const prongSeg = lowPoly ? 4 : 6;

  // Slight 3/4 tilt so the band reads as a ring, not a hoop seen edge-on.
  return (
    <group rotation={[0.34, 0, 0.12]} position={[0, -0.18, 0]}>
      {/* Band */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.11, bandSeg[0], bandSeg[1]]} />
        <meshStandardMaterial color={P_GOLD} metalness={1} roughness={0.26} envMapIntensity={1.1} />
      </mesh>

      {/* Basket under the stone */}
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.26, 0.4, 0.26, basketSeg, 1, true]} />
        <meshStandardMaterial
          color={P_GOLD_DEEP}
          metalness={1}
          roughness={0.34}
          envMapIntensity={0.9}
          side={2}
        />
      </mesh>

      {/* Four prongs */}
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.34, 0.74, Math.sin(a) * 0.34]}
            rotation={[Math.cos(a) * 0.4, 0, -Math.sin(a) * 0.4]}
          >
            <cylinderGeometry args={[0.028, 0.05, 0.46, prongSeg]} />
            <meshStandardMaterial color={P_GOLD} metalness={1} roughness={0.28} envMapIntensity={1.1} />
          </mesh>
        );
      })}

      {/* The stone — one faceted octahedron, edge to the front. */}
      <mesh position={[0, 0.86, 0]} rotation={[0, Math.PI / 8, 0]} scale={[1, 1.28, 1]}>
        <octahedronGeometry args={[0.5, 0]} />
        {preset.stoneTransmission ? (
          <meshPhysicalMaterial
            color="#f4f8ff"
            metalness={0}
            roughness={0.02}
            transmission={0.92}
            thickness={0.6}
            ior={2.4}
            reflectivity={1}
            clearcoat={1}
            clearcoatRoughness={0.03}
            envMapIntensity={1.9}
            flatShading
          />
        ) : (
          <meshPhysicalMaterial
            color="#eaf2ff"
            metalness={0.05}
            roughness={0.03}
            reflectivity={1}
            clearcoat={1}
            clearcoatRoughness={0.04}
            envMapIntensity={2.1}
            flatShading
          />
        )}
      </mesh>
    </group>
  );
}
