import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { QuickFilters } from './components/QuickFilters';
import { LanguageFilter } from './components/LanguageFilter';
import { DateFilter } from './components/DateFilter';
import { RepositoryList } from './components/RepositoryList';
import { Pagination } from './components/Pagination';
import { LikedReposModal } from './components/LikedReposModal';
import { searchRepositories } from './services/githubApi';
import { getLikedRepos, saveLikedRepos, toggleLikeRepo } from './utils/likedRepos';
import type { GitHubRepository } from './types/github';
import './App.css';

function App() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState(''); // What user is currently typing
  const [currentQuery, setCurrentQuery] = useState(''); // What was last searched
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [dateType, setDateType] = useState<'created' | 'pushed'>('pushed');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [likedRepos, setLikedRepos] = useState<GitHubRepository[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const perPage = 10;

  // Load liked repos from localStorage on mount
  useEffect(() => {
    setLikedRepos(getLikedRepos());
  }, []);

  const handleSearch = async (
    query: string,
    page: number = 1,
    language?: string,
    dateFilter?: string,
    dateTypeParam?: 'created' | 'pushed',
    startDate?: string,
    endDate?: string,
    sortBy?: string
  ) => {
    setIsLoading(true);
    setError(null);
    setCurrentQuery(query);
    setCurrentPage(page);

    const languageToUse = language !== undefined ? language : selectedLanguage;
    const dateToUse = dateFilter !== undefined ? dateFilter : selectedDate;
    const dateTypeToUse = dateTypeParam !== undefined ? dateTypeParam : dateType;
    const startDateToUse = startDate !== undefined ? startDate : customStartDate;
    const endDateToUse = endDate !== undefined ? endDate : customEndDate;

    try {
      const data = await searchRepositories({
        query,
        page,
        perPage,
        language: languageToUse || undefined,
        dateFilter: dateToUse || undefined,
        dateType: dateTypeToUse,
        customStartDate: startDateToUse || undefined,
        customEndDate: endDateToUse || undefined,
        sortBy
      });
      setRepositories(data.items);
      setTotalCount(data.total_count);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setRepositories([]);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickSearch = (query: string, sortBy?: string) => {
    setSearchQuery(''); // Clear the search input
    handleSearch(query, 1, '', '', dateType, '', '', sortBy);
  };

  const handlePageChange = (page: number) => {
    if (currentQuery) {
      handleSearch(currentQuery, page, selectedLanguage, selectedDate, dateType, customStartDate, customEndDate);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
    // Only re-run search if there's text in the search input and results are displayed
    if (searchQuery.trim() && repositories.length > 0) {
      handleSearch(searchQuery.trim(), 1, language, selectedDate, dateType, customStartDate, customEndDate);
    }
  };

  const handleDateChange = (dateFilter: string) => {
    setSelectedDate(dateFilter);
    // Only re-run search if there's text in the search input and results are displayed
    if (searchQuery.trim() && repositories.length > 0) {
      handleSearch(searchQuery.trim(), 1, selectedLanguage, dateFilter, dateType, customStartDate, customEndDate);
    }
  };

  const handleDateTypeChange = (newDateType: 'created' | 'pushed') => {
    setDateType(newDateType);
    // Only re-run search if there's text in the search input and results are displayed
    if (searchQuery.trim() && repositories.length > 0) {
      handleSearch(searchQuery.trim(), 1, selectedLanguage, selectedDate, newDateType, customStartDate, customEndDate);
    }
  };

  const handleCustomDateChange = (startDate: string, endDate: string) => {
    setCustomStartDate(startDate);
    setCustomEndDate(endDate);
    // Only re-run search if both dates are set, there's text in the search input, and results are displayed
    if (startDate && endDate && searchQuery.trim() && repositories.length > 0) {
      handleSearch(searchQuery.trim(), 1, selectedLanguage, 'custom', dateType, startDate, endDate);
    }
  };

  const handleToggleLike = (repoId: number) => {
    // Find the repository in the current search results
    const repo = repositories.find(r => r.id === repoId);
    if (repo) {
      const updatedLikedRepos = toggleLikeRepo(repo, likedRepos);
      setLikedRepos(updatedLikedRepos);
      saveLikedRepos(updatedLikedRepos);
    }
  };

  const handleUnlikeFromModal = (repoId: number) => {
    const updatedLikedRepos = likedRepos.filter(repo => repo.id !== repoId);
    setLikedRepos(updatedLikedRepos);
    saveLikedRepos(updatedLikedRepos);
  };

  const handleRemoveAll = () => {
    setLikedRepos([]);
    saveLikedRepos([]);
  };

  const likedRepoIds = likedRepos.map(repo => repo.id);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">GitHub Repository Search</h1>
        <p className="app-subtitle">Search millions of repositories on GitHub</p>
      </header>

      <main className="app-main">
        <div className="search-controls">
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onSearch={(query) => handleSearch(query, 1, selectedLanguage, selectedDate, dateType, customStartDate, customEndDate)}
            isLoading={isLoading}
          />

          <QuickFilters onQuickSearch={handleQuickSearch} isLoading={isLoading} />

          <button
            className="filters-toggle-button"
            onClick={() => setShowFilters(!showFilters)}
          >
            <span className="toggle-icon">{showFilters ? 'Hide Filters ▲' : 'Show Filters ▼'}</span>
          </button>
        </div>

        {showFilters && (
          <div className="filters-grid">
            <LanguageFilter
              selectedLanguage={selectedLanguage}
              onLanguageChange={handleLanguageChange}
            />

            <DateFilter
              selectedDate={selectedDate}
              dateType={dateType}
              customStartDate={customStartDate}
              customEndDate={customEndDate}
              onDateChange={handleDateChange}
              onDateTypeChange={handleDateTypeChange}
              onCustomDateChange={handleCustomDateChange}
            />
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>Error: {error}</p>
          </div>
        )}

        {isLoading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Searching repositories...</p>
          </div>
        )}

        {!isLoading && !error && repositories.length > 0 && (
          <>
            <RepositoryList
              repositories={repositories}
              totalCount={totalCount}
              likedRepoIds={likedRepoIds}
              onToggleLike={handleToggleLike}
            />
            <Pagination
              currentPage={currentPage}
              totalCount={totalCount}
              perPage={perPage}
              onPageChange={handlePageChange}
            />
          </>
        )}

        {!isLoading && !error && repositories.length === 0 && currentQuery && (
          <div className="empty-state">
            <p>No repositories found for "{currentQuery}"</p>
          </div>
        )}

        {!isLoading && !error && !currentQuery && (
          <div className="welcome-state">
            <p>Enter a search term to find GitHub repositories</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Made By Mario</p>
      </footer>

      <button className="liked-repos-badge" onClick={() => setIsModalOpen(true)}>
        <span className="badge-icon">❤️</span>
        {likedRepos.length > 0 && (
          <span className="badge-count">{likedRepos.length}</span>
        )}
      </button>

      <LikedReposModal
        likedRepos={likedRepos}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onUnlike={handleUnlikeFromModal}
        onRemoveAll={handleRemoveAll}
      />
    </div>
  );
}

export default App;
