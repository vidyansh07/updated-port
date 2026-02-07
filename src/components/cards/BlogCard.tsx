import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

export interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  content?: string
  coverImage?: string
  publishedAt: string
  tags: string[]
  readTime: number
  author?: {
    name: string
    avatar?: string
  }
}

interface BlogCardProps {
  blog: Blog
  className?: string
}

export function BlogCard({ blog, className = '' }: BlogCardProps) {
  // Format date
  const date = new Date(blog.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })

  return (
    <Link 
        href={`/blog/${blog.slug}`}
        className={`group block bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        {blog.coverImage ? (
            <Image
                src={blog.coverImage}
                alt={blog.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
        ) : (
            <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-600">
                No Image
            </div>
        )}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
            <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{date}</span>
            </div>
            <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{blog.readTime || 5} min read</span>
            </div>
        </div>

        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-purple-400 transition-colors line-clamp-2">
            {blog.title}
        </h3>

        <p className="text-gray-400 text-sm mb-4 line-clamp-3">
            {blog.excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto">
            <div className="flex flex-wrap gap-2">
                {blog.tags?.slice(0, 2).map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-gray-800 text-gray-300 text-xs">
                        {tag}
                    </Badge>
                ))}
            </div>
            
            <span className="text-purple-400 text-sm font-medium flex items-center group-hover:translate-x-1 transition-transform">
                Read Post <ArrowRight className="w-4 h-4 ml-1" />
            </span>
        </div>
      </div>
    </Link>
  )
}
