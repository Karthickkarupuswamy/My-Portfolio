import { useEffect, type RefObject } from "react";
import gsap from "gsap";

interface PointerGlowOptions {
  tiltSelector?: string;
  maxRotateX?: number;
  maxRotateY?: number;
  verticalShift?: number;
  minWidth?: number;
}

export function usePointerGlow(
  surfaceRef: RefObject<HTMLElement>,
  lightRef: RefObject<HTMLElement>,
  {
    tiltSelector,
    maxRotateX = 0,
    maxRotateY = 0,
    verticalShift = 0,
    minWidth = 0,
  }: PointerGlowOptions = {},
) {
  useEffect(() => {
    const surface = surfaceRef.current;
    const light = lightRef.current;
    if (!surface || !light) return;

    const finePointer = window.matchMedia(
      `(hover: hover) and (pointer: fine) and (min-width: ${minWidth}px)`,
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || reducedMotion) return;

    const tiltTarget = tiltSelector
      ? surface.querySelector<HTMLElement>(tiltSelector)
      : null;

    if (tiltTarget) {
      gsap.set(tiltTarget, {
        transformPerspective: 1100,
        transformOrigin: "center",
      });
    }

    const rotateX = tiltTarget
      ? gsap.quickTo(tiltTarget, "rotateX", {
          duration: 0.85,
          ease: "power3.out",
        })
      : undefined;
    const rotateY = tiltTarget
      ? gsap.quickTo(tiltTarget, "rotateY", {
          duration: 0.85,
          ease: "power3.out",
        })
      : undefined;
    const targetY = tiltTarget
      ? gsap.quickTo(tiltTarget, "y", {
          duration: 0.9,
          ease: "power3.out",
        })
      : undefined;
    const lightX = gsap.quickTo(light, "x", {
      duration: 1.15,
      ease: "power3.out",
    });
    const lightY = gsap.quickTo(light, "y", {
      duration: 1.15,
      ease: "power3.out",
    });

    let bounds = surface.getBoundingClientRect();
    const measure = () => {
      bounds = surface.getBoundingClientRect();
    };
    const reset = () => {
      rotateX?.(0);
      rotateY?.(0);
      targetY?.(0);
      lightX(0);
      lightY(0);
    };
    const onPointerMove = (event: PointerEvent) => {
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateX?.(-y * maxRotateX);
      rotateY?.(x * maxRotateY);
      targetY?.(y * verticalShift);
      lightX(event.clientX - bounds.left - bounds.width / 2);
      lightY(event.clientY - bounds.top - bounds.height / 2);
    };

    surface.addEventListener("pointerenter", measure);
    surface.addEventListener("pointermove", onPointerMove, { passive: true });
    surface.addEventListener("pointerleave", reset);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });

    return () => {
      surface.removeEventListener("pointerenter", measure);
      surface.removeEventListener("pointermove", onPointerMove);
      surface.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
      if (tiltTarget) gsap.killTweensOf(tiltTarget);
      gsap.killTweensOf(light);
    };
  }, [
    lightRef,
    maxRotateX,
    maxRotateY,
    minWidth,
    surfaceRef,
    tiltSelector,
    verticalShift,
  ]);
}
