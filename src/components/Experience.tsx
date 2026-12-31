import { experience } from '../data'
import { Reveal } from './Reveal'

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">03 / Experience</p>
          <h2 className="section-title">Experience</h2>
        </Reveal>
        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.role}>
              <Reveal>
                <article className="timeline-item">
                  <p className="timeline-date">{item.dates}</p>
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                    <ul className="tag-row">
                      {item.skills.map((skill) => (
                        <li key={skill} className="tag">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
