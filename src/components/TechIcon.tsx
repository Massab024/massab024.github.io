import type { SkillName } from '../data/skills'

type TechIconProps = {
  name: SkillName | string
}

export function TechIcon({ name }: TechIconProps) {
  return (
    <svg className="tech-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none">
      {iconPath(name)}
    </svg>
  )
}

function iconPath(name: string) {
  switch (name) {
    case 'Laravel':
      return <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Zm8 3.2L4 8.5m8 3.2 8-3.2M12 11.7V20" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    case 'PHP':
      return (
        <>
          <ellipse cx="12" cy="12" rx="9" ry="5.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.2 12h2.1c.9 0 1.5-.5 1.5-1.3S11.2 9.4 10.3 9.4H8.2V14.6M14 9.4h2.2c.8 0 1.4.5 1.4 1.2 0 .8-.6 1.3-1.4 1.3H14V14.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )
    case 'REST APIs':
      return <path d="M8 7H5v10h3M16 7h3v10h-3M10 12h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    case 'GraphQL':
      return (
        <>
          <path d="M12 4.2 18.4 7.8v8.4L12 19.8 5.6 16.2V7.8L12 4.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 8.4v7.2M9 10.2l6 3.6M15 10.2l-6 3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )
    case 'React':
      return (
        <>
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.3" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.3" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.3" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </>
      )
    case 'JavaScript':
      return <path d="M8 5h8v14H8V5Zm3.2 10.2c.4.7 1 1.1 1.8 1.1 1 0 1.6-.5 1.6-1.4 0-.8-.5-1.2-1.6-1.6-1.5-.5-2.3-1.2-2.3-2.5 0-1.4 1.1-2.4 2.7-2.4 1.1 0 2 .4 2.6 1.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    case 'HTML5':
      return <path d="M6 4h12l-1.1 14.2L12 20l-4.9-1.8L6 4Zm3.2 4.2h5.6M9.4 12h5.1l-.3 3.1L12 16l-2.2-.8-.2-1.6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    case 'CSS':
      return <path d="M6 4h12l-1.1 14.2L12 20l-4.9-1.8L6 4Zm3.3 4.2h5.5l-.2 2H9.6l.3 3.2L12 14.2l2.1-.8.2-1.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    case 'Shopify Apps':
    case 'Shopify Functions':
    case 'Shopify':
    case 'Shopify API':
      return <path d="M7.2 8.2h9.6L18 19.2H6L7.2 8.2Zm2.2 0V7.1A2.6 2.6 0 0 1 12 4.5a2.6 2.6 0 0 1 2.6 2.6v1.1" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    case 'WordPress':
      return (
        <>
          <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.2 9.2h2.1l2.1 6.4 1.3-3.8 1.2 3.8 2.2-6.4h1.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )
    case 'WooCommerce':
      return <path d="M4.5 7.5h15v8.2a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V7.5Zm3.2 3.2c.8 2.4 1.5 3.6 2.2 3.6s1.2-.8 1.8-2.4c.6 1.6 1.2 2.4 1.8 2.4s1.4-1.2 2.2-3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    case 'MySQL':
    case 'PostgreSQL':
    case 'MongoDB':
    case 'Redis':
      return (
        <>
          <ellipse cx="12" cy="7" rx="6.5" ry="2.4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 7v10c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4V7M5.5 12c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4" stroke="currentColor" strokeWidth="1.6" />
        </>
      )
    case 'Git':
      return <path d="M12 4.5 19.5 12 12 19.5 4.5 12 12 4.5Zm0 4.2v6.6M12 8.7h3.2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    case 'GitHub':
      return <path d="M9 19c-3.5 1-3.5-2-5-2.5m10 4v-2.7c0-.8.1-1.4-.5-2 2.8-.3 4.5-1.5 4.5-4.6 0-1.2-.4-2.2-1.2-3 .3-.8.3-1.8-.1-2.7 0 0-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C5.5 5.2 4.5 5.5 4.5 5.5c-.4.9-.4 1.9-.1 2.7A4.3 4.3 0 0 0 3.2 11c0 3.1 1.7 4.3 4.5 4.6-.4.4-.6.9-.6 1.6V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    case 'Docker':
      return <path d="M4 13.5h2.2v2.2H4v-2.2Zm3 0h2.2v2.2H7v-2.2Zm3 0h2.2v2.2H10v-2.2Zm3 0h2.2v2.2H13v-2.2ZM7 10.5h2.2v2.2H7v-2.2Zm3 0h2.2v2.2H10v-2.2Zm3 0h2.2v2.2H13v-2.2Zm-3-3h2.2v2.2H10V7.5ZM4 16.8c1.4 1.6 3.6 2.4 6.4 2.4 4.6 0 7.4-2.1 8.6-4.4.8.1 1.8-.2 2.5-1-.6-.3-1.5-.4-2.2-.2-.3-1.3-1.2-2.1-1.2-2.1s-1.3 1.5-1.1 3.1H4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    case 'AI Agents':
    case 'Agentic Workflows':
      return <path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3M7.2 7.2l2.1 2.1M14.7 14.7l2.1 2.1M16.8 7.2l-2.1 2.1M9.3 14.7l-2.1 2.1M12 9.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    default:
      return <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
  }
}
