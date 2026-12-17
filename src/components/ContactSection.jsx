import { SiGmail } from 'react-icons/si';
import { BsLinkedin, BsGithub, BsTelephone } from 'react-icons/bs';

const contacts = [
  {
    id: 'phone',
    Icon: BsTelephone,
    label: 'Telefon',
    href: 'tel:+905525279631',
    text: '+90 552 527 9631',
  },
  {
    id: 'email',
    Icon: SiGmail,
    label: 'Mail',
    href: 'mailto:mustafa.dagli011@gmail.com',
    text: 'mustafa.dagli011@gmail.com',
  },
  {
    id: 'linkedin',
    Icon: BsLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mustafa-da%C4%9Fl%C4%B1-3a550b2a6/',
    text: 'linkedin.com/in/mustafa-dağlı',
  },
  {
    id: 'github',
    Icon: BsGithub,
    label: 'GitHub',
    href: 'https://github.com/mustafadagli0',
    text: 'github.com/mustafadagli0',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <h2>İletişim</h2>
          <p>Staj fırsatları ve yazılım projeleri hakkında iletişime geçebilirsiniz.</p>
        </div>
        <div className="contact-grid">
          {contacts.map((item) => (
            <div key={item.id} className="contact-item">
              <span aria-hidden="true">
                <item.Icon size={22} />
              </span>
              <div>
                <span className="label">{item.label}</span>
                <a href={item.href} target={item.id === 'linkedin' || item.id === 'github' ? '_blank' : undefined} rel={item.id === 'linkedin' || item.id === 'github' ? 'noopener noreferrer' : undefined}>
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
