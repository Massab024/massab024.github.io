import { site } from '../data'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0">© 2026 {site.name}.</p>
        <p className="m-0">{site.location}</p>
      </div>
    </footer>
  )
}
