'use client'

import { useRef } from 'react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FadeIn } from '@/components/layout/FadeIn'
import { Button } from '@/components/ui/button'
import { ArrowDown, Download, Mail } from 'lucide-react'

// Placeholder Spline Scene for Portrait
const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gray-900/20 animate-pulse rounded-2xl" />,
})

export function BioSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1">
            <FadeIn delay={0.2} direction="right">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                About <br />
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  The Creator
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.4} direction="right">
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                I'm a passionate Full-Stack Developer and Creative Technologist based in San Francisco. 
                I bridge the gap between robust engineering and immersive design.
              </p>
            </FadeIn>

            <FadeIn delay={0.5} direction="right">
              <p className="text-gray-400 mb-8 leading-relaxed">
                With over 5 years of experience in building digital products, I specialize in the React ecosystem,
                3D web experiences, and scalable backend architectures. My approach combines technical precision
                with artistic intuition to create improved user experiences.
              </p>
            </FadeIn>

            <FadeIn delay={0.6} direction="up">
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                  <Download className="mr-2 h-4 w-4" /> Download Resume
                </Button>
                <Button size="lg" variant="outline" className="border-gray-700 hover:bg-gray-800">
                  <Mail className="mr-2 h-4 w-4" /> Contact Me
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.8} direction="up">
              <div className="mt-16 flex gap-8">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">5+</h3>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Years Exp.</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">50+</h3>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Projects</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">20+</h3>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Clients</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right: Visual/Spline */}
          <motion.div 
            style={{ y, opacity }}
            className="order-1 lg:order-2 relative h-[50vh] lg:h-[70vh] w-full"
          >
            <FadeIn delay={0.4} direction="left" className="h-full w-full">
               {/* Using a placeholder scene or generic abstract shape scene */}
               <div className="relative w-full h-full rounded-2xl overflow-hidden border border-gray-800 bg-gray-900/30">
                  <Spline scene="https://prod.spline.design/Jopw8Z5-89M7-1A8/scene.splinecode" />
               </div>
            </FadeIn>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-gray-500" />
      </div>
    </section>
  )
}
