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

function buildUpdates(payload: Partial<ClientInput>) {
  const updates: Record<string, unknown> = { updated_at: new Date().toISOString() }

  if (payload.name !== undefined) updates.name = payload.name
  if (payload.company !== undefined) updates.company = payload.company ?? null
  if (payload.projectTitle !== undefined) updates.project_title = payload.projectTitle
  if (payload.description !== undefined) updates.description = payload.description ?? null
  if (payload.testimonial !== undefined) updates.testimonial = payload.testimonial
  if (payload.rating !== undefined) updates.rating = payload.rating
  if (payload.avatar !== undefined) updates.avatar = payload.avatar ?? null
  if (payload.completedAt !== undefined)
    updates.completed_at = payload.completedAt ? payload.completedAt.toISOString() : null

  return updates
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const { data, error } = await supabase.from('clients').select('*').eq('id', id).single()
    if (error) throw error
    if (!data) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(mapClient(data as ClientRow))
  } catch (error) {
    console.error('Error fetching client:', error)
    return NextResponse.json({ error: 'Failed to fetch client' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    
    const { id } = await params
    const json = await request.json()
    const parsed = clientSchema.partial().safeParse(json)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }

    const supabase = await createClient()
    const { data, error } = await supabase
      .from('clients')
      .update(butes(parsed.data))
      .eq('id', params.id)
      .select()
      .single()

    if (error) throw error
    if (!data) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    return NextResponse.json(mapClient(data as ClientRow))
  } catch (error) {
    console.error('Error updating client:', error)
    return NextResponse.json({ error: 'Failed to update client' }, { status: 500 })
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    const supabase = await createClient()
    const { error } = await supabase.from('clients').delete().eq('id', id)
    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting client:', error)
    return NextResponse.json({ error: 'Failed to delete client' }, { status: 500 })
  }
}
