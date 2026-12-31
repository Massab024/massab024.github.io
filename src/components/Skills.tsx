import { skillGroups } from '../data/skills'
import { Reveal } from './Reveal'
import { TechIcon } from './TechIcon'

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">05 / Skills</p>
          <h2 className="section-title">Skills</h2>
        </Reveal>
        <div className="skill-list">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title}>
              <article className="skill-row">
                <span className="mono skill-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{group.title}</h3>
                <ul className="tag-row">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag skill-badge">
                      <TechIcon name={skill} />
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
