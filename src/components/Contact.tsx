import { site } from '../data'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap contact-layout">
        <Reveal>
          <p className="section-kicker">09 / Contact</p>
          <h2 className="contact-title">Have an interesting project? Let's make it happen.</h2>
          <a className="contact-mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <div className="hero-actions">
            <a className="btn btn-primary" href={`mailto:${site.email}`}>
              Contact me
            </a>
          </div>
        </Reveal>
        <Reveal>
          <div className="contact-meta">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="mono">LinkedIn</span>
              massab-ahmad-khan
            </a>
            <p>
              <span className="mono">Location</span>
              {site.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
