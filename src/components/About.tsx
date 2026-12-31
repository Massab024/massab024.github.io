import { site } from '../data'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about-layout">
        <Reveal>
          <p className="section-kicker">01 / About</p>
          <h2 className="section-title">About</h2>
        </Reveal>
        <Reveal>
          <p className="about-copy">{site.about}</p>
        </Reveal>
      </div>
    </section>
  )
}
