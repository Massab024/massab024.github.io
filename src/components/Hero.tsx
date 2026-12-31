import { useEffect, useRef } from 'react'
import { site } from '../data'

const highlights = ['Laravel', 'React', 'Shopify']

export function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = portraitRef.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, 480) * 0.06
        node.style.transform = `translate3d(0, ${offset}px, 0)`
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-enter">
          <p className="hero-meta mono">
            <span>01</span>
            <span>{site.location}</span>
            <span>31.5204° N, 74.3587° E</span>
          </p>
          <h1 className="hero-name">
            Massab
            <br />
            Ahmad <em>Khan</em>
          </h1>
          <p className="hero-role">{site.role}</p>
          <ul className="hero-stack" aria-label="Laravel, React, Shopify">
            <li>Laravel</li>
            <li>React</li>
            <li>Shopify</li>
          </ul>
          <p className="hero-copy">{highlightHeadline(site.headline)}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={`mailto:${site.email}`}>
              Contact me
            </a>
            <a className="btn btn-secondary" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-side hero-enter-delay">
          <p className="hero-coord mono">SwishTag / Shopify Plus Agency</p>
          <div className="hero-portrait" ref={portraitRef}>
            <figure className="portrait-frame m-0">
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
      </div>
    </section>
  )
}

function highlightHeadline(text: string) {
  const pattern = new RegExp(`(${highlights.join('|')})`, 'g')
  return text.split(pattern).map((part, index) =>
    highlights.includes(part) ? <mark key={`${part}-${index}`}>{part}</mark> : part,
  )
}
