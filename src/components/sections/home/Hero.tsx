'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FadeIn } from '@/components/layout/FadeIn'

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-transparent" />,
})

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Preload the scene
    const timer = setTimeout(() => setIsLoaded(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black z-10" />
        {isLoaded && (
          <Spline
                scene="https://prod.spline.design/FAEWiC0u9H1fO0vi/scene.splinecode"
            className="w-full h-full"
            onLoad={() => console.log('Spline scene loaded')}
          />
        )}
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn delay={0.2} direction="down">
          <motion.p
            className="text-sm sm:text-base font-mono text-gray-400 mb-4 tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Hi, I'm
          </motion.p>
        </FadeIn>

        <FadeIn delay={0.4} direction="none">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
              Your Name
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.6} direction="up">
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-8 max-w-3xl mx-auto font-light">
            Full-Stack Developer{' '}
            <span className="text-purple-400">•</span> Creative Technologist{' '}
            <span className="text-purple-400">•</span> Problem Solver
          </p>
        </FadeIn>

        <FadeIn delay={0.8} direction="up">
          <p className="text-base sm:text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Crafting exceptional digital experiences with cutting-edge technology.
            Specialized in React, Next.js, and modern web development.
          </p>
        </FadeIn>

        {/* CTA Buttons */}
        <FadeIn delay={1} direction="up">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium px-8 py-6 text-lg group relative overflow-hidden"
            >
              <Link href="/projects">
                <span className="relative z-10">View My Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-purple-500 text-white hover:bg-purple-500/10 px-8 py-6 text-lg"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </FadeIn>

        {/* Social Links */}
        <FadeIn delay={1.2} direction="up">
          <div className="flex items-center justify-center gap-6 mb-16">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110 transform"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110 transform"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:hello@example.com"
              className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110 transform"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </FadeIn>

        {/* Scroll Indicator */}
        <FadeIn delay={1.4} direction="up">
          <motion.div
            className="flex flex-col items-center gap-2 text-gray-400"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-sm font-mono">Scroll Down</span>
            <ArrowDown size={20} />
          </motion.div>
        </FadeIn>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none z-10" />
    </section>
  )
}
