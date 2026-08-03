import type { ScrollSmoother } from "gsap/ScrollSmoother";

let activeSmoother: ScrollSmoother | null = null;

export function setActiveSmoother(smoother: ScrollSmoother | null) {
  activeSmoother = smoother;
}

export function getActiveSmoother() {
  return activeSmoother;
}
