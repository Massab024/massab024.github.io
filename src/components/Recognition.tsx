import { Reveal } from './Reveal'

export function Recognition() {
  return (
    <section id="recognition" className="section recognition">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">04 / Recognition</p>
        </Reveal>
        <div className="recognition-strip">
          <Reveal className="recognition-award">
            <figure className="recognition-figure">
              <picture>
                <source
                  type="image/avif"
                  srcSet="/portraits/award-520.avif 520w, /portraits/award-860.avif 860w"
                  sizes="(min-width: 900px) 280px, 72vw"
                />
                <source
                  type="image/webp"
                  srcSet="/portraits/award-520.webp 520w, /portraits/award-860.webp 860w"
                  sizes="(min-width: 900px) 280px, 72vw"
                />
                <img
                  src="/portraits/award-860.webp"
                  width={860}
                  height={1346}
                  alt="Massab Ahmad Khan at the SwishTag Annual Dinner, Lahore, January 2026"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>Recognised at the SwishTag Annual Dinner, Lahore, January 2026</figcaption>
            </figure>
          </Reveal>

          <Reveal className="recognition-team">
            <figure className="recognition-figure">
              <picture>
                <source
                  type="image/avif"
                  srcSet="/portraits/team-800.avif 800w, /portraits/team-1200.avif 1200w, /portraits/team-1600.avif 1600w"
                  sizes="(min-width: 900px) 62vw, 92vw"
                />
                <source
                  type="image/webp"
                  srcSet="/portraits/team-800.webp 800w, /portraits/team-1200.webp 1200w, /portraits/team-1600.webp 1600w"
                  sizes="(min-width: 900px) 62vw, 92vw"
                />
                <img
                  src="/portraits/team-1200.webp"
                  width={1600}
                  height={818}
                  alt="Massab Ahmad Khan with the SwishTag team"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>With the SwishTag team</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
