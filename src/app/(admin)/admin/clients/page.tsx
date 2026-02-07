import { Suspense } from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Metadata } from 'next/types'
import { Button } from '@/components/ui/button'
import { ClientsTable } from '@/components/admin/ClientsTable'

export const metadata: Metadata = {
  title: 'Clients | Admin',
  description: 'Manage your clients and testimonials',
}

export default function ClientsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clients & Testimonials</h1>
          <p className="text-muted-foreground">Manage client testimonials</p>
        </div>
        <Button asChild>
          <Link href="/admin/clients/new">
            <Plus className="mr-2 h-4 w-4" />
            New Client
          </Link>
        </Button>
      </div>

      <Suspense fallback={<div className="text-muted-foreground">Loading clients...</div>}>
        <ClientsTable />
      </Suspense>
    </div>
  )
}
