import { BsGithub, BsLinkedin, BsEnvelope } from 'react-icons/bs';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="social-links" aria-label="Social media links">
          <a
            href="https://github.com/mustafadagli0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <BsGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/mustafa-da%C4%9Fl%C4%B1-3a550b2a6/?trk=opento_sprofile_details"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <BsLinkedin size={20} />
          </a>
          <a
            href="mailto:mustafa.dagli011@gmail.com"
            aria-label="Email"
          >
            <BsEnvelope size={20} />
          </a>
        </div>
        <p className="footer-text">© {new Date().getFullYear()} Mustafa Dağlı. All rights reserved.</p>
      </div>
    </footer>
  );
}