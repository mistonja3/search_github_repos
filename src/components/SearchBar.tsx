import type { FormEvent } from "react";
import type { SearchBarProps } from '../types/componentTypes';

// Search bar component for searching GitHub repositories
export const SearchBar = ({
  query,
  onQueryChange,
  onSearch,
  isLoading,
}: SearchBarProps) => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search GitHub repositories by name or topic..."
        className="search-input"
        disabled={isLoading}
      />
      <button type="submit" className="search-button" disabled={isLoading}>
        {isLoading ? "Searching..." : "Search"}
      </button>
    </form>
  );
};
