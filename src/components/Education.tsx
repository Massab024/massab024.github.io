import { certification, education } from '../data'
import { Reveal } from './Reveal'

export function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap edu-layout">
        <Reveal>
          <p className="section-kicker">06 / Education</p>
          <h2 className="section-title">Education</h2>
          <div className="edu-list">
            {education.map((item) => (
              <article key={item.school} className="edu-row">
                <p className="mono">{item.dates}</p>
                <h3>{item.credential}</h3>
                <p>{item.school}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="section-kicker">07 / Certification</p>
          <h2 className="section-title">Certification</h2>
          <article className="credential">
            <p className="mono">Issued {certification.issued}</p>
            <h3>{certification.name}</h3>
            <p>{certification.issuer}</p>
            <a className="btn btn-secondary" href={certification.url} target="_blank" rel="noopener noreferrer">
              View credential
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
