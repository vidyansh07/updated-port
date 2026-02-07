import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

// Simple env loader since we might not have dotenv
function loadEnv() {
  try {
    const envFile = fs.readFileSync(path.resolve(process.cwd(), '.env.local'), 'utf8')
    const envLines = envFile.split('\n')
    const env = {}
    for (const line of envLines) {
      if (!line || line.startsWith('#')) continue
      const [key, value] = line.split('=')
      if (key && value) {
        env[key.trim()] = value.trim()
      }
    }
    return env
  } catch (e) {
    console.error('Could not read .env.local')
    return process.env
  }
}

const env = loadEnv()
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Missing Supabase credentials')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

const projects = [
  {
    title: 'E-Commerce Platform',
    slug: 'ecommerce-platform',
    description: 'A full-featured online store built with Next.js and Stripe.',
    long_description: 'This projects demonstrates a complete e-commerce solution including product management, shopping cart functionality, secure checkout via Stripe, and an admin dashboard for order processing.',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind CSS', 'Supabase'],
    featured: true,
    category: 'Full Stack',
    cover_image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
    live_url: 'https://example.com',
    github_url: 'https://github.com/example/ecommerce'
  },
  {
    title: 'AI Chat Application',
    slug: 'ai-chat-app',
    description: 'Real-time chat interface powered by OpenAI GPT-4.',
    long_description: 'An intelligent chat application enabling users to converse with AI. Features include syntax highlighting for code blocks, conversation history storage, and streaming responses.',
    technologies: ['React', 'OpenAI', 'Node.js', 'Socket.io', 'PostgreSQL'],
    featured: true,
    category: 'AI/ML',
    cover_image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    live_url: 'https://example.com',
    github_url: 'https://github.com/example/ai-chat'
  },
  {
    title: '3D Portfolio',
    slug: '3d-portfolio',
    description: 'Immersive portfolio website with 3D elements.',
    long_description: 'A showcase of creative development skills using Three.js and React Three Fiber to create a unique and engaging 3D user experience.',
    technologies: ['Three.js', 'React Three Fiber', 'GSAP', 'Next.js'],
    featured: true,
    category: '3D Web',
    cover_image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    live_url: 'https://example.com',
    github_url: 'https://github.com/example/portfolio'
  }
]

const blogs = [
  {
    title: 'Getting Started with Next.js 15',
    slug: 'getting-started-nextjs-15',
    excerpt: 'Everything you need to know about the latest features in Next.js 15.',
    content: 'Next.js 15 brings significant performance improvements and new features including the App Router enhancements...',
    author_id: 'user_123', // Placeholder
    published: true,
    tags: ['Next.js', 'Web Development'],
    read_time: 5,
    cover_image: 'https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?w=800&q=80'
  },
  {
    title: 'Mastering GSAP Animations',
    slug: 'mastering-gsap',
    excerpt: 'Learn how to create stunning scrolling animations.',
    content: 'GreenSock Animation Platform (GSAP) is the industry standard for high-performance web animations...',
    author_id: 'user_123',
    published: true,
    tags: ['Animation', 'GSAP', 'Frontend'],
    read_time: 8,
    cover_image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80'
  },
  {
    title: 'The Future of 3D Web',
    slug: 'future-3d-web',
    excerpt: 'Exploring the possibilities of WebGL and WebGPU.',
    content: 'Web 3D graphics are becoming increasingly accessible and performant, opening new doors for immersive web experiences...',
    author_id: 'user_123',
    published: true,
    tags: ['WebGL', 'Three.js', '3D'],
    read_time: 6,
    cover_image: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&q=80'
  }
]

const clients = [
  {
    name: 'Sarah Johnson',
    company: 'TechStart Inc',
    project_title: 'Corporate Website Redesign',
    description: 'Complete overhaul of corporate identity and web presence.',
    testimonial: 'The attention to detail and creative approach completely transformed our brand online. The new site is faster, more engaging, and has significantly increased our conversion rates.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80'
  },
  {
    name: 'Michael Chen',
    company: 'Creative Studios',
    project_title: 'Portfolio Development',
    description: 'Interactive portfolio for a design agency.',
    testimonial: 'An absolute pleasure to work with. The technical expertise combined with design sensibility resulted in a truly unique product.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
  },
  {
    name: 'Emily Davis',
    company: 'E-Shop Solutions',
    project_title: 'Custom Shopify Theme',
    description: 'Custom theme development for high-volume store.',
    testimonial: 'Delivered exactly what we needed on time and within budget. The code quality is excellent and maintenance has been a breeze.',
    rating: 4,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80'
  }
]

async function seed() {
  console.log('🌱 Starting seed...')

  // Projects
  const { error: projectsError } = await supabase.from('projects').upsert(projects, { onConflict: 'slug' })
  if (projectsError) console.error('Error seeding projects:', projectsError)
  else console.log('✅ Projects seeded')

  // Blogs
  const { error: blogsError } = await supabase.from('blogs').upsert(blogs, { onConflict: 'slug' })
  if (blogsError) console.error('Error seeding blogs:', blogsError)
  else console.log('✅ Blogs seeded')

  // Clients
  const { error: clientsError } = await supabase.from('clients').upsert(clients, { onConflict: 'id' }) // clients doesn't have unique slug, so might duplicate if running multiple times. But id is generated. 
  // Ideally we should check if exists or just insert. For seeding, let's just insert if empty or similar.
  // Actually upsert without id will insert new rows. 
  // Let's cleal clients table first? No, that's dangerous in production.
  // For this demo, let's checking count.
  const { count } = await supabase.from('clients').select('*', { count: 'exact', head: true })
  if (count === 0) {
      const { error: clientsError } = await supabase.from('clients').insert(clients)
      if (clientsError) console.error('Error seeding clients:', clientsError)
      else console.log('✅ Clients seeded')
  } else {
      console.log('ℹ️ Clients already exist, skipping')
  }

  console.log('✨ Seed complete!')
}

seed()
