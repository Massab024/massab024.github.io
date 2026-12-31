import { project } from '../data'
import { Reveal } from './Reveal'

export function Project() {
  return (
    <section id="work" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">03</p>
          <h2 className="section-title">Featured project</h2>
        </Reveal>
        <Reveal>
          <article className="card overflow-hidden">
            <div className="border-b border-[var(--line)] bg-[var(--accent-soft)] px-6 py-5 md:px-8">
              <p className="m-0 text-sm font-semibold tracking-wide text-[var(--accent)]">Art Beat Studios</p>
              <h3 className="mt-2 mb-0 font-[family-name:var(--font-display)] text-3xl font-semibold">
                {project.title}
              </h3>
            </div>
            <div className="px-6 py-6 md:px-8 md:py-8">
              <p className="m-0 max-w-3xl text-lg text-[var(--muted)]">{project.summary}</p>
              <ul className="mt-6 mb-0 flex list-none flex-wrap gap-2 p-0">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
