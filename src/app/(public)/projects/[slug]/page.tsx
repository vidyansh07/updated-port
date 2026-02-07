import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { FadeIn } from '@/components/layout/FadeIn'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github, ArrowLeft } from 'lucide-react'

// Correct type definition for params in Next.js 15
type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data } = await supabase.from('projects').select('title, description').eq('slug', slug).single()
  
  if (!data) return { title: 'Project Not Found' }
  
  return {
    title: `${data.title} | Projects`,
    description: data.description,
  }
}

export async function generateStaticParams() {
    const supabase = await createClient()
    const { data } = await supabase.from('projects').select('slug')
    return (data || []).map(({ slug }) => ({ slug }))
}

async function getProject(slug: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error || !data) return null
  return data
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) notFound()

  return (
    <article className="min-h-screen bg-black pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link 
            href="/projects"
            className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Projects
        </Link>
        
        {/* Header */}
        <FadeIn direction="up">
            <header className="mb-12">
            <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="outline" className="text-purple-400 border-purple-500/30">
                    {project.category}
                </Badge>
                {project.featured && (
                    <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20">
                        Featured
                    </Badge>
                )}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white">
                {project.title}
            </h1>
            
            <p className="text-xl text-gray-400 max-w-3xl">
                {project.description}
            </p>
            </header>
        </FadeIn>

        {/* Hero Image */}
        <FadeIn direction="up" delay={0.2} className="mb-16">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
                {project.cover_image ? (
                    <Image
                        src={project.cover_image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                        No Image Available
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent pointer-events-none" />
            </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
                <FadeIn direction="up" delay={0.3}>
                    <section className="prose prose-invert max-w-none">
                        <h2 className="text-2xl font-bold mb-4 text-white">About the Project</h2>
                        {project.long_description ? (
                            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                                {project.long_description}
                            </p>
                        ) : (
                            <p className="text-gray-500 italic">No detailed description provided.</p>
                        )}
                    </section>
                </FadeIn>

                {/* Gallery Placeholder - Could be implemented if we have gallery images in DB */}
                {/* <section>
                    <h3 className="text-xl font-bold mb-4">Gallery</h3>
                    ...
                </section> */}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-8">
                <FadeIn direction="left" delay={0.4}>
                    <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800 backdrop-blur-sm">
                        <section className="mb-8">
                            <h3 className="text-lg font-semibold mb-4 text-white">Technologies</h3>
                            <div className="flex flex-wrap gap-2">
                                {(project.technologies || []).map((tech: string) => (
                                    <Badge 
                                        key={tech} 
                                        variant="secondary"
                                        className="bg-gray-800 text-gray-300 hover:bg-gray-700"
                                    >
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-3">
                            {project.live_url && (
                                <Button className="w-full bg-purple-600 hover:bg-purple-700" asChild>
                                    <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink className="mr-2 h-4 w-4" />
                                        Visit Live Site
                                    </a>
                                </Button>
                            )}
                            
                            {project.github_url && (
                                <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white" asChild>
                                    <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                                        <Github className="mr-2 h-4 w-4" />
                                        View Source Code
                                    </a>
                                </Button>
                            )}
                        </section>
                    </div>
                </FadeIn>
            </aside>
        </div>
      </div>
    </article>
  )
}
