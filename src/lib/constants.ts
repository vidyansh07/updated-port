export const SITE_NAME = 'Your Portfolio'
export const SITE_DESCRIPTION =
  'Full-Stack Developer • Creative Technologist • Problem Solver'
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const SOCIAL_LINKS = {
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  twitter: 'https://twitter.com/yourusername',
  email: 'hello@yourdomain.com',
}

export const NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Blog', href: '/blog' },
  { name: 'Resume', href: '/resume' },
  { name: 'Contact', href: '/contact' },
]

export const SKILLS = {
  frontend: [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Three.js',
    'Framer Motion',
  ],
  backend: [
    'Node.js',
    'Express',
    'PostgreSQL',
    'Supabase',
    'REST APIs',
    'GraphQL',
  ],
  tools: ['Git', 'Docker', 'Vercel', 'Figma', 'VS Code'],
}
