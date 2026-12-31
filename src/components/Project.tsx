import { projects } from '../data/projects'
import { Reveal } from './Reveal'
import { TechIcon } from './TechIcon'

const availableScreenshots = new Set(__PROJECT_SCREENSHOTS__)
const layouts = ['case-a', 'case-b', 'case-c'] as const

function resolveScreenshot(filename: string) {
  const stem = filename.replace(/\.[^.]+$/, '')
  return ['avif', 'webp', 'jpg', 'jpeg', 'png']
    .map((ext) => `${stem}.${ext}`)
    .find((file) => availableScreenshots.has(file))
}

export function Project() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">05 / Work</p>
          <h2 className="section-title">Featured projects</h2>
        </Reveal>
        <div className="case-list">
          {projects.map((project, index) => {
            const screenshotFile = resolveScreenshot(project.screenshot)
            const screenshotSrc = screenshotFile ? `/projects/${screenshotFile}` : ''
            const screenshotType = screenshotFile?.endsWith('.avif')
              ? 'image/avif'
              : screenshotFile?.endsWith('.webp')
                ? 'image/webp'
                : undefined
            const number = String(index + 1).padStart(2, '0')

            return (
              <Reveal key={project.id}>
                <article className={`case-study ${layouts[index]}`}>
                  <div className="case-media">
                    {screenshotFile ? (
                      <picture>
                        {screenshotType ? <source srcSet={screenshotSrc} type={screenshotType} /> : null}
                        <img
                          src={screenshotSrc}
                          alt={`${project.name} screenshot`}
                          width={1600}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                        />
                      </picture>
                    ) : (
                      <figure className="project-sample">
                        <img
                          src={`/projects/samples/${project.id}.webp`}
                          alt=""
                          width={1600}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption className="mono">Sample image</figcaption>
                      </figure>
                    )}
                  </div>
                  <div className="case-copy">
                    <p className="mono case-index">{number}</p>
                    <h3 className="case-title">{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-tech">
                      {project.tech.map((tech) => (
                        <li key={tech} className="tag skill-badge">
                          <TechIcon name={tech} />
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <p className="project-contribution">
                      <span>My contribution</span>
                      {project.contribution}
                    </p>
                    {project.liveDemo || project.github ? (
                      <div className="project-links">
                        {project.liveDemo ? (
                          <a className="btn btn-primary" href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                            Live demo
                          </a>
                        ) : null}
                        {project.github ? (
                          <a className="btn btn-secondary" href={project.github} target="_blank" rel="noopener noreferrer">
                            GitHub
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
