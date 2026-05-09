import { GithubProfile, GithubCommit, GithubPR } from "../lib/types";

const GITHUB_API_BASE = "https://api.github.com";

/**
 * Returns common headers for GitHub API requests.
 * Uses VITE_GITHUB_TOKEN if available to increase rate limits.
 */
function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
  };
  const token = import.meta.env.VITE_GITHUB_TOKEN;
  if (token) {
    headers["Authorization"] = `token ${token}`;
  }
  return headers;
}

/**
 * Fetches the public profile of a GitHub user.
 */
export async function fetchGithubProfile(username: string): Promise<GithubProfile> {
  const res = await fetch(`${GITHUB_API_BASE}/users/${username}`, { headers: getHeaders() });
  if (!res.ok) {
    if (res.status === 404) throw new Error("User not found");
    throw new Error(`GitHub API error: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Fetches the 5 most recent commits by the user.
 * We use the search API to find commits across all public repos authored by the user.
 */
export async function fetchRecentCommits(username: string): Promise<GithubCommit[]> {
  // Note: search/commits requires a custom accept header, though v3 usually suffices now.
  const headers = getHeaders();
  headers["Accept"] = "application/vnd.github.cloak-preview+json"; // Specific for commit search preview

  const q = encodeURIComponent(`author:${username}`);
  const res = await fetch(
    `${GITHUB_API_BASE}/search/commits?q=${q}&sort=committer-date&order=desc&per_page=5`,
    { headers }
  );

  if (!res.ok) {
    throw new Error(`GitHub Commit Search API error: ${res.statusText}`);
  }

  const data = await res.json();
  return data.items || [];
}

/**
 * Fetches the 5 most recent pull requests by the user.
 */
export async function fetchRecentPRs(username: string): Promise<GithubPR[]> {
  const q = encodeURIComponent(`author:${username} type:pr`);
  const res = await fetch(
    `${GITHUB_API_BASE}/search/issues?q=${q}&sort=created&order=desc&per_page=5`,
    { headers: getHeaders() }
  );

  if (!res.ok) {
    throw new Error(`GitHub PR Search API error: ${res.statusText}`);
  }

  const data = await res.json();
  return data.items || [];
}
