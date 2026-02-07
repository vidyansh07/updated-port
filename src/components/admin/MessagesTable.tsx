'use client'

import { useEffect, useState } from 'react'
import { Mail, MailOpen, Clock, Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { formatDate } from '@/lib/utils'

interface Message {
  id: string
  name: string
  email: string
  subject: string
  message: string
  status: 'unread' | 'read' | 'replied'
  createdAt: Date
}

export function MessagesTable() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    fetchMessages()
  }, [])

  async function fetchMessages() {
    try {
      const response = await fetch('/api/contact')
      const data = await response.json()
      setMessages(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch messages:', error)
    } finally {
      setLoading(false)
    }
  }

  async function updateStatus(id: string, status: 'read' | 'replied') {
    setUpdating(id)
    try {
      const response = await fetch(`/api/contact/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      if (!response.ok) throw new Error('Failed to update status')

      setMessages(messages.map(m => m.id === id ? { ...m, status } : m))
    } catch (error) {
      console.error('Failed to update message status:', error)
      alert('Failed to update message status')
    } finally {
      setUpdating(null)
    }
  }

  function openMessage(message: Message) {
    setSelectedMessage(message)
    if (message.status === 'unread') {
      updateStatus(message.id, 'read')
    }
  }

  const statusConfig = {
    unread: { icon: Mail, variant: 'default' as const, label: 'Unread' },
    read: { icon: MailOpen, variant: 'secondary' as const, label: 'Read' },
    replied: { icon: Check, variant: 'outline' as const, label: 'Replied' },
  }

  if (loading) {
    return (
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Received</TableHead>
              <TableHead className="w-[100px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...Array(5)].map((_, i) => (
              <TableRow key={i}>
                {[...Array(6)].map((_, j) => (
                  <TableCell key={j}>
                    <div className="h-4 w-24 bg-muted animate-pulse rounded" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  }

  if (messages.length === 0) {
    return (
      <div className="rounded-md border p-8 text-center">
        <Mail className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">No messages yet. Messages will appear here.</p>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Received</TableHead>
              <TableHead className="w-[100px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.map((message) => {
              const config = statusConfig[message.status]
              const Icon = config.icon

              return (
                <TableRow
                  key={message.id}
                  className={message.status === 'unread' ? 'font-semibold' : ''}
                >
                  <TableCell>{message.name}</TableCell>
                  <TableCell>{message.email}</TableCell>
                  <TableCell className="max-w-[300px] truncate">{message.subject}</TableCell>
                  <TableCell>
                    <Badge variant={config.variant}>
                      <Icon className="mr-1 h-3 w-3" />
                      {config.label}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatDate(message.createdAt)}</TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openMessage(message)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      {/* Message Details Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedMessage?.subject}</DialogTitle>
            <DialogDescription>
              From {selectedMessage?.name} ({selectedMessage?.email})
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="rounded-lg bg-muted p-4">
              <p className="whitespace-pre-wrap text-sm">{selectedMessage?.message}</p>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Received {selectedMessage && formatDate(selectedMessage.createdAt)}
            </div>

            <div className="flex gap-2 pt-4 border-t">
              {selectedMessage?.status !== 'replied' && (
                <Button
                  onClick={() => {
                    if (selectedMessage) {
                      updateStatus(selectedMessage.id, 'replied')
                      setSelectedMessage(null)
                    }
                  }}
                  disabled={updating === selectedMessage?.id}
                >
                  <Check className="mr-2 h-4 w-4" />
                  Mark as Replied
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => {
                  if (selectedMessage) {
                    window.location.href = `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`
                  }
                }}
              >
                Reply via Email
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
