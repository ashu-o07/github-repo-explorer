const BASE_URL = import.meta.env.VITE_GITHUB_API;

export async function fetchRepos(username, page = 1) {
  const res = await fetch(
    `${BASE_URL}/users/${username}/repos?per_page=10&page=${page}`
  );

  if (!res.ok) {
    throw new Error("User not found");
  }

  return res.json();
}
