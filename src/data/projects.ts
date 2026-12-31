export type Project = {
  id: string
  name: string
  description: string
  contribution: string
  tech: string[]
  screenshot: string
  liveDemo: string
  github: string
}

// Edit contribution, liveDemo and github here.
// Leave liveDemo or github empty to hide that button.
// Drop a screenshot into public/projects/ using the filename in `screenshot`.
export const projects: Project[] = [
  {
    id: 'print-configurator',
    name: 'Art Beat Studios – Print Configurator',
    description:
      'A custom product configurator with a Laravel backend and React storefront, integrated with Shopify cart customization and ecommerce workflows.',
    contribution:
      'Built the Laravel backend and React storefront, and integrated Shopify cart customization with ecommerce workflows.',
    tech: ['Laravel', 'React', 'Shopify', 'REST APIs', 'Shopify Functions'],
    screenshot: 'print-configurator.webp',
    liveDemo: '',
    github: '',
  },
  {
    id: 'carparts',
    name: 'CarParts – Ecommerce Marketplace',
    description:
      'An ecommerce marketplace with product management, seller portal functionality, backend services and Shopify product synchronization.',
    contribution:
      'Built product management, seller portal functionality, backend services and Shopify product synchronization.',
    tech: ['Laravel', 'React', 'Shopify API', 'MySQL'],
    screenshot: 'carparts.webp',
    liveDemo: '',
    github: '',
  },
  {
    id: 'enterprise-ai',
    name: 'Enterprise AI Platform',
    description:
      'A service-based enterprise platform featuring company administration, role and permission management, multiple database integrations and AI-related capabilities.',
    contribution:
      'Built company administration, role and permission management, multiple database integrations and AI-related capabilities.',
    tech: ['Laravel', 'React', 'PostgreSQL', 'MongoDB', 'Redis'],
    screenshot: 'enterprise-ai.webp',
    liveDemo: '',
    github: '',
  },
]
