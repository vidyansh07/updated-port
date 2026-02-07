'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FadeIn } from '@/components/layout/FadeIn'
import { Briefcase, GraduationCap, Trophy } from 'lucide-react'

const education = [
  {
    year: '2016-2020',
    title: 'B.S. Computer Science',
    place: 'University of Technology',
    description: 'Specialized in Artificial Intelligence and Computer Graphics. Graduated with Honors.',
    icon: GraduationCap,
  },
]

const experience = [
  {
    year: '2023 - Present',
    title: 'Senior Full Stack Developer',
    place: 'Tech Innovators Inc.',
    description: 'Leading a team of 5 developers building a next-gen SaaS platform. Implemented micro-frontend architecture.',
    icon: Briefcase,
  },
  {
    year: '2021 - 2023',
    title: 'Frontend Developer',
    place: 'Creative Digital Agency',
    description: 'Developed award-winning websites for Fortune 500 clients. Focused on WebGL interactions and performance optimization.',
    icon: Briefcase,
  },
  {
    year: '2020 - 2021',
    title: 'Junior Web Developer',
    place: 'StartUp Hub',
    description: 'Built MVP features for early-stage startups using React and Node.js.',
    icon: Briefcase,
  },
]

export function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  return (
    <section className="py-20 bg-black/50" ref={containerRef}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-16 text-center">
            My <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Journey</span>
          </h2>
        </FadeIn>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-gray-800 ml-4 md:ml-0 md:pl-0 space-y-12">
            {[...experience, ...education].map((item, index) => (
              <FadeIn key={index} delay={index * 0.1} direction="up">
                <div className="relative pl-12 md:pl-0 md:grid md:grid-cols-5 md:gap-8 group">
                  {/* Icon Marker */}
                  <div className="absolute left-[-9px] top-1 md:left-auto md:right-[-9px] md:top-1/2 md:-mt-1 md:col-start-3 md:col-end-3 md:flex md:justify-center md:items-center">
                    <div className="w-5 h-5 rounded-full bg-gray-900 border-2 border-purple-500 group-hover:bg-purple-500 group-hover:scale-125 transition-all duration-300" />
                  </div>

                  {/* Date (Left on Desktop) */}
                  <div className="md:col-span-2 md:text-right mb-2 md:mb-0 md:pr-8 md:flex md:items-center md:justify-end">
                    <span className="font-mono text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full text-sm">
                      {item.year}
                    </span>
                  </div>

                  {/* Content (Right on Desktop) */}
                  <div className="md:col-span-2 md:col-start-4 md:pl-8 relative">
                     {/* Mobile Icon */}
                     <div className="absolute left-[-42px] top-0 p-2 bg-gray-800 rounded-lg md:hidden">
                        <item.icon size={16} className="text-purple-400" />
                     </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 font-medium mb-2">{item.place}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
