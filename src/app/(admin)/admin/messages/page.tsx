import { Suspense } from 'react'
import { Metadata } from 'next/types'
import { MessagesTable } from '@/components/admin/MessagesTable'

export const metadata: Metadata = {
  title: 'Messages | Admin',
  description: 'View and manage contact form submissions',
}

export default function MessagesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contact Messages</h1>
        <p className="text-muted-foreground">View and respond to contact form submissions</p>
      </div>

      <Suspense fallback={<div className="text-muted-foreground">Loading messages...</div>}>
        <MessagesTable />
      </Suspense>
    </div>
  )
}
