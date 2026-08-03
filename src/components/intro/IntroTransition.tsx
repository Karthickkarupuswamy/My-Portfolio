interface IntroTransitionProps {
  active: boolean;
}

const IntroTransition = ({ active }: IntroTransitionProps) => (
  <div
    className={`intro-transition ${active ? "is-active" : ""}`}
    aria-hidden="true"
  >
    <span className="intro-transition-bloom" />
    <span className="intro-transition-veil" />
  </div>
);

export default IntroTransition;
