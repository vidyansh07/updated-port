import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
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

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const { data, error } = await supabase.from('projects').select('*').eq('id', id).single()
    if (error) throw error
    if (!data) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(mapProject(data as ProjectRow))
  } catch (error) {
    console.error('Error fetching project:', error)
    return NextResponse.json({ error: 'Failed to fetch project' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    const json = await request.json()
    const parsed = projectSchema.partial().safeParse(json)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }

    const payload = parsed.data
    const supabase = await createClient()

    const updates: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    }

    if (payload.title) {
      updates.title = payload.title
      updates.slug = generateSlug(payload.title)
    }
    if (payload.description !== undefined) updates.description = payload.description
    if (payload.longDescription !== undefined) updates.long_description = payload.longDescription ?? null
    if (payload.coverImage !== undefined) updates.cover_image = payload.coverImage ?? null
    if (payload.images !== undefined) updates.images = payload.images ?? []
    if (payload.technologies !== undefined) updates.technologies = payload.technologies ?? []
    if (payload.liveUrl !== undefined) updates.live_url = payload.liveUrl ?? null
    if (payload.githubUrl !== undefined) updates.github_url = payload.githubUrl ?? null
    if (payload.featured !== undefined) updates.featured = payload.featured
    if (payload.category !== undefined) updates.category = payload.category
    if (payload.completedAt !== undefined)
      updates.completed_at = payload.completedAt ? payload.completedAt.toISOString() : null

    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    if (!data) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    return NextResponse.json(mapProject(data as ProjectRow))
  } catch (error) {
    console.error('Error updating project:', error)
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    const supabase = await createClient()
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting project:', error)
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
}
