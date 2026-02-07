import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { FadeIn } from '@/components/layout/FadeIn'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data } = await supabase.from('blogs').select('title, excerpt').eq('slug', slug).single()
  
  if (!data) return { title: 'Post Not Found' }
  
  return {
    title: `${data.title} | Blog`,
    description: data.excerpt,
  }
}

export async function generateStaticParams() {
    const supabase = await createClient()
    const { data } = await supabase.from('blogs').select('slug')
    return (data || []).map(({ slug }) => ({ slug }))
}

async function getBlog(slug: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error || !data) return null
  return data
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params
  const post = await getBlog(slug)

  if (!post) notFound()

  // Format date
  const date = new Date(post.created_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })

  return (
    <article className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        {/* Back Link */}
        <Link 
            href="/blog"
            className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Articles
        </Link>
        
        {/* Header */}
        <FadeIn direction="up">
            <header className="mb-12 text-center">
                <div className="flex items-center justify-center gap-4 text-sm text-gray-400 mb-6">
                    <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {date}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {post.read_time || 5} min read
                    </span>
                </div>
            
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight">
                    {post.title}
                </h1>
                
                <div className="flex flex-wrap justify-center gap-2">
                    {(post.tags || []).map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="bg-gray-800 text-gray-300">
                           <Tag className="w-3 h-3 mr-1" /> {tag}
                        </Badge>
                    ))}
                </div>
            </header>
        </FadeIn>

        {/* Cover Image */}
        {post.cover_image && (
            <FadeIn direction="up" delay={0.2} className="mb-16">
                <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl border border-gray-800">
                    <Image
                        src={post.cover_image}
                        alt={post.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </FadeIn>
        )}

        {/* Content */}
        <FadeIn direction="up" delay={0.3}>
            <div className="prose prose-invert prose-lg max-w-none prose-headings:text-bold prose-a:text-purple-400 hover:prose-a:text-purple-300 prose-img:rounded-xl">
                {/* Note: In a real app, you'd parse markdown or sanitize HTML here */}
                {post.content ? (
                    <div dangerouslySetInnerHTML={{ __html: post.content }} /> 
                    // Warning: Only do this if you trust the content! Ideally use a markdown parser. 
                    // Since I seeded it with plain text, it's just text for now.
                ) : (
                    <p>No content available.</p>
                )}
            </div>
        </FadeIn>

      </div>
    </article>
  )
}
