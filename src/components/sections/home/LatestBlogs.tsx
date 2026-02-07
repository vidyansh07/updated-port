import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/layout/FadeIn'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'

interface Blog {
  id: string
  title: string
  excerpt?: string
  coverImage?: string
  slug: string
  createdAt: Date
  readTime: number
}

async function getBlogs(): Promise<Blog[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/blogs?published=true`,
      { cache: 'no-store' }
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.slice(0, 3)
  } catch (error) {
    console.error('Failed to fetch blogs:', error)
    return []
  }
}

export async function LatestBlogs() {
  const blogs = await getBlogs()

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="container mx-auto">
        <FadeIn delay={0.2} direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Latest <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Insights</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Thoughts, tutorials, and insights about web development
            </p>
          </div>
        </FadeIn>

        {blogs.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            No blog posts yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <FadeIn key={blog.id} delay={0.4 + index * 0.1} direction="up">
                <article className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2">
                  {/* Blog Image */}
                  {blog.coverImage && (
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={blog.coverImage}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {formatDate(blog.createdAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {blog.readTime} min read
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-purple-400 transition-colors">
                      {blog.title}
                    </h3>
                    
                    {blog.excerpt && (
                      <p className="text-gray-400 mb-4 line-clamp-3">
                        {blog.excerpt}
                      </p>
                    )}

                    <Link
                      href={`/blog/${blog.slug}`}
                      className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors group/link"
                    >
                      Read More
                      <ArrowRight
                        className="group-hover/link:translate-x-1 transition-transform"
                        size={16}
                      />
                    </Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        )}

        <FadeIn delay={0.8} direction="up">
          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-purple-500 text-purple-400 hover:bg-purple-500/10 group"
            >
              <Link href="/blog" className="flex items-center gap-2">
                View All Posts
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
