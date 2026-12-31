import { useEffect, useRef } from 'react'
import { site } from '../data'

const highlights = ['Laravel', 'React', 'Shopify']

export function Hero() {
  const portraitRef = useRef<HTMLPictureElement>(null)

  useEffect(() => {
    const node = portraitRef.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, 480) * 0.05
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
      <div className="wrap hero-stage">
        <p className="hero-meta mono hero-enter">
          <span>01</span>
          <span>{site.location}</span>
          <span>31.5204° N, 74.3587° E</span>
        </p>

        <div className="hero-portrait hero-enter-delay">
          <span className="portrait-mark portrait-mark-tl" aria-hidden="true" />
          <span className="portrait-mark portrait-mark-br" aria-hidden="true" />
          <picture ref={portraitRef}>
            <source
              type="image/avif"
              srcSet="/portraits/hero-480.avif 480w, /portraits/hero-720.avif 720w, /portraits/hero-900.avif 900w"
              sizes="(min-width: 1024px) 460px, 88vw"
            />
            <source
              type="image/webp"
              srcSet="/portraits/hero-480.webp 480w, /portraits/hero-720.webp 720w, /portraits/hero-900.webp 900w"
              sizes="(min-width: 1024px) 460px, 88vw"
            />
            <img
              src="/portraits/hero-720.webp"
              width={900}
              height={1180}
              alt="Portrait of Massab Ahmad Khan"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <p className="portrait-caption mono">
            SwishTag
            <span>Shopify Plus Agency</span>
          </p>
        </div>

        <div className="hero-copyblock hero-enter">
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
