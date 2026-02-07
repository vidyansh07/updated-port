import { Metadata } from 'next'
import { Hero } from '@/components/sections/home/Hero'
import { FeaturedProjects } from '@/components/sections/home/FeaturedProjects'
import { Skills } from '@/components/sections/home/Skills'
import { LatestBlogs } from '@/components/sections/home/LatestBlogs'
import { Testimonials } from '@/components/sections/home/Testimonials'
import { CTASection } from '@/components/sections/home/CTASection'

export const metadata: Metadata = {
  title: 'Home',
  description:
    'Welcome to my portfolio. Full-Stack Developer specializing in React, Next.js, and modern web technologies.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Skills />
      <LatestBlogs />
      <Testimonials />
      <CTASection />
    </>
  )
}
