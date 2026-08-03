import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { navigationSections } from "../../config/navigation";
import { profile } from "../../data/portfolioData";
import { useActiveSection } from "../../hooks";
import { getActiveSmoother } from "../utils/scrollRuntime";
import "./MobileMenu.css";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useActiveSection();

  useEffect(() => {
    const smoother = getActiveSmoother();
    document.body.classList.toggle("mobile-menu-open", isOpen);
    smoother?.paused(isOpen);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("mobile-menu-open");
      smoother?.paused(false);
    };
  }, [isOpen]);

  const navigateTo = (sectionId: string) => {
    setIsOpen(false);

    window.setTimeout(() => {
      const smoother = getActiveSmoother();
      if (smoother) {
        smoother.paused(false);
        smoother.scrollTo(`#${sectionId}`, true, "top top");
      } else {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  };

  return (
    <>
      <button
        type="button"
        className={`mobile-menu-toggle ${isOpen ? "is-open" : ""}`}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      {createPortal(
        <div
          className={`mobile-menu-layer ${isOpen ? "is-open" : ""}`}
          aria-hidden={!isOpen}
        >
          <button
            type="button"
            className="mobile-menu-backdrop"
            tabIndex={isOpen ? 0 : -1}
            aria-label="Close navigation menu"
            onClick={() => setIsOpen(false)}
          />

          <aside
            className="mobile-menu-panel"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            <div className="mobile-menu-eyebrow">
              <span>Navigation</span>
              <button
                type="button"
                className="mobile-menu-close"
                tabIndex={isOpen ? 0 : -1}
                aria-label="Close navigation menu"
                onClick={() => setIsOpen(false)}
              >
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </button>
            </div>

            <nav>
              <ol>
                {navigationSections.map((section, index) => (
                  <li
                    key={section.id}
                    style={{ "--menu-index": index } as CSSProperties}
                  >
                    <button
                      type="button"
                      className={activeId === section.id ? "is-active" : ""}
                      tabIndex={isOpen ? 0 : -1}
                      aria-current={
                        activeId === section.id ? "location" : undefined
                      }
                      onClick={() => navigateTo(section.id)}
                    >
                      <span>{section.label}</span>
                      <span className="mobile-menu-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mobile-menu-footer">
              <a href={`mailto:${profile.email}`} tabIndex={isOpen ? 0 : -1}>
                {profile.email}
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                tabIndex={isOpen ? 0 : -1}
              >
                Resume ↗
              </a>
            </div>
          </aside>
        </div>,
        document.body,
      )}
    </>
  );
};

export default MobileMenu;
