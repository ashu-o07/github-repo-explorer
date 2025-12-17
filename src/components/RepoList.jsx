export default function RepoList({ repos }) {
  return (
    <ul>
      {repos.map((repo) => (
        <li key={repo.id} className="border p-3 mb-2">
          <a
            href={repo.html_url}
            target="_blank"
            className="font-semibold"
          >
            {repo.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
