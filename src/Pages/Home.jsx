import SkillSection from '../components/SkillSection';
import ContactSection from '../components/ContactSection';

const projectsPath = `${import.meta.env.BASE_URL}Projects`;

const featuredProjects = [
  {
    name: 'Synapse',
    stack: 'Python · Pandas · NumPy · Matplotlib · scikit-learn · Gemini API',
    description:
      'CSV veri inceleme ve görselleştirme, temel makine öğrenmesi alıştırmaları, Gemini destekli sohbet ve PDF analizi özelliklerini bir araya getiren kişisel öğrenme uygulaması.',
  },
  {
    name: 'Evently',
    stack: 'JavaScript · React · Firebase · Cloud Firestore',
    description:
      'Kullanıcıların etkinlik oluşturup keşfedebildiği; kayıt, arama, beğenme ve katılım özelliklerine sahip web uygulaması.',
  },
  {
    name: 'Analyze Emotions',
    stack: 'Python · Pandas',
    description:
      'Girilen cümleyi olumlu ve olumsuz kelime listeleriyle karşılaştırarak olumlu, olumsuz veya nötr olarak sınıflandıran metin tabanlı duygu analizi aracı.',
  },
];

const experience = [
  {
    organization: 'Gaziantep Valiliği',
    role: 'Bilgi Teknolojileri Stajyeri',
    dates: '6 Temmuz 2026 – 3 Ağustos 2026',
    description: 'Kamu kurumunun Bilgi Teknolojileri biriminde staj deneyimi edindi.',
  },
  {
    organization: 'TNC Group',
    role: 'Bilgi Teknolojileri Stajyeri',
    dates: '15 Eylül 2025 – 20 Ekim 2025',
    description: 'Staj dönemi boyunca Python kullanarak proje geliştirdi.',
  },
];

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-content container">
          <div className="hero-badge">
            <span aria-hidden="true">▲</span> Yazılım Geliştirme Stajyeri
          </div>
          <h1>
            Merhaba, ben <span className="gradient">Mustafa Dağlı</span>
          </h1>
          <p>
            Gaziantep İslam Bilim ve Teknoloji Üniversitesi Bilgisayar Mühendisliği
            4. sınıf öğrencisiyim. React ve JavaScript ile web, Python ile veri
            analizi ve yapay zekâ projeleri geliştiriyorum; yeni bir staj fırsatı
            arıyorum.
          </p>
          <div className="hero-actions">
            <a href={projectsPath} className="btn btn-primary">Projelerimi Görüntüle</a>
            <a href="mailto:mustafa.dagli011@gmail.com" className="btn btn-outline">İletişime Geç</a>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Hakkımda</h2>
            <p>Web geliştirme, veri analizi ve yapay zekâ alanlarında öğrenmeye ve üretmeye devam ediyorum.</p>
          </div>
          <div className="about-grid">
            <article className="about-card">
              <h3>Profil</h3>
              <p>
                Gaziantep İslam Bilim ve Teknoloji Üniversitesi Bilgisayar
                Mühendisliği 4. sınıf öğrencisiyim. Genel not ortalamam 3,14 / 4,00.
                JavaScript ve React ile web uygulamaları, Python ile veri ve yapay
                zekâ projeleri geliştiriyorum.
              </p>
              <p>
                İki Bilgi Teknolojileri stajı tamamladım. TNC Group stajımda Python
                projesi geliştirdim; kişisel projelerimde veri analizi, makine
                öğrenmesi ve Gemini API ile çalışıyorum. Uygulamalı ekip deneyimi
                kazanabileceğim bir yazılım geliştirme stajı arıyorum.
              </p>
            </article>
            <article className="about-card">
              <h3>Eğitim ve Sertifikalar</h3>
            <p><strong>Bilgisayar Mühendisliği</strong><br />Gaziantep İslam Bilim ve Teknoloji Üniversitesi · 4. sınıf · GNO: 3,14 / 4,00</p>
              <p><strong>Turkcell Geleceği Yazanlar</strong><br />HTML, CSS, JavaScript, React ve Python sertifikaları</p>
              <p><strong>İngilizce:</strong> A2–B1 (öz değerlendirme)</p>
            </article>
          </div>
        </div>
      </section>

      <SkillSection />

      <section id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Öne Çıkan Projeler</h2>
            <p>CV’mde yer verdiğim kişisel projeler.</p>
          </div>
          <div className="featured-projects-grid">
            {featuredProjects.map((project) => (
              <article className="about-card featured-project" key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <span className="featured-project-stack">{project.stack}</span>
              </article>
            ))}
          </div>
          <div className="featured-projects-link">
            <a href={projectsPath} className="btn btn-outline">GitHub depolarının tamamını gör</a>
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Staj Deneyimi</h2>
            <p>Bilgi teknolojileri alanındaki stajlarım.</p>
          </div>
          <div className="experience-grid">
            {experience.map((item) => (
              <article className="about-card" key={item.organization}>
                <div className="experience-heading">
                  <h3>{item.organization}</h3>
                  <span>{item.dates}</span>
                </div>
                <p><strong>{item.role}</strong></p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <article className="about-card international-card">
            <h3>Uluslararası Deneyim</h3>
            <p><strong>Erasmus+ Öğrenim Hareketliliği</strong> · University of Zielona Góra, Polonya</p>
            <p>Şubat 2025 – Temmuz 2025 · Uluslararası akademik ortamda öğrenim gördüm ve İngilizce pratiğimi geliştirdim.</p>
          </article>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
