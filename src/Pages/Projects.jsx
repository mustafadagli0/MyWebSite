import { useCallback, useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const loadRepos = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        'https://api.github.com/users/mustafadagli0/repos?sort=updated&per_page=100',
        { signal },
      );
      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error('GitHub API istek sınırına ulaşıldı. Biraz sonra tekrar deneyin.');
        }
        throw new Error('GitHub API yanıtı başarısız. Lütfen tekrar deneyin.');
      }
      const data = await response.json();
      setRepos(Array.isArray(data) ? data.filter((repo) => !repo.private) : []);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadRepos(controller.signal);
    return () => controller.abort();
  }, [loadRepos, retryCount]);

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <div className="section-header">
            <h2>My Projects</h2>
            <p>GitHub üzerinden projelerim yükleniyor...</p>
          </div>
          <div className="state-container">
            <div className="state-icon">⏳</div>
            <h3>Yükleniyor</h3>
            <p>Projeleriniz GitHub'dan getiriliyor, lütfen bekleyin.</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <div className="container">
          <div className="section-header">
            <h2>My Projects</h2>
            <p>Projeler yüklenirken bir hata oluştu.</p>
          </div>
          <div className="state-container">
            <div className="state-icon">⚠️</div>
            <h3>Hata Oluştu</h3>
            <p>{error}</p>
            <button
              className="btn btn-primary"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Yeniden Dene
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="section-header">
            <h2>My Projects</h2>
            <p>Henüz proje bulunamadı.</p>
          </div>
          <div className="state-container">
            <div className="state-icon">📭</div>
            <h3>Proje Bulunamadı</h3>
            <p>Bu kullanıcı adıyla ilgili herhangi bir depo gösterilemiyor.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h2>My Projects</h2>
          <p>
            GitHub profilimdeki açık kaynak ve kişisel projelerimi burada bulabilirsiniz.
          </p>
        </div>
        <div className="projects-grid">
          {repos.map((repo) => (
            <ProjectCard key={repo.id} repo={repo} />
          ))}
        </div>
      </div>
    </div>
  );
}
