import { site } from '../data'

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.25fr_0.75fr] md:py-24">
      <div className="hero-enter">
        <p className="section-kicker">{site.role}</p>
        <h1 className="hero-name">
          Massab
          <br />
          Ahmad Khan
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">{site.headline}</p>
        <p className="mt-4 flex items-center gap-2 font-medium">
          <PinIcon />
          {site.location}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={`mailto:${site.email}`}>
            Contact me
          </a>
          <a className="btn btn-secondary" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-enter-delay flex justify-start md:justify-end">
        <div className="hero-portrait">
          <figure className="photo-frame m-0">
            <picture>
              <source srcSet="/photo.webp" type="image/webp" />
              <img src="/photo.jpg" width={200} height={200} alt="Portrait of Massab Ahmad Khan" />
            </picture>
          </figure>
          <p className="portrait-caption">
            SwishTag
            <span>Shopify Plus Agency</span>
          </p>
        </div>
      </div>
    </section>
  )
}

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}
