import type { DateFilterProps } from '../types/componentTypes';

// Date filter component for selecting date ranges to show GitHub repositories
// Apart from the predefined options, users can also select a custom date range.
export const DateFilter = ({
  selectedDate,
  dateType,
  customStartDate,
  customEndDate,
  onDateChange,
  onDateTypeChange,
  onCustomDateChange,
}: DateFilterProps) => {
  const dateOptions = [
    { value: "", label: "Any time" },
    { value: "day", label: "Last 24 hours" },
    { value: "week", label: "Last week" },
    { value: "month", label: "Last month" },
    { value: "year", label: "Last year" },
    { value: "custom", label: "Custom range" },
  ];

  // GH API values for date type
  const dateTypeOptions = [
    { value: "pushed", label: "Updated" },
    { value: "created", label: "Created" },
  ];

  const isCustom = selectedDate === "custom";

  // Dates in GH API are in UTC so we need to account for that
  const handleStartDateChange = (date: string) => {
    onCustomDateChange(date, customEndDate);
  };

  const handleEndDateChange = (date: string) => {
    onCustomDateChange(customStartDate, date);
  };

  return (
    <div className="date-filter">
      <label htmlFor="date-type-select" className="filter-label">
        Date:
      </label>
      <select
        id="date-type-select"
        value={dateType}
        onChange={(e) =>
          onDateTypeChange(e.target.value as "created" | "pushed")
        }
        className="date-type-select"
      >
        {dateTypeOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        id="date-select"
        value={selectedDate}
        onChange={(e) => onDateChange(e.target.value)}
        className="date-select"
      >
        {dateOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {isCustom && (
        <div className="custom-date-inputs">
          <div className="date-input-group">
            <label htmlFor="start-date" className="date-input-label">
              From:
            </label>
            <input
              type="date"
              id="start-date"
              value={customStartDate}
              onChange={(e) => handleStartDateChange(e.target.value)}
              className="date-input"
            />
          </div>
          <div className="date-input-group">
            <label htmlFor="end-date" className="date-input-label">
              To:
            </label>
            <input
              type="date"
              id="end-date"
              value={customEndDate}
              onChange={(e) => handleEndDateChange(e.target.value)}
              className="date-input"
            />
          </div>
        </div>
      )}
    </div>
  );
};
