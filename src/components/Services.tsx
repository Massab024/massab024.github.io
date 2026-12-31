import { services } from '../data'
import { Reveal } from './Reveal'

export function Services() {
  return (
    <section id="services" className="section bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">02</p>
          <h2 className="section-title">What I build</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Reveal key={service.title}>
              <article className="card h-full p-6">
                <div className="service-icon" aria-hidden="true">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="mt-0 mb-2 font-[family-name:var(--font-display)] text-[1.7rem] font-normal">
                  {service.title}
                </h3>
                <p className="m-0 text-[var(--muted)]">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceIcon({ name }: { name: (typeof services)[number]['icon'] }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  if (name === 'laravel') {
    return (
      <svg {...common}>
        <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" />
        <path d="M12 12 4 7.5M12 12l8-4.5M12 12v9" />
      </svg>
    )
  }

  if (name === 'react') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="2" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </svg>
    )
  }

  if (name === 'shopify') {
    return (
      <svg {...common}>
        <path d="M7 8h10l1 12H6L7 8Z" />
        <path d="M9 8V7a3 3 0 0 1 6 0v1" />
      </svg>
    )
  }

  if (name === 'commerce') {
    return (
      <svg {...common}>
        <path d="M4 6h2l1.4 9.2A2 2 0 0 0 9.4 17H18" />
        <circle cx="10" cy="20" r="1.2" />
        <circle cx="17" cy="20" r="1.2" />
        <path d="M7 9h13l-1.2 6H8.2" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="M3.5 9h17M8 13h4" />
    </svg>
  )
}
