import { site } from '../data'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-bar">
        <p className="m-0">© 2026 {site.name}.</p>
        <p className="m-0">{site.location}</p>
      </div>
    </footer>
  )
}
