import { skillGroups } from '../data'
import { Reveal } from './Reveal'

export function Skills() {
  return (
    <section id="skills" className="section bg-[color-mix(in_srgb,var(--bg-soft)_70%,transparent)]">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">04</p>
          <h2 className="section-title">Skills</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <Reveal key={group.title}>
              <article className="card h-full p-6">
                <h3 className="mt-0 mb-4 font-[family-name:var(--font-display)] text-2xl font-semibold">
                  {group.title}
                </h3>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag">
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
