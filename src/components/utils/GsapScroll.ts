import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function setAvatarTimeline(root: HTMLElement | null) {
  if (!root) return () => undefined;

  const context = gsap.context(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      gsap.set(".what-box-in", { display: "flex" });
      return;
    }

    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: ".landing-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".about-section",
        start: "center 55%",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: ".whatIDO",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    if (window.innerWidth > 1024) {
      tl1
        .fromTo(".character-model", { x: 0 }, { x: "-22%", duration: 1 }, 0)
        .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
        .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
        .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0);

      tl2
        .fromTo(
          ".character-model",
          { pointerEvents: "inherit", scale: 1 },
          {
            pointerEvents: "none",
            x: "-8%",
            scale: 0.92,
            delay: 2,
            duration: 5,
          },
          0,
        )
        .fromTo(
          ".what-box-in",
          { display: "none" },
          { display: "flex", duration: 0.1, delay: 5.5 },
          0,
        )
        .fromTo(
          ".character-rim",
          { opacity: 1, scaleX: 1.4 },
          { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
          0.3,
        );

      tl3.fromTo(
        ".character-model",
        { y: "0%", opacity: 1 },
        { y: "-100%", opacity: 0, duration: 4, ease: "none", delay: 1 },
        0,
      );
    } else {
      gsap.timeline({
        scrollTrigger: {
          trigger: ".what-box-in",
          start: "top 70%",
          end: "bottom top",
        },
      }).to(".what-box-in", { display: "flex", duration: 0.1 }, 0);
    }
  });

  return () => context.revert();
}

export function setAllTimeline() {
  const context = gsap.context(() => {
    const careerTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".career-section",
        start: "top 30%",
        end: "100% center",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    careerTimeline
      .fromTo(
        ".career-timeline",
        { maxHeight: "10%" },
        { maxHeight: "100%", duration: 0.5 },
        0,
      )
      .fromTo(
        ".career-timeline",
        { opacity: 0 },
        { opacity: 1, duration: 0.1 },
        0,
      )
      .fromTo(
        ".career-info-box",
        { opacity: 0 },
        { opacity: 1, stagger: 0.1, duration: 0.5 },
        0,
      )
      .fromTo(
        ".career-dot",
        { animationIterationCount: "infinite" },
        { animationIterationCount: "1", delay: 0.3, duration: 0.1 },
        0,
      );
  });

  return () => context.revert();
}

export function setCinematicSectionTimelines(scope: HTMLElement | null) {
  if (!scope) return () => undefined;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reducedMotion) return () => undefined;
  const compactMotion = window.matchMedia("(max-width: 1024px)").matches;

  const context = gsap.context(() => {
    const sections = gsap.utils.toArray<HTMLElement>(
      ".about-section, .whatIDO, .career-section, .edu-section, .cert-section",
    );

    sections.forEach((section) => {
      section.classList.add("cinematic-reveal");
      gsap.fromTo(
        section,
        {
          autoAlpha: compactMotion ? 0.7 : 0.36,
          y: compactMotion ? 34 : 74,
          z: compactMotion ? -24 : -110,
          rotateX: compactMotion ? 0.6 : 2.4,
          filter: compactMotion ? "blur(2px)" : "blur(9px)",
        },
        {
          autoAlpha: 1,
          y: 0,
          z: 0,
          rotateX: 0,
          filter: "blur(0px)",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            end: "top 48%",
            scrub: compactMotion ? 0.35 : 0.65,
            invalidateOnRefresh: true,
          },
        },
      );

      const heading = section.querySelector<HTMLElement>("h2, .title");
      if (heading) {
        gsap.fromTo(
          heading,
          { x: -28, opacity: 0.5 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
              end: "top 58%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    });
  }, scope);

  return () => {
    context.revert();
    scope
      .querySelectorAll(".cinematic-reveal")
      .forEach((section) => section.classList.remove("cinematic-reveal"));
  };
}
