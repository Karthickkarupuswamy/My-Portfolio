import "./styles/Career.css";
import { experience } from "../data/portfolioData";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box-wrap">
            {experience.map((item) => (
              <div
                className="career-info-box"
                data-cinematic-card="standard"
                key={item.id}
              >
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{item.role}</h4>
                    <h5>{item.company}</h5>
                  </div>
                  <h3 className="career-period">{item.period}</h3>
                </div>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
