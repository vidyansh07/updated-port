'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface Activity {
  id: string
  type: 'blog' | 'project' | 'client' | 'message'
  title: string
  date: Date
  status?: string
}

export function RecentActivity() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchActivity() {
      try {
        const [blogs, projects, clients, messages] = await Promise.all([
          fetch('/api/blogs').then((r) => r.json()),
          fetch('/api/projects').then((r) => r.json()),
          fetch('/api/clients').then((r) => r.json()),
          fetch('/api/contact').then((r) => r.json()),
        ])

        const items: Activity[] = [
          ...(Array.isArray(blogs)
            ? blogs.slice(0, 3).map((b: any) => ({
                id: b.id,
                type: 'blog' as const,
                title: b.title,
                date: new Date(b.created_at),
                status: b.published ? 'published' : 'draft',
              }))
            : []),
          ...(Array.isArray(projects)
            ? projects.slice(0, 3).map((p: any) => ({
                id: p.id,
                type: 'project' as const,
                title: p.title,
                date: new Date(p.createdAt || p.created_at),
              }))
            : []),
          ...(Array.isArray(clients)
            ? clients.slice(0, 2).map((c: any) => ({
                id: c.id,
                type: 'client' as const,
                title: c.name,
                date: new Date(c.createdAt || c.created_at),
              }))
            : []),
          ...(Array.isArray(messages)
            ? messages.slice(0, 2).map((m: any) => ({
                id: m.id,
                type: 'message' as const,
                title: m.subject || `Message from ${m.name}`,
                date: new Date(m.created_at),
                status: m.status,
              }))
            : []),
        ]

        items.sort((a, b) => b.date.getTime() - a.date.getTime())
        setActivities(items.slice(0, 10))
      } catch (error) {
        console.error('Failed to fetch activity:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchActivity()
  }, [])

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-muted animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
                  <div className="h-3 w-1/2 bg-muted animate-pulse rounded" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recent activity</p>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                    activity.type === 'blog'
                      ? 'bg-blue-600'
                      : activity.type === 'project'
                        ? 'bg-purple-600'
                        : activity.type === 'client'
                          ? 'bg-green-600'
                          : 'bg-orange-600'
                  }`}
                >
                  {activity.type[0].toUpperCase()}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{activity.title}</p>
                    {activity.status && (
                      <Badge variant={activity.status === 'published' ? 'default' : 'secondary'}>
                        {activity.status}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)} •{' '}
                    {formatDate(activity.date)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
