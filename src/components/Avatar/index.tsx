import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoading } from "../../context/loadingContext";
import { setAvatarTimeline, setAllTimeline } from "../utils/GsapScroll";
import "../styles/Avatar.css";

const Avatar = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const { setLoading, markAssetReady } = useLoading();
  const progressRef = useRef(12);

  useEffect(() => {
    const tick = window.setInterval(() => {
      if (progressRef.current >= 86) {
        window.clearInterval(tick);
        return;
      }
      progressRef.current += Math.random() * 4 + 1;
      setLoading(Math.min(86, Math.round(progressRef.current)));
    }, 180);

    return () => window.clearInterval(tick);
  }, [setLoading]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.innerWidth > 1024;
    const root = rootRef.current;
    const image = imageRef.current;
    if (!root || !image) return;

    const cleanupAvatarTimeline = setAvatarTimeline(root);
    const cleanupSectionTimeline = setAllTimeline();

    if (reduced || !isDesktop) {
      return () => {
        cleanupAvatarTimeline();
        cleanupSectionTimeline();
      };
    }

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetX = ((event.clientX / innerWidth) - 0.5) * 18;
      targetY = ((event.clientY / innerHeight) - 0.5) * 10;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      image.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotateY(${currentX * 0.35}deg) rotateX(${-currentY * 0.25}deg)`;
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
      cleanupAvatarTimeline();
      cleanupSectionTimeline();
    };
  }, []);

  const handleLoaded = () => {
    progressRef.current = 100;
    setLoading(100);
    markAssetReady();
    rootRef.current?.classList.add("avatar-loaded");
    requestAnimationFrame(() => ScrollTrigger.refresh());
    gsap.fromTo(
      ".avatar-figure",
      { opacity: 0, y: 40, filter: "blur(8px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out", delay: 0.15 }
    );
  };

  const handleError = () => {
    progressRef.current = 100;
    setLoading(100);
    markAssetReady();
    rootRef.current?.classList.add("avatar-loaded");
  };

  return (
    <div className="character-container avatar-container" ref={rootRef}>
      <div className="character-model avatar-model" data-cursor="disable">
        <div className="avatar-glow" aria-hidden="true" />
        <div className="avatar-grid" aria-hidden="true" />
        <div className="character-rim avatar-rim" aria-hidden="true" />
        <img
          ref={imageRef}
          className="avatar-figure"
          src="/images/home-anime-character-clean.png?v=professional-anime"
          alt="Karthick K illustrated portrait"
          onLoad={handleLoaded}
          onError={handleError}
          draggable={false}
        />
      </div>
    </div>
  );
};

export default Avatar;
