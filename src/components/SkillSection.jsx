const skillGroups = [
  { title: 'Programlama', skills: ['Python', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Web', skills: ['React', 'Firebase Authentication', 'Cloud Firestore'] },
  { title: 'Veri ve Makine Öğrenmesi', skills: ['Pandas', 'NumPy', 'Matplotlib', 'scikit-learn'] },
  { title: 'Yapay Zekâ ve Araçlar', skills: ['Gemini API', 'Google Gen AI SDK', 'PyPDF', 'Git', 'GitHub'] },
];

export default function SkillSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Teknik Beceriler</h2>
          <p>Projelerimde kullandığım teknolojiler ve araçlar.</p>
        </div>
        <div className="skill-groups-grid">
          {skillGroups.map((group) => (
            <article className="about-card skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="skill-tags">
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
