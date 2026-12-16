import { Link as RouterLink } from 'react-router-dom';

const LANGUAGE_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#007396',
  C: '#555555',
  'C++': '#00599C',
  CSharp: '#68217A',
  PHP: '#777BB3',
  Ruby: '#701516',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Swift: '#FFAC45',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  Solidity: '#363636',
};

export default function ProjectCard({ repo }) {
  const languageColor = LANGUAGE_COLORS[repo.language || ''] || '#94a3b8';

  return (
    <article className="project-card" onClick={() => window.open(repo.html_url, '_blank')}>
      <div className="project-info">
        <RouterLink to={repo.html_url} target="_blank" rel="noopener noreferrer" className="project-title-link">
          <h3>{repo.name}</h3>
        </RouterLink>
        <p>{repo.description || 'No description available.'}</p>
        <div className="project-meta">
          <div className="project-language">
            <span className="language-dot" style={{ backgroundColor: languageColor }}></span>
            {repo.language || 'N/A'}
          </div>
          <div className="project-stats" aria-label="Stars">
            ⭐ {repo.stargazers_count}
          </div>
        </div>
      </div>
      <div className="project-actions">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          View on GitHub
        </a>
      </div>
    </article>
  );
}