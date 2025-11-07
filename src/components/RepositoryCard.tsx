import type { RepositoryCardProps } from '../types/componentTypes';
import { parseEmojis } from "../utils/emojiParser";

// repository card component for displaying individual GitHub repositories in the list
export const RepositoryCard = ({
  repository,
  isLiked = false,
  onToggleLike,
}: RepositoryCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleLikeClick = () => {
    if (onToggleLike) {
      onToggleLike(repository.id);
    }
  };

  const parsedDescription = parseEmojis(repository.description);

  return (
    <div className="repository-card">
      {onToggleLike && (
        <button
          className={`like-button ${isLiked ? "liked" : ""}`}
          onClick={handleLikeClick}
          title={isLiked ? "Unlike" : "Like"}
        >
          {isLiked ? "❤️" : "🤍"}
        </button>
      )}

      <div className="repository-header">
        <img
          src={repository.owner.avatar_url}
          alt={`${repository.owner.login} avatar`}
          className="owner-avatar"
        />
        <div className="repository-info">
          <h3 className="repository-name">
            <a
              href={repository.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {repository.full_name}
            </a>
          </h3>
          <p className="repository-description">
            {parsedDescription || "No description available"}
          </p>
        </div>
      </div>

      <div className="repository-stats">
        <div className="stat">
          <span className="stat-icon">⭐</span>
          <span className="stat-value">
            {repository.stargazers_count.toLocaleString()}
          </span>
        </div>
        <div className="stat">
          <span className="stat-icon">🍴</span>
          <span className="stat-value">
            {repository.forks_count.toLocaleString()}
          </span>
        </div>
        {repository.language && (
          <div className="stat">
            <span className="stat-label">Language:</span>
            <span className="stat-value">{repository.language}</span>
          </div>
        )}
        <div className="stat">
          <span className="stat-label">Created (UTC):</span>
          <span className="stat-value">
            {formatDate(repository.created_at)}
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Updated (UTC):</span>
          <span className="stat-value">
            {formatDate(repository.updated_at)}
          </span>
        </div>
      </div>
    </div>
  );
};
