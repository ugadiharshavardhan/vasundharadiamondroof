import {
  gsap,
  ScrollTrigger,
  registerGsap,
  prefersReducedMotion,
} from "./utils";
import {
  makeHeroSeqState,
  makeMobileHeroSeqState,
  setReducedMotionPose,
  pokeRender,
  HANDOFF_CAMERA,
  type HeroSeqState,
} from "@/three/heroSeqState";

/**
 * "THE LEGACY UNVEILED" — the cinematic jewellery handoff.
 *
 * ONE ScrollTrigger, ONE timeline, ONE authoritative control of the ring.
 * It PINS the 100svh stage and scrubs a single timeline that:
 *   - carries `seq.handoff` 0 → 1 — the R3F scene lerps the SAME ring group
 *     from its hero pose to the world pose that seats it inside the DOM
 *     `.lu-next__target` box (that pose is solved in the scene from the box's
 *     getBoundingClientRect — see @/three/handoff — on resize / refresh only);
 *   - eases the camera a hair to *support* the move;
 *   - recedes the hero layer and reveals the presentation layer as SECONDARY
 *     animation — the ring is the lead.
 *
 * Because the target box lives inside the pinned stage, it is on screen at a
 * stable position for the whole handoff, so the ring never loses it and never
 * jumps. When the pin releases, canvas + box scroll away together.
 *
 * `gsap.matchMedia` builds a desktop and a lighter mobile version, and
 * resolves to a static pose under reduced motion. `mm.revert()` tears every
 * trigger, pin-spacer and tween back out.
 */

export type HeroSequenceTargets = {
  /** `.lu-handoff` — the 100svh element that is both trigger and pin. */
  stage: HTMLElement;
  /** `.lu-hero-layer` — recedes as the ring leaves. */
  heroLayer: HTMLElement | null;
  /** `.lu-next-layer` — the presentation, revealed as the ring arrives. */
  nextLayer: HTMLElement | null;
  /** The shared state object the scene reads every frame. */
  seq: HeroSeqState;
  /** Called the first time the user scrolls, to snap the entrance to its end. */
  onEngage: () => void;
};

const EASE = "none";

/** Pin runway in viewport-heights. Short enough to still feel like scrolling. */
const RUNWAY_DESKTOP = 2.4;
const RUNWAY_MOBILE = 1.9;

export function buildHeroScrollSequence(t: HeroSequenceTargets): () => void {
  registerGsap();

  const mm = gsap.matchMedia();

  const onUpdate = (self: ScrollTrigger) => {
    t.seq.progress = self.progress;
    pokeRender();
    if (self.progress > 0.002) t.onEngage();
  };

  const onRefresh = () => {
    // The pinned stage may have re-laid-out — have the scene re-solve the box.
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("lu-handoff-refresh"));
    }
  };

  if (typeof window !== "undefined") {
    requestAnimationFrame(() => ScrollTrigger.refresh());
    if ("fonts" in document) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }

  const buildHandoff = (mobile: boolean) => {
    Object.assign(
      t.seq,
      mobile ? makeMobileHeroSeqState() : makeHeroSeqState(),
    );
    const HC = mobile ? HANDOFF_CAMERA.mobile : HANDOFF_CAMERA.desktop;
    const runway = Math.round(
      window.innerHeight * (mobile ? RUNWAY_MOBILE : RUNWAY_DESKTOP),
    );
    const q = gsap.utils.selector(t.stage);

    const tl = gsap.timeline({
      defaults: { ease: EASE },
      scrollTrigger: {
        trigger: t.stage,
        start: "top top",
        end: `+=${runway}`,
        scrub: mobile ? 0.6 : 1,
        pin: true,
        pinType: "fixed",
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate,
        onRefresh,
      },
    });

    // ---- THE RING — the lead. One smooth journey, hero → presentation. ----
    tl.to(t.seq, { handoff: 1, duration: 1, ease: "power1.inOut" }, 0);
    // keeps the ring steady during scroll — zero wild rotation.
    tl.to(
      t.seq,
      { pieceSpin: 0, duration: 0.82, ease: "power1.out" },
      0,
    );
    // …then a calm, subtle settlement.
    tl.to(
      t.seq,
      { handoffSettleSpin: 0, duration: 0.16, ease: "power2.out" },
      0.84,
    );
    // camera: a subtle supporting move, settled early.
    tl.to(
      t.seq,
      {
        camX: HC.x,
        camY: HC.y,
        camZ: HC.z,
        fov: HC.fov,
        lookY: HC.lookY,
        duration: 0.62,
        ease: "power1.inOut",
      },
      0.08,
    );

    // ---- SECONDARY — the layers cross. Kept quiet. ----
    if (t.heroLayer) {
      tl.to(
        t.heroLayer,
        { autoAlpha: 0, yPercent: -5, duration: 0.42, ease: "power2.in" },
        0.06,
      );
    }
    if (t.nextLayer) {
      tl.set(t.nextLayer, { visibility: "visible" }, 0);
      tl.fromTo(
        t.nextLayer,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.36, ease: "power2.out" },
        0.3,
      );
      tl.fromTo(
        q(".lu-next__eyebrow"),
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.3 },
        0.42,
      );
      tl.fromTo(
        q(".lu-next__title"),
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.32 },
        0.48,
      );
      tl.fromTo(
        q(".lu-next__body"),
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.3 },
        0.56,
      );
      tl.fromTo(
        q(".lu-next__link"),
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.3 },
        0.72,
      );
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  };

  mm.add(
    "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    () => buildHandoff(false),
  );
  mm.add(
    "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
    () => buildHandoff(true),
  );

  mm.add("(prefers-reduced-motion: reduce)", () => {
    setReducedMotionPose(t.seq);
    if (t.heroLayer) gsap.set(t.heroLayer, { autoAlpha: 1, yPercent: 0 });
    if (t.nextLayer) {
      gsap.set(t.nextLayer, {
        autoAlpha: 1,
        visibility: "visible",
        clearProps: "transform",
      });
    }
    t.onEngage();
    return () => {
      Object.assign(t.seq, makeHeroSeqState());
    };
  });

  return () => mm.revert();
}
