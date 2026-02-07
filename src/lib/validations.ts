import { z } from 'zod'

export const blogSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  excerpt: z.string().max(500).optional(),
  content: z.string().min(1, 'Content is required'),
  coverImage: z.string().url().optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().default(false),
})

const optionalDate = z.preprocess((value) => {
  if (value === undefined || value === null || value === '') return undefined
  const date = value instanceof Date ? value : new Date(String(value))
  return Number.isNaN(date.getTime()) ? undefined : date
}, z.date().optional())

export const projectSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().min(1, 'Description is required').max(500),
  longDescription: z.string().optional(),
  coverImage: z.string().url().optional(),
  images: z.array(z.string().url()).optional(),
  technologies: z.array(z.string()).min(1, 'At least one technology is required'),
  liveUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
  featured: z.boolean().default(false),
  category: z.string().min(1, 'Category is required'),
  completedAt: optionalDate,
})

export const clientSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  company: z.string().optional(),
  projectTitle: z.string().min(1, 'Project title is required'),
  description: z.string().optional(),
  testimonial: z.string().min(1, 'Testimonial is required'),
  rating: z.number().min(1).max(5),
  avatar: z.string().url().optional(),
  completedAt: optionalDate,
})

export const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  subject: z.string().max(200).optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
})

export type BlogFormValues = z.infer<typeof blogSchema>
export type ProjectFormValues = z.infer<typeof projectSchema>
export type ClientFormValues = z.infer<typeof clientSchema>
export type ContactFormValues = z.infer<typeof contactSchema>
