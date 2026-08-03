import { useEffect, useRef } from "react";
import gsap from "gsap";

interface EnterProfileButtonProps {
  disabled: boolean;
  onEnter: () => void;
}

const EnterProfileButton = ({
  disabled,
  onEnter,
}: EnterProfileButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!button || !finePointer || reducedMotion) return;

    const moveX = gsap.quickTo(button, "x", {
      duration: 0.48,
      ease: "power3.out",
    });
    const moveY = gsap.quickTo(button, "y", {
      duration: 0.48,
      ease: "power3.out",
    });
    const rotateX = gsap.quickTo(button, "rotateX", {
      duration: 0.55,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(button, "rotateY", {
      duration: 0.55,
      ease: "power3.out",
    });

    const onPointerMove = (event: PointerEvent) => {
      if (button.disabled) return;
      const bounds = button.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);
      const distance = Math.hypot(x, y);
      const radius = Math.max(bounds.width, bounds.height) * 0.52 + 120;
      const influence = Math.max(0, 1 - distance / radius);

      button.classList.toggle("is-magnetic", influence > 0);
      moveX(x * 0.075 * influence);
      moveY(y * 0.1 * influence);
      rotateX(-y * 0.012 * influence);
      rotateY(x * 0.012 * influence);
    };

    const reset = () => {
      button.classList.remove("is-magnetic");
      moveX(0);
      moveY(0);
      rotateX(0);
      rotateY(0);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", reset);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", reset);
      gsap.killTweensOf(button);
    };
  }, []);

  const pressButton = () => {
    const button = buttonRef.current;
    if (!button || disabled) return;
    gsap.to(button, { scale: 0.975, duration: 0.1, ease: "power2.out" });
  };

  const releaseButton = () => {
    const button = buttonRef.current;
    if (!button || disabled) return;
    gsap.to(button, { scale: 1, duration: 0.28, ease: "power3.out" });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className="intro-enter-button"
      data-intro-interactive
      disabled={disabled}
      aria-label="Enter Karthick's developer portfolio"
      onClick={onEnter}
      onPointerDown={pressButton}
      onPointerUp={releaseButton}
      onPointerCancel={releaseButton}
    >
      <span className="intro-enter-label">Enter my profile</span>
    </button>
  );
};

export default EnterProfileButton;
