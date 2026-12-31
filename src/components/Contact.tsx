import { site } from '../data'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section id="contact" className="section bg-[color-mix(in_srgb,var(--bg-soft)_70%,transparent)]">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">07</p>
          <h2 className="section-title">Contact</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <a className="card block p-5 text-[var(--ink)] no-underline" href={`mailto:${site.email}`}>
              <p className="m-0 text-sm font-semibold text-[var(--accent)]">Email</p>
              <p className="mt-2 mb-0 break-all font-semibold">{site.email}</p>
            </a>
            <a
              className="card block p-5 text-[var(--ink)] no-underline"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="m-0 text-sm font-semibold text-[var(--accent)]">LinkedIn</p>
              <p className="mt-2 mb-0 font-semibold">massab-ahmad-khan</p>
            </a>
            <div className="card p-5">
              <p className="m-0 text-sm font-semibold text-[var(--accent)]">Location</p>
              <p className="mt-2 mb-0 font-semibold">{site.location}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
