import { experience } from '../data'
import { Reveal } from './Reveal'

export function Experience() {
  return (
    <section id="experience" className="section bg-[color-mix(in_srgb,var(--bg-soft)_70%,transparent)]">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">02</p>
          <h2 className="section-title">Experience</h2>
        </Reveal>
        <Reveal>
          <ol className="timeline m-0 list-none p-0">
            {experience.map((item) => (
              <li key={item.role} className="timeline-item">
                <article className="card p-5 md:p-6">
                  <p className="m-0 text-sm font-semibold tracking-wide text-[var(--accent)]">{item.dates}</p>
                  <h3 className="mt-2 mb-1 font-[family-name:var(--font-display)] text-2xl font-semibold">
                    {item.role}
                  </h3>
                  <p className="m-0 text-[var(--muted)]">{item.company}</p>
                  <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0">
                    {item.skills.map((skill) => (
                      <li key={skill} className="tag">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
