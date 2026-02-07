import { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com'
    const supabase = await createClient()

    // Static pages
    const routes: MetadataRoute.Sitemap = [
      '',
      '/about',
      '/projects',
      '/blog',
      '/contact',
      '/resume',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8,
    }))

    // Dynamic Projects
    const { data: projects } = await supabase.from('projects').select('slug, updated_at')
    const projectRoutes: MetadataRoute.Sitemap = (projects || []).map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: new Date(project.updated_at),
      changeFrequency: 'weekly',
      priority: 0.7,
    }))

     // Dynamic Blogs
     const { data: blogs } = await supabase.from('blogs').select('slug, created_at')
     const blogRoutes: MetadataRoute.Sitemap = (blogs || []).map((blog) => ({
       url: `${baseUrl}/blog/${blog.slug}`,
       lastModified: new Date(blog.created_at),
       changeFrequency: 'weekly',
       priority: 0.7,
     }))

    return [...routes, ...projectRoutes, ...blogRoutes]
}
