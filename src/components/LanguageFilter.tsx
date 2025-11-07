import type { LanguageFilterProps } from '../types/componentTypes';

export const LanguageFilter = ({
  selectedLanguage,
  onLanguageChange,
}: LanguageFilterProps) => {
  // We can probably call some API to get the list of languages
  const languages = [
    { value: "", label: "All Languages" },
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "c++", label: "C++" },
    { value: "c#", label: "C#" },
    { value: "ruby", label: "Ruby" },
    { value: "php", label: "PHP" },
    { value: "swift", label: "Swift" },
    { value: "kotlin", label: "Kotlin" },
    { value: "dart", label: "Dart" },
    { value: "r", label: "R" },
    { value: "shell", label: "Shell" },
  ];

  return (
    <div className="language-filter">
      <label htmlFor="language-select" className="filter-label">
        Filter by Language:
      </label>
      <select
        id="language-select"
        value={selectedLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="language-select"
      >
        {languages.map((lang) => (
          <option key={lang.value} value={lang.value}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
};
