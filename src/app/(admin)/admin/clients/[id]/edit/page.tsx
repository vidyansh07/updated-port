'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Star, Loader2 } from 'lucide-react'

const clientSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  company: z.string().max(100).optional(),
  projectTitle: z.string().max(200).optional(),
  description: z.string().max(500).optional(),
  testimonial: z.string().min(10, 'Testimonial must be at least 10 characters').max(1000),
  rating: z.number().min(1).max(5),
  avatar: z.string().url('Must be a valid URL').optional().or(z.literal('')),
})

type ClientFormValues = z.infer<typeof clientSchema>

export default function EditClientPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedRating, setSelectedRating] = useState(5)

  const form = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      name: '',
      company: '',
      projectTitle: '',
      description: '',
      testimonial: '',
      rating: 5,
      avatar: '',
    },
  })

  useEffect(() => {
    async function fetchClient() {
      try {
        const response = await fetch(`/api/clients/${params.id}`)
        if (!response.ok) throw new Error('Failed to fetch client')
        
        const data = await response.json()
        
        form.reset({
          name: data.name,
          company: data.company || '',
          projectTitle: data.projectTitle || '',
          description: data.description || '',
          testimonial: data.testimonial,
          rating: data.rating,
          avatar: data.avatar || '',
        })
        setSelectedRating(data.rating)
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to load client',
          variant: 'destructive',
        })
        router.push('/admin/clients')
      } finally {
        setIsLoading(false)
      }
    }

    fetchClient()
  }, [params.id, form, toast, router])

  async function onSubmit(data: ClientFormValues) {
    setIsSubmitting(true)
    try {
      const response = await fetch(`/api/clients/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to update client')
      }

      toast({
        title: 'Success!',
        description: 'Client testimonial has been updated.',
      })

      router.push('/admin/clients')
      router.refresh()
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Something went wrong',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="container max-w-4xl mx-auto py-10 px-4 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="container max-w-4xl mx-auto py-10 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Edit Client</h1>
        <p className="text-muted-foreground">Update client testimonial details.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Client Name *</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Company */}
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company</FormLabel>
                <FormControl>
                  <Input placeholder="Acme Inc." {...field} />
                </FormControl>
                <FormDescription>The company they work for</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Project Title */}
          <FormField
            control={form.control}
            name="projectTitle"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Title</FormLabel>
                <FormControl>
                  <Input placeholder="E-commerce Platform" {...field} />
                </FormControl>
                <FormDescription>The project you worked on together</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Brief description of the project or relationship"
                    className="resize-none"
                    rows={3}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Testimonial */}
          <FormField
            control={form.control}
            name="testimonial"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Testimonial *</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="What the client said about working with you..."
                    className="resize-none"
                    rows={5}
                    {...field}
                  />
                </FormControl>
                <FormDescription>The actual testimonial text</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Rating */}
          <FormField
            control={form.control}
            name="rating"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rating *</FormLabel>
                <FormControl>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => {
                          setSelectedRating(star)
                          field.onChange(star)
                        }}
                        className="transition-colors"
                      >
                        <Star
                          className={`h-8 w-8 ${
                            star <= selectedRating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm text-muted-foreground">
                      {selectedRating} star{selectedRating !== 1 ? 's' : ''}
                    </span>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Avatar */}
          <FormField
            control={form.control}
            name="avatar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Avatar</FormLabel>
                <FormControl>
                  <ImageUploader 
                    onUploadComplete={field.onChange}
                    defaultImage={field.value}
                  />
                </FormControl>
                <FormDescription>Client profile picture</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-4">
            <Button type="submit" disabled={isSubmitting} size="lg">
              {isSubmitting ? 'Updating...' : 'Update Client'}
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
