import { certification, education } from '../data'
import { Reveal } from './Reveal'

export function Education() {
  return (
    <section id="education" className="section">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="section-kicker">05</p>
          <h2 className="section-title">Education</h2>
          <div className="grid gap-4">
            {education.map((item) => (
              <article key={item.school} className="card p-5">
                <p className="m-0 text-sm font-semibold text-[var(--accent)]">{item.dates}</p>
                <h3 className="mt-2 mb-1 text-xl font-semibold">{item.credential}</h3>
                <p className="m-0 text-[var(--muted)]">{item.school}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="section-kicker">06</p>
          <h2 className="section-title">Certification</h2>
          <article className="card p-6">
            <p className="m-0 text-sm font-semibold text-[var(--accent)]">Issued {certification.issued}</p>
            <h3 className="mt-2 mb-1 font-[family-name:var(--font-display)] text-2xl font-semibold">
              {certification.name}
            </h3>
            <p className="m-0 text-[var(--muted)]">{certification.issuer}</p>
            <a
              className="btn btn-secondary mt-6"
              href={certification.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View credential
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
