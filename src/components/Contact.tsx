import { useRef } from "react";
import gsap from "gsap";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { MdArrowForward, MdArrowOutward } from "react-icons/md";
import "./styles/Contact.css";
import { profile } from "../data/portfolioData";
import { usePointerGlow, useSectionReveal } from "../hooks";

const contactItems = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
  },
];

const socialItems = [
  {
    label: "GitHub",
    href: profile.github,
    icon: FiGithub,
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    icon: FiLinkedin,
  },
];

const ContactDetails = () => (
  <div className="contact-details" aria-label="Contact details">
    {contactItems.map((item) => (
      <a className="contact-detail-row" href={item.href} key={item.label}>
        <span className="contact-detail-copy">
          <small>{item.label}</small>
          <strong>{item.value}</strong>
        </span>
        <span className="contact-detail-arrow" aria-hidden="true">
          <MdArrowForward />
        </span>
      </a>
    ))}
  </div>
);

const SocialLinks = () => (
  <div className="contact-social-group">
    <p className="contact-meta-label">Connect</p>
    <div className="contact-social-links">
      {socialItems.map(({ label, href, icon: Icon }) => (
        <a
          className="contact-social-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          key={label}
        >
          <Icon aria-hidden="true" />
          <span>{label}</span>
          <MdArrowOutward aria-hidden="true" />
        </a>
      ))}
    </div>
  </div>
);

const AvailabilityStatus = () => (
  <div className="contact-availability">
    <span className="contact-status-dot" aria-hidden="true" />
    <span>Available for opportunities</span>
  </div>
);

const ContactFooter = () => (
  <footer className="contact-footer">
    <div className="contact-signature">
      <small>Designed &amp; developed by</small>
      <strong>{profile.name}</strong>
    </div>
    <p>© 2026 {profile.brand}</p>
  </footer>
);

const createContactTimeline = () =>
  gsap
    .timeline({
      paused: true,
      defaults: { ease: "power3.out" },
    })
    .from(".contact-atmosphere", {
      autoAlpha: 0,
      scale: 0.98,
      duration: 1.2,
    })
    .from(
      ".contact-eyebrow",
      { autoAlpha: 0, y: 14, duration: 0.55 },
      "-=0.8",
    )
    .from(
      ".contact-title-line",
      {
        autoAlpha: 0,
        y: 42,
        filter: "blur(7px)",
        stagger: 0.12,
        duration: 0.85,
      },
      "-=0.36",
    )
    .from(
      ".contact-intro",
      { autoAlpha: 0, y: 18, duration: 0.6 },
      "-=0.48",
    )
    .from(
      ".contact-cta",
      { autoAlpha: 0, y: 14, scale: 0.98, duration: 0.65 },
      "-=0.35",
    )
    .from(
      ".contact-side-header, .contact-detail-row, .contact-social-group, .contact-availability",
      {
        autoAlpha: 0,
        y: 18,
        stagger: 0.09,
        duration: 0.62,
      },
      "-=0.48",
    )
    .from(
      ".contact-footer",
      { autoAlpha: 0, y: 12, duration: 0.55 },
      "-=0.34",
    );

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);

  useSectionReveal(sectionRef, createContactTimeline, 0.14);
  usePointerGlow(cardRef, lightRef);

  return (
    <section
      className="contact-section section-container"
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
    >
      <div className="contact-card" ref={cardRef}>
        <div className="contact-atmosphere" aria-hidden="true">
          <span className="contact-pointer-light" ref={lightRef} />
          <span className="contact-grid" />
          <span className="contact-grain" />
        </div>

        <div className="contact-main">
          <div className="contact-hero">
            <p className="contact-eyebrow">Contact</p>
            <h2 className="contact-title" id="contact-heading">
              <span className="contact-title-line">Let's build</span>
              <span className="contact-title-line">something</span>
              <span className="contact-title-line">
                <em>great.</em>
              </span>
            </h2>
            <p className="contact-intro">
              Have an idea, opportunity, or project in mind?
              <br />
              Let's create something meaningful together.
            </p>
            <a className="contact-cta" href={`mailto:${profile.email}`}>
              <span>Start a conversation</span>
              <MdArrowForward aria-hidden="true" />
            </a>
          </div>

          <div className="contact-side">
            <div className="contact-side-header">
              <p>Direct contact</p>
              <span>Usually responds within 24 hours</span>
            </div>
            <ContactDetails />
            <div className="contact-side-meta">
              <SocialLinks />
              <AvailabilityStatus />
            </div>
          </div>
        </div>

        <ContactFooter />
      </div>
    </section>
  );
};

export default Contact;
