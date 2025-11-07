import type { GitHubSearchResponse, SearchParams } from "../types/github";

const GITHUB_API_BASE_URL = "https://api.github.com";

const getDateFromFilter = (filter: string): string => {
  const date = new Date();

  switch (filter) {
    case "day":
      date.setDate(date.getDate() - 1);
      break;
    case "week":
      date.setDate(date.getDate() - 7);
      break;
    case "month":
      date.setMonth(date.getMonth() - 1);
      break;
    case "year":
      date.setFullYear(date.getFullYear() - 1);
      break;
    default:
      return "";
  }

  return date.toISOString().split("T")[0];
};

export const searchRepositories = async ({
  query,
  page,
  perPage,
  language,
  dateFilter,
  dateType = "pushed",
  customStartDate,
  customEndDate,
  sortBy = "stars",
}: SearchParams): Promise<GitHubSearchResponse> => {
  if (!query.trim()) {
    return {
      total_count: 0,
      incomplete_results: false,
      items: [],
    };
  }

  // Add language filter to the query if specified
  let searchQuery = query;
  if (language) {
    searchQuery = `${searchQuery} language:${language}`;
  }

  // Add date filter to the query if specified
  if (dateFilter === "custom" && customStartDate && customEndDate) {
    // Handle custom date range - use selected date type (created or pushed)
    searchQuery = `${searchQuery} ${dateType}:${customStartDate}..${customEndDate}`;
  } else if (dateFilter && dateFilter !== "custom") {
    // Handle preset date filters - use selected date type (created or pushed)
    const dateString = getDateFromFilter(dateFilter);
    if (dateString) {
      searchQuery = `${searchQuery} ${dateType}:>${dateString}`;
    }
  }

  const params = new URLSearchParams({
    q: searchQuery,
    page: page.toString(),
    per_page: perPage.toString(),
    sort: sortBy,
    order: "desc",
  });

  const response = await fetch(
    `${GITHUB_API_BASE_URL}/search/repositories?${params}`
  );

  if (!response.ok) {
    throw new Error(
      `GitHub API error: ${response.status} ${response.statusText}`
    );
  }

  const data: GitHubSearchResponse = await response.json();
  return data;
};
