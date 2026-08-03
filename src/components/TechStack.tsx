import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { techCategories } from "../data/portfolioData";
import type { TechCategory, TechItem } from "../types/portfolio";
import TechCategoryNavigation from "./TechCategoryNavigation";
import TechEcosystem from "./TechEcosystem";
import TechStackHeader from "./TechStackHeader";
import "./styles/TechStack.css";

const initialCategory = techCategories[0];
const initialTechnology =
  initialCategory.technologies.find(({ id }) => id === "react") ??
  initialCategory.technologies[0];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ecosystemRef = useRef<HTMLDivElement>(null);
  const categoryChangedRef = useRef(false);
  const firstPaintRef = useRef(true);
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategory.id);
  const [activeTechnologyId, setActiveTechnologyId] = useState(
    initialTechnology.id,
  );

  const activeCategory =
    techCategories.find(({ id }) => id === activeCategoryId) ?? initialCategory;
  const activeTechnology =
    activeCategory.technologies.find(
      ({ id }) => id === activeTechnologyId,
    ) ?? activeCategory.technologies[0];

  const selectCategory = (category: TechCategory) => {
    if (category.id === activeCategoryId) return;
    categoryChangedRef.current = true;
    setActiveCategoryId(category.id);
    setActiveTechnologyId(category.technologies[0].id);
  };

  const selectTechnology = (technology: TechItem) => {
    setActiveTechnologyId(technology.id);
  };

  useEffect(() => {
    const icons = techCategories.flatMap(({ technologies }) =>
      technologies.map(({ icon }) => icon),
    );
    icons.forEach((icon) => {
      const image = new Image();
      image.decoding = "async";
      image.src = icon;
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    let revealed = false;
    let timeline: gsap.core.Timeline | undefined;

    const context = gsap.context(() => {
      timeline = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .from(".ts-eyebrow", { autoAlpha: 0, y: 12, duration: 0.5 })
        .from(
          ".ts-header h2",
          { autoAlpha: 0, y: 26, duration: 0.8 },
          "-=0.24",
        )
        .from(".ts-description", { autoAlpha: 0, y: 16, duration: 0.6 }, "-=0.5")
        .from(".ts-category-nav", { autoAlpha: 0, y: 14, duration: 0.6 }, "-=0.4")
        .from(
          ".ts-ecosystem-frame",
          { autoAlpha: 0, y: 34, scale: 0.99, duration: 0.9 },
          "-=0.36",
        )
        .fromTo(
          ".ts-orbit-node, .ts-mobile-tile",
          { autoAlpha: 0, scale: 0.86 },
          {
            autoAlpha: 1,
            scale: 1,
            stagger: 0.05,
            duration: 0.55,
            clearProps: "opacity,visibility,transform",
          },
          "-=0.55",
        )
        .from(
          ".ts-orbit-core",
          { autoAlpha: 0, scale: 0.94, duration: 0.6 },
          "-=0.7",
        );
    }, section);

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      timeline?.play();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    observer.observe(section);

    // Safety net so the section can never stay hidden if the observer is
    // starved by the intro transition or a scroll container refresh.
    const fallback = window.setTimeout(() => {
      if (section.getBoundingClientRect().top < window.innerHeight) reveal();
    }, 3500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      context.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const ecosystem = ecosystemRef.current;
    if (!ecosystem) return;
    if (firstPaintRef.current) {
      firstPaintRef.current = false;
      return;
    }
    if (prefersReducedMotion()) return;

    gsap.fromTo(
      ecosystem.querySelectorAll(".ts-core-icon"),
      { autoAlpha: 0.25, scale: 0.88 },
      {
        autoAlpha: 1,
        scale: 1,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "opacity,visibility,transform",
      },
    );
    gsap.fromTo(
      ecosystem.querySelectorAll(".ts-details"),
      { autoAlpha: 0, y: 8 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "opacity,visibility,transform",
      },
    );
  }, [activeTechnologyId]);

  useEffect(() => {
    if (!categoryChangedRef.current || !ecosystemRef.current) return;
    categoryChangedRef.current = false;
    if (prefersReducedMotion()) return;

    gsap.fromTo(
      ecosystemRef.current.querySelectorAll(".ts-orbit-node, .ts-mobile-tile"),
      { autoAlpha: 0, scale: 0.88 },
      {
        autoAlpha: 1,
        scale: 1,
        duration: 0.55,
        stagger: 0.045,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "opacity,visibility,transform",
      },
    );
  }, [activeCategoryId]);

  useEffect(() => {
    const ecosystem = ecosystemRef.current;
    if (!ecosystem) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1025px)",
    ).matches;
    if (!finePointer || prefersReducedMotion()) return;

    gsap.set(ecosystem, { transformPerspective: 1200 });
    const rotateX = gsap.quickTo(ecosystem, "rotateX", {
      duration: 0.9,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(ecosystem, "rotateY", {
      duration: 0.9,
      ease: "power3.out",
    });

    let bounds = ecosystem.getBoundingClientRect();
    const measure = () => {
      bounds = ecosystem.getBoundingClientRect();
    };

    const onPointerMove = (event: PointerEvent) => {
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateX(-y * 1.6);
      rotateY(x * 2);
    };
    const onPointerLeave = () => {
      rotateX(0);
      rotateY(0);
    };

    ecosystem.addEventListener("pointerenter", measure);
    ecosystem.addEventListener("pointermove", onPointerMove, { passive: true });
    ecosystem.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });

    return () => {
      ecosystem.removeEventListener("pointerenter", measure);
      ecosystem.removeEventListener("pointermove", onPointerMove);
      ecosystem.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
      gsap.killTweensOf(ecosystem);
    };
  }, []);

  return (
    <section
      className="ts-section techstack"
      id="tech-stack"
      ref={sectionRef}
      data-cursor="disable"
      aria-labelledby="tech-stack-heading"
    >
      <div className="ts-atmosphere" aria-hidden="true">
        <span className="ts-light ts-light-one" />
        <span className="ts-light ts-light-two" />
        <span className="ts-grain" />
      </div>

      <div className="ts-container section-container">
        <TechStackHeader />
        <TechCategoryNavigation
          categories={techCategories}
          activeId={activeCategory.id}
          onSelect={selectCategory}
        />
        <TechEcosystem
          technologies={activeCategory.technologies}
          activeTechnology={activeTechnology}
          categoryId={activeCategory.id}
          frameRef={ecosystemRef}
          onSelect={selectTechnology}
        />
      </div>
    </section>
  );
};

export default TechStack;
