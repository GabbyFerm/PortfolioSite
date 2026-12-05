import Section from '../layout/Section';
import Squiggle from '../ui/Squiggle';
import { skillGroups } from '../../data/skillsData';

export default function Skills() {
  return (
    <Section id="skills" bgColor={3}>
      <div className="section-header">
        <h2>Skills</h2>
        <Squiggle />
      </div>

      <ul className="skills-list">
        {skillGroups.map(({ label, icon: Icon, lines }) => (
          // "icon: Icon" renames the field — React components must start with a capital letter
          <li key={label} className="skill-item">
            <Icon className="skill-icon" aria-hidden="true" />
            <div className="skill-content">
              <strong className="skill-label">{label}</strong>
              {lines.map((line) => (
                <span key={line} className="skill-text">
                  {line}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
