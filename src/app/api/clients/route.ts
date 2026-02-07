import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { clientSchema } from '@/lib/validations'

type ClientInput = z.infer<typeof clientSchema>

type ClientRow = {
  id: string
  name: string
  company: string | null
  project_title: string
  description: string | null
  testimonial: string
  rating: number
  avatar: string | null
  completed_at: string | null
  created_at?: string | null
  updated_at?: string | null
}

function mapClient(row: ClientRow) {
  return {
    id: row.id,
    name: row.name,
    company: row.company ?? undefined,
    projectTitle: row.project_title,
    description: row.description ?? undefined,
    testimonial: row.testimonial,
    rating: row.rating,
    avatar: row.avatar ?? undefined,
    completedAt: row.completed_at ? new Date(row.completed_at) : null,
    createdAt: row.created_at ? new Date(row.created_at) : undefined,
    updatedAt: row.updated_at ? new Date(row.updated_at) : undefined,
  }
}

function toDbClient(payload: ClientInput) {
  return {
    name: payload.name,
    company: payload.company ?? null,
    project_title: payload.projectTitle,
    description: payload.description ?? null,
    testimonial: payload.testimonial,
    rating: payload.rating,
    avatar: payload.avatar ?? null,
    completed_at: payload.completedAt ? payload.completedAt.toISOString() : null,
    updated_at: new Date().toISOString(),
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)
    const minRating = searchParams.get('minRating')

    let query = supabase.from('clients').select('*').order('created_at', { ascending: false })
    if (minRating) query = query.gte('rating', Number(minRating))

    const { data, error } = await query
    if (error) throw error

    return NextResponse.json((data || []).map(mapClient))
  } catch (error) {
    console.error('Error fetching clients:', error)
    return NextResponse.json({ error: 'Failed to fetch clients' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const json = await request.json()
    const parsed = clientSchema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from('clients')
      .insert(toDbClient(parsed.data))
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(mapClient(data as ClientRow), { status: 201 })
  } catch (error) {
    console.error('Error creating client:', error)
    return NextResponse.json({ error: 'Failed to create client' }, { status: 500 })
  }
}
