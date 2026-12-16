import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page">
      <div className="container">
        <div className="state-container">
          <div className="state-icon">404</div>
          <h3>Sayfa Bulunamadı</h3>
          <p>Aradığınız sayfa mevcut değil veya adres hatalı olabilir.</p>
          <div className="hero-actions" style={{ marginTop: 'var(--space-6)' }}>
            <Link to="/" className="btn btn-primary">
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}