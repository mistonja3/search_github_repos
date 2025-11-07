import { useState } from "react";
import type { LikedReposModalProps } from '../types/componentTypes';
import { RepositoryCard } from "./RepositoryCard";
import { ConfirmationModal } from "./ConfirmationModal";

// Simple Modal just to show liked repositories
// Users can unlike repositories or remove all liked repositories
// Modal stores cards in localStorage
export const LikedReposModal = ({
  likedRepos,
  isOpen,
  onClose,
  onUnlike,
  onRemoveAll,
}: LikedReposModalProps) => {
  const [showConfirmation, setShowConfirmation] = useState(false);

  if (!isOpen) return null;

  const handleRemoveAllClick = () => {
    setShowConfirmation(true);
  };

  const handleConfirmRemoveAll = () => {
    onRemoveAll();
    setShowConfirmation(false);
  };

  const handleCancelRemoveAll = () => {
    setShowConfirmation(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            Liked Repositories ({likedRepos.length})
          </h2>
          <div className="modal-actions">
            {likedRepos.length > 0 && (
              <button
                className="remove-all-button"
                onClick={handleRemoveAllClick}
              >
                Remove All
              </button>
            )}
            <button className="modal-close" onClick={onClose}>
              ×
            </button>
          </div>
        </div>

        <div className="modal-body">
          {likedRepos.length === 0 ? (
            <div className="empty-state">
              <p>
                No liked repositories yet. Click the heart icon on any
                repository to add it here!
              </p>
            </div>
          ) : (
            <div className="liked-repos-grid">
              {likedRepos.map((repo) => (
                <div key={repo.id} className="liked-repo-item">
                  <RepositoryCard
                    repository={repo}
                    isLiked={true}
                    onToggleLike={onUnlike}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmationModal
        isOpen={showConfirmation}
        title="Remove All Liked Repositories?"
        message={`Are you sure you want to remove all ${likedRepos.length} liked repositories? This action cannot be undone.`}
        onConfirm={handleConfirmRemoveAll}
        onCancel={handleCancelRemoveAll}
      />
    </div>
  );
};
