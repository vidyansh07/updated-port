'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Database, Smartphone, Palette, Cloud, Zap } from 'lucide-react'
import { FadeIn } from '@/components/layout/FadeIn'

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Code2,
    color: 'from-blue-500 to-cyan-500',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Backend Development',
    icon: Database,
    color: 'from-purple-500 to-pink-500',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'REST APIs'],
  },
  {
    title: 'Mobile Development',
    icon: Smartphone,
    color: 'from-green-500 to-emerald-500',
    skills: ['React Native', 'Expo', 'Mobile UI/UX', 'App Store Deploy'],
  },
  {
    title: 'UI/UX Design',
    icon: Palette,
    color: 'from-orange-500 to-red-500',
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    color: 'from-indigo-500 to-purple-500',
    skills: ['AWS', 'Vercel', 'Docker', 'CI/CD', 'GitHub Actions'],
  },
  {
    title: '3D & Animation',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500',
    skills: ['Three.js', 'GSAP', 'Spline', 'WebGL', 'Lenis'],
  },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/20 to-black" />
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <FadeIn direction="up" className="text-center mb-16">
          <p className="text-purple-400 font-mono text-sm mb-4 tracking-wider uppercase">
            Expertise
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Technologies</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable, and beautiful applications
          </p>
        </FadeIn>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 overflow-hidden">
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} p-2.5 mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon className="w-full h-full text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">
                    {category.title}
                  </h3>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2 py-1 rounded-full bg-gray-800/50 text-gray-300 border border-gray-700 group-hover:border-purple-500/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative Element */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Years Experience', value: '5+' },
            { label: 'Projects Completed', value: '50+' },
            { label: 'Happy Clients', value: '30+' },
            { label: 'Technologies', value: '25+' },
          ].map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.1} direction="up" fullWidth>
              <div className="text-center">
                <motion.div
                  className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
