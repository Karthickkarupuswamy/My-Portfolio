import {
  lazy,
  PropsWithChildren,
  Suspense,
  useEffect,
  useRef,
} from "react";
import About from "./About";
import Career from "./Career";
import Certifications from "./Certifications";
import Contact from "./Contact";
import CinematicInteractions from "./CinematicInteractions";
import Cursor from "./Cursor";
import Education from "./Education";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import TechStack from "./TechStack";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";
import { setCinematicSectionTimelines } from "./utils/GsapScroll";
import { useMediaQuery } from "../hooks";
import { useLoading } from "../context/loadingContext";
import "./styles/CinematicSections.css";

const CinematicBackdrop = lazy(() => import("./CinematicBackdrop"));

const MainContainer = ({ children }: PropsWithChildren) => {
  const isDesktopView = useMediaQuery("(min-width: 1025px)");
  const { isLoading } = useLoading();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => window.removeEventListener("resize", resizeHandler);
  }, []);

  useEffect(() => setCinematicSectionTimelines(rootRef.current), []);

  return (
    <div className="container-main" ref={rootRef}>
      {!isLoading && (
        <Suspense fallback={null}>
          <CinematicBackdrop />
        </Suspense>
      )}
      <CinematicInteractions />
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Education />
            <Work />
            <Certifications />
            <TechStack />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
