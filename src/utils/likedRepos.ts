import type { GitHubRepository } from "../types/github";

// Local storage key for liked repositories
const LIKED_REPOS_KEY = "github-search-liked-repos";

// Get liked repositories from local storage
export const getLikedRepos = (): GitHubRepository[] => {
  try {
    const stored = localStorage.getItem(LIKED_REPOS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Error loading liked repos:", error);
  }
  return [];
};

// Save liked repositories to local storage
export const saveLikedRepos = (repos: GitHubRepository[]): void => {
  try {
    localStorage.setItem(LIKED_REPOS_KEY, JSON.stringify(repos));
  } catch (error) {
    console.error("Error saving liked repos:", error);
  }
};

// Remove all liked repositories from local storage
export const removeAllLikedRepos = (): void => {
  try {
    localStorage.removeItem(LIKED_REPOS_KEY);
  } catch (error) {
    console.error("Error removing liked repos:", error);
  }
};

// Check if a repository is liked
export const isRepoLiked = (
  repoId: number,
  likedRepos: GitHubRepository[]
): boolean => {
  return likedRepos.some((repo) => repo.id === repoId);
};

// Toggle the like status of a repository
export const toggleLikeRepo = (
  repository: GitHubRepository,
  likedRepos: GitHubRepository[]
): GitHubRepository[] => {
  const isLiked = isRepoLiked(repository.id, likedRepos);

  if (isLiked) {
    // Remove from liked
    return likedRepos.filter((repo) => repo.id !== repository.id);
  } else {
    // Add to liked
    return [...likedRepos, repository];
  }
};
