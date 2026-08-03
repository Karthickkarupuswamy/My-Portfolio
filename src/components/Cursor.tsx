import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(cursor, "x", {
      duration: 0.34,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(cursor, "y", {
      duration: 0.34,
      ease: "power3.out",
    });

    const onPointerMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      cursor.classList.add("cursor-visible");
      const target = event.target as HTMLElement | null;
      cursor.classList.toggle(
        "cursor-depth",
        Boolean(target?.closest("[data-cinematic-card]")),
      );
      cursor.style.setProperty("--flight-x", `${event.clientX}px`);
      cursor.style.setProperty("--flight-y", `${event.clientY}px`);
    };

    const onPointerLeave = () => cursor.classList.remove("cursor-visible");
    const cleanups: Array<() => void> = [];

    window.addEventListener("pointermove", onPointerMove);
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    document.querySelectorAll("[data-cursor], a, button").forEach((item) => {
      const element = item as HTMLElement;
      const onEnter = () => {
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        } else {
          cursor.classList.add("cursor-interactive");
        }
      };
      const onLeave = () =>
        cursor.classList.remove("cursor-disable", "cursor-interactive");

      element.addEventListener("pointerenter", onEnter);
      element.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        element.removeEventListener("pointerenter", onEnter);
        element.removeEventListener("pointerleave", onLeave);
      });
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div className="cursor-main" ref={cursorRef} aria-hidden="true">
      <span className="cursor-orb-shell">
        <span className="cursor-orb-core" />
        <span className="cursor-orb-glint" />
      </span>
      <span className="cursor-flight-trail" />
    </div>
  );
};

export default Cursor;
