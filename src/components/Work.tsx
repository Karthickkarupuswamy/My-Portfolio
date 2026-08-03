import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { useRef } from "react";
import { MdArrowForward } from "react-icons/md";
import { projects } from "../data/portfolioData";
import { usePointerGlow, useSectionReveal } from "../hooks";

const createWorkTimeline = () =>
  gsap
    .timeline({
      paused: true,
      defaults: { ease: "power3.out" },
    })
        .from(".work-atmosphere", {
          autoAlpha: 0,
          scale: 0.98,
          duration: 1.15,
        })
        .from(
          ".work-heading-line",
          {
            autoAlpha: 0,
            y: 34,
            filter: "blur(6px)",
            duration: 0.78,
          },
          "-=0.8",
        )
        .from(
          ".work-title-kicker",
          { autoAlpha: 0, y: 14, duration: 0.52 },
          "-=0.35",
        )
        .from(
          ".work-header-copy",
          { autoAlpha: 0, y: 15, duration: 0.58 },
          "-=0.42",
        )
        .from(
          ".work-featured",
          { autoAlpha: 0, y: 46, scale: 0.985, duration: 0.9 },
          "-=0.36",
        )
        .from(
          ".work-image",
          {
            autoAlpha: 0,
            x: -34,
            scale: 0.975,
            duration: 0.82,
          },
          "-=0.52",
        )
        .fromTo(
          ".work-visual",
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.05,
            ease: "power4.inOut",
          },
          "-=0.65",
        )
        .from(
          ".work-project-meta, .work-project-title, .work-description, .work-project-specs, .work-stack-label, .work-live-link",
          {
            autoAlpha: 0,
            y: 16,
            stagger: 0.065,
            duration: 0.55,
          },
          "-=0.56",
        )
        .from(
          ".work-tag",
          {
            autoAlpha: 0,
            y: 8,
            scale: 0.94,
            stagger: 0.045,
            duration: 0.42,
          },
          "-=0.4",
        );

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);

  useSectionReveal(sectionRef, createWorkTimeline);
  usePointerGlow(cardRef, lightRef, {
    tiltSelector: ".work-image-in",
    maxRotateX: 1.8,
    maxRotateY: 2.2,
    verticalShift: 3,
    minWidth: 1025,
  });

  const project = projects[0];

  return (
    <section
      className="work-section work-section-featured"
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
    >
      <div className="work-atmosphere" aria-hidden="true">
        <span className="work-grid" />
        <span className="work-light work-light-one" />
        <span className="work-light work-light-two" />
      </div>

      <div className="work-container section-container">
        <header className="work-header">
          <div>
            <h2 className="work-main-title" id="work-heading">
              <span className="work-heading-line">
                My <em>Work</em>
              </span>
            </h2>
            <p className="work-title-kicker">
              built for people. engineered to scale.
            </p>
          </div>
          <p className="work-header-copy">
            A featured frontend product shaped around clear user journeys,
            responsive interaction, and maintainable React architecture.
          </p>
        </header>

        <div
          className="work-featured"
          key={project.id}
          ref={cardRef}
        >
          <span className="work-pointer-light" ref={lightRef} aria-hidden="true" />
          <WorkImage
            image={project.image}
            alt={project.title}
            link={project.live || project.github}
          />
          <div className="work-info">
            <div className="work-project-meta">
              <span className="work-project-index">01</span>
              <p>Featured project</p>
              <small>{project.category}</small>
              <span className="work-project-status">
                <i aria-hidden="true" />
                Live experience
              </span>
            </div>
            <h3 className="work-project-title">{project.title}</h3>
            <p className="work-description">{project.description}</p>
            <dl className="work-project-specs">
              <div>
                <dt>Role</dt>
                <dd>Frontend development</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Responsive commerce</dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>Live product experience</dd>
              </div>
            </dl>
            <p className="work-stack-label">Tools &amp; technologies</p>
            <div className="work-tags-flex">
              {project.tools.map((tool) => (
                <span className="work-tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
            {project.live && (
              <a
                className="work-live-link"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                <span>View live project</span>
                <MdArrowForward aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
