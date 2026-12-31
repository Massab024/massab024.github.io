import { skillGroups } from '../data/skills'
import { Reveal } from './Reveal'
import { TechIcon } from './TechIcon'

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">05</p>
          <h2 className="section-title">Skills</h2>
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <Reveal key={group.title} className="h-full">
              <article className="card skill-card h-full p-6">
                <h3 className="mt-0 mb-4 font-[family-name:var(--font-display)] text-2xl font-normal">
                  {group.title}
                </h3>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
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
