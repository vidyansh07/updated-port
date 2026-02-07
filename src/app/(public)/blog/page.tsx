import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { FadeIn } from '@/components/layout/FadeIn'
import { BlogCard, Blog } from '@/components/cards/BlogCard'
import { CTASection } from '@/components/sections/home/CTASection'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts, tutorials, and insights about web development, design, and technology.',
}

async function getBlogs() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching blogs:', error)
    return []
  }

  return (data || []).map((b) => ({
    id: b.id,
    title: b.title,
    slug: b.slug,
    excerpt: b.excerpt,
    coverImage: b.cover_image,
    publishedAt: b.created_at, // or publish_date if exists
    tags: b.tags || [],
    readTime: b.read_time,
  })) as Blog[]
}

export default async function BlogPage() {
  const blogs = await getBlogs()

  return (
    <div className="bg-black min-h-screen pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Insights</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Sharing our knowledge and experiences in building modern web applications.
            </p>
          </div>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {blogs.map((blog, index) => (
             <FadeIn key={blog.id} delay={index * 0.1}>
                <BlogCard blog={blog} />
             </FadeIn>
          ))}

          {blogs.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-500">
                No articles published yet. Check back soon!
            </div>
          )}
        </div>
      
      </div>
      
      <CTASection />
    </div>
  )
}
