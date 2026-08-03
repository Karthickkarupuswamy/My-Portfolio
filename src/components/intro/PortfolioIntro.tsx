import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { profile } from "../../data/portfolioData";
import { useLoading } from "../../context/loadingContext";
import EnterProfileButton from "./EnterProfileButton";
import IntroCursor from "./IntroCursor";
import IntroTransition from "./IntroTransition";
import "./PortfolioIntro.css";

const CharacterScene = lazy(() => import("./CharacterScene"));

interface PortfolioIntroProps {
  percent: number;
  assetReady: boolean;
}

const PortfolioIntro = ({ percent, assetReady }: PortfolioIntroProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const exitStartedRef = useRef(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [landed, setLanded] = useState(false);
  const [ctaReady, setCtaReady] = useState(false);
  const [exiting, setExiting] = useState(false);
  const { setIsLoading } = useLoading();

  const handleSceneReady = useCallback(() => setSceneReady(true), []);
  const handleLanded = useCallback(() => setLanded(true), []);
  const portfolioReady = assetReady || percent >= 100;

  useEffect(() => {
    if (!landed || !portfolioReady) {
      setCtaReady(false);
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = window.setTimeout(
      () => setCtaReady(true),
      reducedMotion ? 80 : 420,
    );

    return () => window.clearTimeout(timer);
  }, [landed, portfolioReady]);

  useEffect(() => {
    const root = rootRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (!root || reducedMotion || coarsePointer) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      root.style.setProperty("--intro-parallax-x", `${currentX * 22}px`);
      root.style.setProperty("--intro-parallax-y", `${currentY * 14}px`);
      root.style.setProperty(
        "--intro-parallax-inverse-x",
        `${currentX * -15}px`,
      );
      root.style.setProperty(
        "--intro-parallax-inverse-y",
        `${currentY * -10}px`,
      );
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const enterPortfolio = useCallback(() => {
    if (!landed || exiting || exitStartedRef.current) return;
    exitStartedRef.current = true;
    setExiting(true);

    import("../utils/initialFX").then(({ initialFX }) => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.setTimeout(() => initialFX(), reducedMotion ? 40 : 360);
      window.setTimeout(
        () => setIsLoading(false),
        reducedMotion ? 320 : 980,
      );
    });
  }, [exiting, landed, setIsLoading]);

  const progress = sceneReady ? 100 : Math.min(92, Math.max(8, percent));

  return (
    <section
      ref={rootRef}
      className={[
        "portfolio-intro",
        sceneReady ? "is-scene-ready" : "",
        landed ? "has-landed" : "",
        ctaReady ? "is-entry-ready" : "",
        exiting ? "is-exiting" : "",
      ].join(" ")}
      role="dialog"
      aria-modal="true"
      aria-label="Karthick K portfolio introduction"
    >
      <div className="intro-atmosphere" aria-hidden="true">
        <span className="intro-cloud intro-cloud-one" />
        <span className="intro-cloud intro-cloud-two" />
        <span className="intro-horizon" />
        <span className="intro-vignette" />
      </div>

      <header className="intro-header">
        <span className="intro-brand">
          {profile.brand}
        </span>
        <div className="intro-header-meta">
          <span>Software Developer</span>
        </div>
      </header>

      <div className="intro-scene-wrap" aria-hidden="true">
        <Suspense
          fallback={<div className="intro-scene-loading">Loading scene</div>}
        >
          <CharacterScene
            onSceneReady={handleSceneReady}
            onLanded={handleLanded}
          />
        </Suspense>
      </div>

      <div className="intro-copy">
        <p className="intro-kicker">Karthick K / Portfolio 2026</p>
        <h1>
          Frontend
          <span>Developer</span>
        </h1>
        <div className="intro-copy-rule" aria-hidden="true" />
        <p className="intro-copy-support">
          I build modern, responsive and interactive web experiences.
        </p>
      </div>

      <div
        className="intro-loading-status"
        aria-live="polite"
        aria-label={`Loading ${progress} percent`}
      >
        <span>{sceneReady ? "Scene ready" : "Initializing environment"}</span>
        <span className="intro-loading-line">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </span>
        <span>{progress}%</span>
      </div>

      <div className="intro-entry">
        <EnterProfileButton
          disabled={!ctaReady || exiting}
          onEnter={enterPortfolio}
        />
      </div>

      <footer className="intro-footer">
        <span>React.js · Next.js · TypeScript</span>
      </footer>

      <IntroCursor />
      <IntroTransition active={exiting} />
    </section>
  );
};

export default PortfolioIntro;
