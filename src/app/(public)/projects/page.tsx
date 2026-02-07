import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { FadeIn } from '@/components/layout/FadeIn'
import { ProjectsFilter } from '@/components/sections/projects/ProjectsFilter'
import { CTASection } from '@/components/sections/home/CTASection'
import { Project } from '@/components/cards/ProjectCard'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore my portfolio of projects, featuring web applications, 3D experiences, and more.',
}

async function getProjects() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching projects:', error)
    return []
  }

  // Map database snake_case to component camelCase
  return (data || []).map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    coverImage: p.cover_image,
    technologies: p.technologies || [],
    liveUrl: p.live_url,
    githubUrl: p.github_url,
    slug: p.slug,
    category: p.category,
    featured: p.featured,
  })) as Project[]
}

export default async function ProjectsPage() {
  const projects = await getProjects()
  
  // Extract unique categories
  const categories = Array.from(new Set(projects.map((p) => p.category).filter(Boolean))) as string[]

  return (
    <div className="bg-black min-h-screen pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Work</span>
            </h1>
            <p className="text-gray-400 text-lg">
              A collection of projects that demonstrate my passion for building high-quality software.
              From simple websites to complex web applications.
            </p>
          </div>
        </FadeIn>
      </div>

      <ProjectsFilter projects={projects} categories={categories} />
      
      <CTASection />
    </div>
  )
}
