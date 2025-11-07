import type { GitHubRepository } from './github';

// SearchBar component props
export interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSearch: (query: string) => void;
  isLoading: boolean;
}

// QuickFilters component props
export interface QuickFiltersProps {
  onQuickSearch: (query: string, sortBy?: string) => void;
  isLoading: boolean;
}

export interface QuickFilter {
  label: string;
  icon: string;
  query: string;
  sortBy?: string;
}

// LanguageFilter component props
export interface LanguageFilterProps {
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
}

// DateFilter component props
export interface DateFilterProps {
  selectedDate: string;
  dateType: string;
  customStartDate: string;
  customEndDate: string;
  onDateChange: (dateFilter: string) => void;
  onDateTypeChange: (dateType: 'created' | 'pushed') => void;
  onCustomDateChange: (startDate: string, endDate: string) => void;
}

// RepositoryCard component props
export interface RepositoryCardProps {
  repository: GitHubRepository;
  isLiked?: boolean;
  onToggleLike?: (repoId: number) => void;
}

// RepositoryList component props
export interface RepositoryListProps {
  repositories: GitHubRepository[];
  totalCount: number;
  likedRepoIds: number[];
  onToggleLike: (repoId: number) => void;
}

// Pagination component props
export interface PaginationProps {
  currentPage: number;
  totalCount: number;
  perPage: number;
  onPageChange: (page: number) => void;
}

// LikedReposModal component props
export interface LikedReposModalProps {
  likedRepos: GitHubRepository[];
  isOpen: boolean;
  onClose: () => void;
  onUnlike: (repoId: number) => void;
  onRemoveAll: () => void;
}

// ConfirmationModal component props
export interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}
