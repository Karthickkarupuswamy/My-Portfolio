import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";

type TimelineFactory = () => gsap.core.Timeline;

export function useSectionReveal(
  scopeRef: RefObject<HTMLElement>,
  createTimeline: TimelineFactory,
  threshold = 0.12,
) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let observer: IntersectionObserver | undefined;
    const context = gsap.context(() => {
      const timeline = createTimeline();
      let played = false;

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || played) return;
          played = true;
          timeline.play();
          observer?.disconnect();
        },
        { threshold },
      );
      observer.observe(scope);
    }, scope);

    return () => {
      observer?.disconnect();
      context.revert();
    };
  }, [createTimeline, scopeRef, threshold]);
}
