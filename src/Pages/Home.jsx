import SkillSection from '../components/SkillSection';
import ContactSection from '../components/ContactSection';

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-content container">
          <div className="hero-badge">
            <span aria-hidden="true">▲</span> Frontend Developer
          </div>
          <h1>
            Merhaba, ben <span className="gradient">Mustafa Dağlı</span>
          </h1>
          <p>
            3. sınıf Bilgisayar Mühendisliği öğrencisi. React, HTML5, CSS3 ve JavaScript
            ekosisteminde etkili kullanıcı deneyimleri geliştiriyorum. Python ve Yapay
            Zeka alanlarında becerilerimi geliştirmeye devam ediyorum.
          </p>
          <div className="hero-actions">
            <a href="/Projects" className="btn btn-primary">
              Projelerimi Görüntüle
            </a>
            <a href="mailto:mustafa.dagli011@gmail.com" className="btn btn-outline">
              Bana Ulaşın
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <h2>About Me</h2>
            <p>
              Yazılım geliştirme tutkumu paylaştığım, sürekli öğrenmeyi seven bir
              geliştiriciyim.
            </p>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <h3>Hakkımda</h3>
              <p>
                3. sınıf Bilgisayar Mühendisliği öğrencisi olarak veri odaklı
                yaklaşımlarla etkili yazılım çözümleri geliştiriyorum. JavaScript
                ekosisteminde (React, HTML5, CSS3) 2'den fazla yıl deneyimime
                sahibim. Sezgisel kullanıcı deneyimleri ve ölçeklenebilir frontend
                mimarileri yaratma konusunda uzmanlaşmış bulunuyorum.
              </p>
              <p>
                Polonya'da yaptığım uluslararası exchange programı, teknik uyum
                kapasitemi ve kültürler arası çalışma yetimi önemli ölçüde
                geliştirdi. Şu an Python ve Yapay Zeka alanlarında uzmanlaşarak,
                full-stack geliştirme becerilerimi makine öğrenmesiyle birleştirerek
                karmaşık gerçek dünya problemlerini çeren akıllı uygulamalar
                geliştirmeyi hedefliyorum.
              </p>
            </div>
            <div className="about-card">
              <h3>İstatistikler</h3>
              <div className="about-stats">
                <div className="stat-item">
                  <div className="number">2+</div>
                  <div className="label">Yıl Deneyim</div>
                </div>
                <div className="stat-item">
                  <div className="number">1</div>
                  <div className="label">Uluslararası Program</div>
                </div>
                <div className="stat-item">
                  <div className="number">1</div>
                  <div className="label">Hedef: AI + Full-Stack</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SkillSection />
      <ContactSection />
    </div>
  );
}