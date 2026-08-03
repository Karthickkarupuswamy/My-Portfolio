import type { TechItem } from "../types/portfolio";

interface TechDetailsProps {
  technology: TechItem;
}

const TechDetails = ({ technology }: TechDetailsProps) => (
  <div className="ts-details" aria-live="polite">
    <p>{technology.category}</p>
    <h3>{technology.name}</h3>
    <span>{technology.description}</span>
  </div>
);

export default TechDetails;
