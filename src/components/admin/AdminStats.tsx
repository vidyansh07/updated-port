'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, FolderKanban, Users, MessageSquare } from 'lucide-react'
import { useEffect, useState } from 'react'

interface Stats {
  blogs: number
  projects: number
  clients: number
  messages: number
}

export function AdminStats() {
  const [stats, setStats] = useState<Stats>({ blogs: 0, projects: 0, clients: 0, messages: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const [blogs, projects, clients, messages] = await Promise.all([
          fetch('/api/blogs').then((r) => r.json()),
          fetch('/api/projects').then((r) => r.json()),
          fetch('/api/clients').then((r) => r.json()),
          fetch('/api/contact').then((r) => r.json()),
        ])

        setStats({
          blogs: Array.isArray(blogs) ? blogs.length : 0,
          projects: Array.isArray(projects) ? projects.length : 0,
          clients: Array.isArray(clients) ? clients.length : 0,
          messages: Array.isArray(messages) ? messages.length : 0,
        })
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const cards = [
    { title: 'Blog Posts', value: stats.blogs, icon: FileText, color: 'text-blue-600' },
    { title: 'Projects', value: stats.projects, icon: FolderKanban, color: 'text-purple-600' },
    { title: 'Clients', value: stats.clients, icon: Users, color: 'text-green-600' },
    { title: 'Messages', value: stats.messages, icon: MessageSquare, color: 'text-orange-600' },
  ]

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 w-20 bg-muted animate-pulse rounded" />
            </CardHeader>
            <CardContent>
              <div className="h-8 w-16 bg-muted animate-pulse rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <Icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
