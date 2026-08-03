import "./styles/About.css";
import { aboutSkillGroups, profile } from "../data/portfolioData";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <div className="about-accent-line"></div>
        {profile.summary.map((paragraph) => (
          <p className="para" key={paragraph.slice(0, 24)}>
            {paragraph}
          </p>
        ))}

        <div className="about-skills-grid">
          {aboutSkillGroups.map((group) => (
            <div
              className="about-skill-group"
              data-cinematic-card="compact"
              key={group.title}
            >
              <h5>{group.title}</h5>
              <div className="about-tags">
                {group.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
