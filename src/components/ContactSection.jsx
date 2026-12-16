import { SiGmail } from 'react-icons/si';
import { BsLinkedin } from 'react-icons/bs';
import { BsGithub } from 'react-icons/bs';

export default function ContactSection() {
  const contacts = [
    {
      icon: <SiGmail size={22} />,
      label: 'Mail',
      href: 'mailto:mustafa.dagli011@gmail.com',
      text: 'mustafa.dagli011@gmail.com',
    },
    {
      icon: <BsLinkedin size={22} />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mustafa-da%C4%9Fl%C4%B1-3a550b2a6/?trk=opento_sprofile_details',
      text: 'linkedin.com/in/mustafa-dağlı',
    },
    {
      icon: <BsGithub size={22} />,
      label: 'GitHub',
      href: 'https://github.com/mustafadagli0',
      text: 'github.com/mustafadagli0',
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Contact</h2>
          <p>Let's build something amazing together.</p>
        </div>
        <div className="contact-grid">
          {contacts.map((item, i) => (
            <div key={i} className="contact-item">
              <span aria-hidden="true">{item.icon}</span>
              <div>
                <span className="label">{item.label}</span>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.text}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}