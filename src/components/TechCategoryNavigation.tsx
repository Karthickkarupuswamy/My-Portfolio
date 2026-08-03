import type { KeyboardEvent } from "react";
import type { TechCategory } from "../types/portfolio";

interface TechCategoryNavigationProps {
  categories: TechCategory[];
  activeId: string;
  onSelect: (category: TechCategory) => void;
}

const TechCategoryNavigation = ({
  categories,
  activeId,
  onSelect,
}: TechCategoryNavigationProps) => {
  const moveFocus = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % categories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + categories.length) % categories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    onSelect(categories[nextIndex]);
    const buttons =
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      );
    window.requestAnimationFrame(() => buttons?.[nextIndex]?.focus());
  };

  return (
    <div
      className="ts-category-nav"
      role="tablist"
      aria-label="Technology categories"
    >
      {categories.map((category, index) => {
        const active = category.id === activeId;
        return (
          <button
            type="button"
            role="tab"
            id={`tech-tab-${category.id}`}
            aria-selected={active}
            aria-controls="tech-category-panel"
            tabIndex={active ? 0 : -1}
            className={active ? "is-active" : ""}
            onClick={() => onSelect(category)}
            onKeyDown={(event) => moveFocus(event, index)}
            key={category.id}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
};

export default TechCategoryNavigation;
