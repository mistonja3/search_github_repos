// Interface for GitHub API

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  owner: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
  created_at: string;
  updated_at: string;
}

export interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
}

export interface SearchParams {
  query: string;
  page: number;
  perPage: number;
  language?: string;
  dateFilter?: string;
  dateType?: "created" | "pushed";
  customStartDate?: string;
  customEndDate?: string;
  sortBy?: string;
}
