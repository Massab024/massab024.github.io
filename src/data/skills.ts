export const skillGroups = [
  { title: 'Backend', skills: ['Laravel', 'PHP', 'REST APIs', 'GraphQL'] },
  { title: 'Frontend', skills: ['React', 'JavaScript', 'HTML5', 'CSS'] },
  {
    title: 'Ecommerce',
    skills: ['Shopify Apps', 'Shopify Functions', 'WordPress', 'WooCommerce'],
  },
  { title: 'Database', skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { title: 'Tools', skills: ['Git', 'GitHub', 'Docker'] },
  { title: 'AI', skills: ['AI Agents', 'Agentic Workflows'] },
] as const

export type SkillName = (typeof skillGroups)[number]['skills'][number]
