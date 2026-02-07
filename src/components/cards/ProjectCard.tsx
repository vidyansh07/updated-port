import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github } from 'lucide-react'

export interface Project {
  id: string
  title: string
  description: string
  coverImage?: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  slug: string
  category: string
  featured: boolean
}

interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className = '' }: ProjectCardProps) {
  return (
    <div className={`group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 ${className}`}>
      {/* Project Image */}
      {project.coverImage ? (
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />
        </div>
      ) : (
        <div className="aspect-video bg-gray-800 flex items-center justify-center">
            <span className="text-gray-500">No Image</span>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold group-hover:text-purple-400 transition-colors">
            {project.title}
            </h3>
            {project.category && (
                <Badge variant="outline" className="text-xs border-purple-500/30 text-purple-300">
                    {project.category}
                </Badge>
            )}
        </div>
        
        <p className="text-gray-400 mb-4 line-clamp-2 text-sm">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6 h-16 content-start overflow-hidden">
          {project.technologies.slice(0, 5).map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-gray-800 text-gray-300 hover:bg-gray-700 text-xs"
            >
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 5 && (
            <Badge variant="secondary" className="bg-gray-800 text-gray-400 text-xs">
              +{project.technologies.length - 5}
            </Badge>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-auto">
          <Button
            asChild
            size="sm"
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Link href={`/projects/${project.slug}`}>
              Details
            </Link>
          </Button>
          
          {project.liveUrl && (
            <Button
              asChild
              size="icon"
              variant="ghost"
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Live Site"
              >
                <ExternalLink size={18} />
              </a>
            </Button>
          )}
          
          {project.githubUrl && (
            <Button
              asChild
              size="icon"
              variant="ghost"
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Source Code"
              >
                <Github size={18} />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
