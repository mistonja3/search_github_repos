import type { RepositoryListProps } from '../types/componentTypes';
import { RepositoryCard } from "./RepositoryCard";

// Repository list component for displaying a list of GitHub repositories
export const RepositoryList = ({
  repositories,
  totalCount,
  likedRepoIds,
  onToggleLike,
}: RepositoryListProps) => {
  if (repositories.length === 0) {
    return (
      <div className="empty-state">
        <p>No repositories found. Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className="repository-list">
      <div className="results-header">
        <p className="results-count">
          Found {totalCount.toLocaleString()} repositories
        </p>
      </div>
      <div className="repository-grid">
        {repositories.map((repo) => (
          <RepositoryCard
            key={repo.id}
            repository={repo}
            isLiked={likedRepoIds.includes(repo.id)}
            onToggleLike={onToggleLike}
          />
        ))}
      </div>
    </div>
  );
};
