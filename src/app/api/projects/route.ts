import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { projectSchema } from '@/lib/validations'
import { generateSlug } from '@/lib/utils'

type ProjectRow = {
  id: string
  title: string
  slug: string
  description: string
  long_description: string | null
  cover_image: string | null
  images: string[] | null
  technologies: string[] | null
  live_url: string | null
  github_url: string | null
  featured: boolean | null
  category: string | null
  completed_at: string | null
  created_at?: string | null
  updated_at?: string | null
}

function mapProject(row: ProjectRow) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    description: row.description,
    longDescription: row.long_description ?? '',
    coverImage: row.cover_image ?? undefined,
    images: row.images ?? [],
    technologies: row.technologies ?? [],
    liveUrl: row.live_url ?? undefined,
    githubUrl: row.github_url ?? undefined,
    featured: row.featured ?? false,
    category: row.category ?? '',
    completedAt: row.completed_at ? new Date(row.completed_at) : null,
    createdAt: row.created_at ? new Date(row.created_at) : undefined,
    updatedAt: row.updated_at ? new Date(row.updated_at) : undefined,
  }
}

type ProjectInput = z.infer<typeof projectSchema>

function toDbProject(payload: ProjectInput) {
  return {
    title: payload.title,
    slug: generateSlug(payload.title),
    description: payload.description,
    long_description: payload.longDescription ?? null,
    cover_image: payload.coverImage ?? null,
    images: payload.images ?? [],
    technologies: payload.technologies ?? [],
    live_url: payload.liveUrl ?? null,
    github_url: payload.githubUrl ?? null,
    featured: payload.featured ?? false,
    category: payload.category,
    completed_at: payload.completedAt ? payload.completedAt.toISOString() : null,
    updated_at: new Date().toISOString(),
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured') === 'true'
    const category = searchParams.get('category')

    let query = supabase.from('projects').select('*').order('created_at', { ascending: false })
    if (featured) query = query.eq('featured', true)
    if (category) query = query.eq('category', category)

    const { data, error } = await query
    if (error) throw error

    return NextResponse.json((data || []).map(mapProject))
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const json = await request.json()
    const parsed = projectSchema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }

    const supabase = await createClient()
    const dbPayload = toDbProject(parsed.data)

    const { data, error } = await supabase.from('projects').insert(dbPayload).select().single()
    if (error) throw error

    return NextResponse.json(mapProject(data as ProjectRow), { status: 201 })
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}
