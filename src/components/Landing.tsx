import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { profile } from "../data/portfolioData";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <h2>Hello! I'm</h2>
          <h1>
            {profile.firstName} <span>{profile.lastName}</span>
          </h1>
        </div>
        <div className="landing-info">
          <h3>{profile.roleLine}</h3>
          <h2 className="landing-info-h2">
            <div className="landing-h2-1">{profile.subtitlePrimary}</div>
            <div className="landing-h2-2">{profile.subtitleSecondary}</div>
          </h2>
          <h2>
            <div className="landing-h2-info">Developer</div>
            <div className="landing-h2-info-1">Specialist</div>
          </h2>
          <p className="landing-proof">
            Production UI · TypeScript · Reusable architecture
          </p>
        </div>
      </div>
      {children}
    </div>
  );
};

export default Landing;
