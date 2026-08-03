import { useEffect } from "react";
import gsap from "gsap";

interface CardMotion {
  x: (value: number) => void;
  y: (value: number) => void;
  z: (value: number) => void;
}

const CinematicInteractions = () => {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || reducedMotion) return;

    const motions = new WeakMap<HTMLElement, CardMotion>();
    let activeCard: HTMLElement | null = null;

    const getMotion = (card: HTMLElement) => {
      const current = motions.get(card);
      if (current) return current;

      const motion = {
        x: gsap.quickTo(card, "rotateX", {
          duration: 0.55,
          ease: "power3.out",
        }),
        y: gsap.quickTo(card, "rotateY", {
          duration: 0.55,
          ease: "power3.out",
        }),
        z: gsap.quickTo(card, "z", {
          duration: 0.6,
          ease: "power3.out",
        }),
      };
      motions.set(card, motion);
      return motion;
    };

    const resetCard = (card: HTMLElement | null) => {
      if (!card) return;
      const motion = getMotion(card);
      card.classList.remove("is-depth-active");
      motion.x(0);
      motion.y(0);
      motion.z(0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>("[data-cinematic-card]") ?? null;

      if (activeCard && card !== activeCard) resetCard(activeCard);
      activeCard = card;
      if (!card) return;

      const bounds = card.getBoundingClientRect();
      const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
      const intensity = card.dataset.cinematicCard === "feature" ? 3.4 : 2.1;
      const motion = getMotion(card);

      card.classList.add("cinematic-depth-card", "is-depth-active");
      card.style.setProperty(
        "--cinematic-pointer-x",
        `${(normalizedX + 0.5) * 100}%`,
      );
      card.style.setProperty(
        "--cinematic-pointer-y",
        `${(normalizedY + 0.5) * 100}%`,
      );
      motion.x(-normalizedY * intensity);
      motion.y(normalizedX * intensity);
      motion.z(card.dataset.cinematicCard === "feature" ? 16 : 8);
    };

    const onPointerLeave = () => {
      resetCard(activeCard);
      activeCard = null;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      resetCard(activeCard);
    };
  }, []);

  return null;
};

export default CinematicInteractions;
