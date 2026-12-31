import { site } from '../data'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">01</p>
          <h2 className="section-title">About</h2>
          <p className="max-w-3xl text-lg text-[var(--muted)]">{site.about}</p>
        </Reveal>
      </div>
    </section>
  )
}
