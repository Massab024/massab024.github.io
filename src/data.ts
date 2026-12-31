export const site = {
  name: 'Massab Ahmad Khan',
  shortName: 'MAK',
  role: 'Full-Stack Developer (Laravel & React)',
  headline:
    'Full-Stack Developer (Laravel & React) at SwishTag, building custom Shopify apps and ecommerce systems.',
  location: 'Lahore, Pakistan',
  email: 'massabahmad0@gmail.com',
  linkedin: 'https://www.linkedin.com/in/massab-ahmad-khan/',
  about:
    "I'm a full-stack developer at SwishTag, a Shopify Plus agency. I started out building WordPress and WooCommerce sites, moved into React frontend work, and now build Laravel backends, custom Shopify apps and integrations for promotional products and print businesses.",
} as const

export const navItems = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
] as const

export const experience = [
  {
    role: 'Backend Developer',
    company: 'SwishTag (Shopify Plus Agency)',
    dates: '2024 – Present',
    skills: ['Laravel', 'PHP', 'Shopify apps'],
  },
  {
    role: 'Frontend Developer',
    company: 'SwishTag (Shopify Plus Agency)',
    dates: '2021 – 2024',
    skills: ['React.js', 'JavaScript'],
  },
  {
    role: 'WordPress Developer',
    company: 'SwishTag (Shopify Plus Agency)',
    dates: '2019 – 2021',
    skills: ['WordPress', 'WooCommerce', 'PHP', 'jQuery'],
  },
] as const

export const project = {
  title: 'Print Configurator for Art Beat Studios',
  summary:
    'A product configurator with a Laravel backend and a React storefront, plus Shopify cart customization built on a Rust Shopify Function.',
  tags: ['Laravel', 'React', 'Shopify', 'Rust', 'Shopify Functions'],
} as const

export const skillGroups = [
  { title: 'Backend', skills: ['Laravel', 'PHP'] },
  { title: 'Frontend', skills: ['React.js', 'JavaScript', 'HTML5', 'CSS', 'jQuery'] },
  {
    title: 'Ecommerce / CMS',
    skills: ['Shopify apps & Functions', 'WordPress', 'WooCommerce'],
  },
  { title: 'AI', skills: ['AI agents', 'Agentic workflows'] },
] as const

export const education = [
  {
    credential: 'BS Computer Science',
    school: 'Lahore Garrison University',
    dates: '2017 – 2021',
  },
  {
    credential: 'Intermediate in Computer Science',
    school: 'Punjab Group of Colleges',
    dates: '2015 – 2017',
  },
] as const

export const certification = {
  name: 'Agents and Workflows',
  issuer: 'OpenAI Academy',
  issued: 'Dec 2026',
  url: 'https://oaiacademy.credential.net/13416d8f-bea3-4a04-b3b6-2a4601df404c',
} as const
