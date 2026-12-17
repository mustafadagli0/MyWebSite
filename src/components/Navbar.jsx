import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BsList, BsX } from 'react-icons/bs';
import { SiGithub } from 'react-icons/si';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img
            src={`${import.meta.env.BASE_URL}avataaars.svg`}
            alt="Mustafa Dağlı"
            className="avatar"
          />
          Mustafa Dağlı
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Mobile menu toggle"
          aria-expanded={isOpen}
        >
          {isOpen ? <BsX /> : <BsList />}
        </button>

        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Ana Sayfa
          </Link>
          <Link
            to="/Projects"
            className={`nav-link ${location.pathname === '/Projects' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Projeler
          </Link>
          <a
            href="https://github.com/mustafadagli0"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link nav-link-github"
          >
            <SiGithub size={18} />
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
