import { useState, useRef, useEffect } from "react";
import type { QuickFiltersProps, QuickFilter } from '../types/componentTypes';

// Quick filters component for quickly searching GitHub repositories
export const QuickFilters = ({
  onQuickSearch,
  isLoading,
}: QuickFiltersProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // We basically just pass the query and sort which GH API supports
  const quickFilters: QuickFilter[] = [
    { label: "Top Rated", icon: "⭐", query: "stars:>1000", sortBy: "stars" },
    { label: "Most Forked", icon: "🍴", query: "forks:>500", sortBy: "forks" },
    {
      label: "Trending Today",
      icon: "🔥",
      query:
        "created:>=" +
        new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      sortBy: "stars",
    },
    {
      label: "Recently Updated",
      icon: "🚀",
      query:
        "pushed:>=" +
        new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
      sortBy: "updated",
    },
  ];

  const handleQuickFilterClick = (filter: QuickFilter) => {
    onQuickSearch(filter.query, filter.sortBy);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="quick-filters" ref={dropdownRef}>
      <button
        className="quick-filters-toggle"
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoading}
      >
        Quick Search
        <span className="toggle-icon">✨</span>
        <span className={`toggle-arrow ${isOpen ? "open" : ""}`}>▼</span>
      </button>

      {isOpen && (
        <div className="quick-filters-dropdown">
          {quickFilters.map((filter) => (
            <button
              key={filter.label}
              className="quick-filter-option"
              onClick={() => handleQuickFilterClick(filter)}
              disabled={isLoading}
            >
              <span className="filter-icon">{filter.icon}</span>
              {filter.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
