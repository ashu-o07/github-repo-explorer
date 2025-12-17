import { useState } from "react";
import { fetchRepos } from "../api/github";
import SearchBar from "../components/SearchBar.jsx";
import RepoList from "../components/RepoList";
import Pagination from "../components/Pagination";

export default function Home() {
  const [username, setUsername] = useState("");
  const [repos, setRepos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasNext, setHasNext] = useState(false);


  const search = async (name, pageNo = 1) => {
    if (!name) return;

    try {
      setLoading(true);
      setError("");
      const currentPageData = await fetchRepos(name, pageNo);
      const nextPageData = await fetchRepos(name, pageNo + 1);      
      setRepos(currentPageData);
      setUsername(name);
      setPage(pageNo);
      setHasNext(nextPageData.length > 0);
    } catch (err) {
      setError(err.message);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">GitHub Repo Explorer</h1>

      <SearchBar onSearch={search} />

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <RepoList repos={repos} />

      {repos.length > 0 && (
        <Pagination
          page={page}
          hasNext={hasNext}
          onNext={() => search(username, page + 1)}
          onPrev={() => page > 1 && search(username, page - 1)}
        />
      )}
    </div>
  );
}
