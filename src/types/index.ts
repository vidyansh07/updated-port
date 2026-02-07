export interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  authorId: string
  publishedAt: Date
  updatedAt: Date
  tags: string[]
  readTime: number
  published: boolean
  createdAt: Date
}

export interface Project {
  id: string
  title: string
  slug: string
  description: string
  longDescription: string
  coverImage: string
  images: string[]
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  category: string
  completedAt: Date
  createdAt: Date
  updatedAt: Date
}

export interface Client {
  id: string
  name: string
  company: string
  projectTitle: string
  description: string
  testimonial: string
  rating: number
  avatar: string
  completedAt: Date
  createdAt: Date
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: Date
  status: 'unread' | 'read' | 'replied'
}
