import { SiHtml5, SiCss3, SiJavascript, SiReact, SiPython, SiGithub } from 'react-icons/si';
import { FaNode } from 'react-icons/fa';

export default function SkillSection() {
  const skills = [
    { name: 'HTML5', Icon: SiHtml5 },
    { name: 'CSS3', Icon: SiCss3 },
    { name: 'JavaScript', Icon: SiJavascript },
    { name: 'React', Icon: SiReact },
    { name: 'Python', Icon: SiPython },
    { name: 'Node.js', Icon: FaNode },
    { name: 'Git', Icon: SiGithub },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Skills</h2>
          <p>Technologies I work with.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <div key={i} className="skill-item" title={skill.name}>
                <span className="icon">
                  {Icon ? <Icon /> : null}
                </span>
                <span>{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}