import { Suspense } from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DataTable } from '@/components/admin/DataTable'
import { columns } from './columns'
import { createClient } from '@/lib/supabase/server'

// Fetch data on the server
async function getBlogs() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false })
  
  return data || []
}

export default async function BlogsPage() {
  const blogs = await getBlogs()

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Blog Posts</h1>
          <p className="text-muted-foreground mt-1">
            Manage, create, and publish your content.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/blogs/new">
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      <div className="bg-card rounded-lg border shadow-sm p-4">
        <Suspense fallback={<div>Loading blogs...</div>}>
          <DataTable columns={columns} data={blogs} />
        </Suspense>
      </div>
    </div>
  )
}