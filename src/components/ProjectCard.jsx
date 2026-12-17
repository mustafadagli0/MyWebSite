import { SiGithub } from 'react-icons/si';
import { FaCodeBranch, FaCalendar } from 'react-icons/fa';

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

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getTopics(repo) {
  return repo.topics?.slice(0, 4) || [];
}

export default function ProjectCard({ repo }) {
  const languageColor = LANGUAGE_COLORS[repo.language || ''] || '#94a3b8';
  const topics = getTopics(repo);
  const hasLicense = !!repo.license;

  return (
    <article className="project-card">
      <div className="project-header">
        <div className="project-title-group">
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="project-title-link">
            <h3>{repo.name}</h3>
          </a>
          {repo.fork && (
            <span className="badge badge-fork" title="Forked repository">
              <FaCodeBranch size={12} /> Fork
            </span>
          )}
        </div>
        {repo.homepage && (
          <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="project-homepage" title="Canlı demoyu aç" aria-label={`${repo.name} canlı demosunu aç`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        )}
      </div>

      <p className="project-description">{repo.description || 'Açıklama eklenmemiş.'}</p>

      <div className="project-topics" aria-label="Topics">
        {topics.length > 0 && (
          <>
            {topics.map((topic) => (
              <span key={topic} className="topic-tag">{topic}</span>
            ))}
            {repo.topics?.length > 4 && (
              <span className="topic-tag more">+{repo.topics.length - 4}</span>
            )}
          </>
        )}
      </div>

      <div className="project-meta">
        <div className="project-language">
          <span className="language-dot" style={{ backgroundColor: languageColor }}></span>
          <span>{repo.language || 'N/A'}</span>
        </div>

        <div className="project-stats">
          <span className="stat" aria-label="Stars">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {repo.stargazers_count}
          </span>
          <span className="stat" aria-label="Forks">
            <FaCodeBranch size={14} />
            {repo.forks_count}
          </span>
          {hasLicense && (
            <span className="stat badge-license" aria-label="License">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              {repo.license?.spdx_id}
            </span>
          )}
        </div>
      </div>

      <div className="project-footer">
        <div className="project-updated">
          <FaCalendar size={14} />
          <span>Güncellendi: {formatDate(repo.updated_at)}</span>
        </div>
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          <SiGithub size={14} />
          GitHub'da Görüntüle
        </a>
      </div>
    </article>
  );
}
