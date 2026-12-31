import { services } from '../data'
import { Reveal } from './Reveal'

export function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">02 / Services</p>
          <h2 className="section-title">What I build</h2>
        </Reveal>
        <ol className="service-list">
          {services.map((service, index) => (
            <li key={service.title}>
              <Reveal>
                <div className="service-row">
                  <span className="mono service-index">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
