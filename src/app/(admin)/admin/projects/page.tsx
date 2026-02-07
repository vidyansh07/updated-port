import { Suspense } from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Metadata } from 'next/types'
import { Button } from '@/components/ui/button'
import { ProjectsTable } from '@/components/admin/ProjectsTable'

export const metadata: Metadata = {
  title: 'Projects | Admin',
  description: 'Manage your projects',
}

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Manage your portfolio projects</p>
        </div>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Link>
        </Button>
      </div>

      <Suspense fallback={<div className="text-muted-foreground">Loading projects...</div>}>
        <ProjectsTable />
      </Suspense>
    </div>
  )
}
