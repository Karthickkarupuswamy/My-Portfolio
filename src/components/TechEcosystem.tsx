import type { CSSProperties, RefObject } from "react";
import type { TechItem } from "../types/portfolio";
import TechDetails from "./TechDetails";

interface TechEcosystemProps {
  technologies: TechItem[];
  activeTechnology: TechItem;
  categoryId: string;
  frameRef: RefObject<HTMLDivElement>;
  onSelect: (technology: TechItem) => void;
}

interface TechNodeProps {
  technology: TechItem;
  active: boolean;
  style?: CSSProperties;
  compact?: boolean;
  onSelect: (technology: TechItem) => void;
}

const TechNode = ({
  technology,
  active,
  style,
  compact = false,
  onSelect,
}: TechNodeProps) => (
  <button
    type="button"
    className={[
      compact ? "ts-mobile-tile" : "ts-orbit-node",
      active ? "is-active" : "",
    ].join(" ")}
    style={style}
    aria-pressed={active}
    aria-label={`${technology.name}: ${technology.description}`}
    onMouseEnter={() => onSelect(technology)}
    onFocus={() => onSelect(technology)}
    onClick={() => onSelect(technology)}
  >
    <span className="ts-node-icon">
      <img src={technology.icon} alt="" decoding="async" />
    </span>
    {compact && (
      <span className="ts-mobile-tile-copy">
        <strong>{technology.name}</strong>
        <small>{technology.category}</small>
      </span>
    )}
  </button>
);

const TechEcosystem = ({
  technologies,
  activeTechnology,
  categoryId,
  frameRef,
  onSelect,
}: TechEcosystemProps) => (
  <div
    className="ts-ecosystem-frame"
    id="tech-category-panel"
    role="tabpanel"
    aria-labelledby={`tech-tab-${categoryId}`}
    ref={frameRef}
  >
    <div className="ts-ecosystem-stage">
      <div className="ts-orbit-grid" aria-hidden="true" />
      <div className="ts-orbit-lines" aria-hidden="true">
        {technologies.map((technology, index) => {
          const angle = (360 / technologies.length) * index - 90;
          return (
            <span
              style={{ transform: `rotate(${angle}deg)` }}
              key={technology.id}
            />
          );
        })}
      </div>

      <div className="ts-orbit-core">
        <span className="ts-core-halo" aria-hidden="true" />
        <span className="ts-core-ring ts-core-ring-one" aria-hidden="true" />
        <span className="ts-core-ring ts-core-ring-two" aria-hidden="true" />
        <div className="ts-core-icon">
          <img src={activeTechnology.icon} alt="" decoding="async" />
        </div>
        <TechDetails technology={activeTechnology} />
      </div>

      <div className="ts-orbit-nodes">
        {technologies.map((technology, index) => {
          const angle = ((Math.PI * 2) / technologies.length) * index - Math.PI / 2;
          const left = 50 + Math.cos(angle) * 41;
          const top = 50 + Math.sin(angle) * 41;
          return (
            <TechNode
              technology={technology}
              active={technology.id === activeTechnology.id}
              style={{ left: `${left}%`, top: `${top}%` }}
              onSelect={onSelect}
              key={technology.id}
            />
          );
        })}
      </div>
    </div>

    <div className="ts-mobile-layout">
      <div className="ts-mobile-grid">
        {technologies.map((technology) => (
          <TechNode
            technology={technology}
            active={technology.id === activeTechnology.id}
            compact
            onSelect={onSelect}
            key={technology.id}
          />
        ))}
      </div>
      <TechDetails technology={activeTechnology} />
    </div>
  </div>
);

export default TechEcosystem;
