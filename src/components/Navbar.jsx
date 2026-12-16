import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BsMenu, BsX } from 'react-icons/bs';
import { SiGithub, SiLinkedin, SiGmail } from 'react-icons/si';

export default function Navbar({ activePath }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img
            src="/avataaars.svg"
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
          {isOpen ? <BsX /> : <BsMenu />}
        </button>

        <div
          className={`nav-links ${isOpen ? 'open' : ''}`}
          role="navigation"
          aria-hidden={!isOpen}
        >
          <Link
            to="/"
            className={`nav-link ${activePath === '/' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            to="/Projects"
            className={`nav-link ${activePath === '/Projects' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Projects
          </Link>
          <a
            href="https://github.com/mustafadagli0"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <SiGithub size={18} />
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}