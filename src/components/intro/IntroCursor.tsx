import { useEffect, useRef } from "react";

const IntroCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    const cursor = cursorRef.current;
    if (!dot || !ring || !glow || !cursor) return;

    let frame = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let glowX = targetX;
    let glowY = targetY;
    let cursorTargetX = targetX;
    let cursorTargetY = targetY;
    const button = document.querySelector<HTMLButtonElement>(
      "[data-intro-interactive]",
    );

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursorTargetX = targetX;
      cursorTargetY = targetY;

      if (button && !button.disabled) {
        const bounds = button.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        const distance = Math.hypot(targetX - centerX, targetY - centerY);
        const connected = distance < bounds.width / 2 + 120;
        ring.classList.toggle("is-interactive", connected);
        glow.classList.toggle("is-interactive", connected);

        if (connected) {
          const pull = Math.max(0, 1 - distance / (bounds.width / 2 + 120));
          cursorTargetX += (centerX - targetX) * pull * 0.12;
          cursorTargetY += (centerY - targetY) * pull * 0.12;
        }
      } else {
        ring.classList.remove("is-interactive");
        glow.classList.remove("is-interactive");
      }

      cursor.classList.add("is-visible");
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const animate = () => {
      ringX += (cursorTargetX - ringX) * 0.16;
      ringY += (cursorTargetY - ringY) * 0.16;
      glowX += (cursorTargetX - glowX) * 0.07;
      glowY += (cursorTargetY - glowY) * 0.07;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div className="intro-cursor" ref={cursorRef} aria-hidden="true">
      <span className="intro-cursor-glow" ref={glowRef} />
      <span className="intro-cursor-ring" ref={ringRef} />
      <span className="intro-cursor-dot" ref={dotRef} />
    </div>
  );
};

export default IntroCursor;
