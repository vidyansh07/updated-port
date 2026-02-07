'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FadeIn } from '@/components/layout/FadeIn'

const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Three.js / R3F', level: 85 },
      { name: 'GSAP', level: 80 },
    ]
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 85 },
      { name: 'PostgreSQL / Supabase', level: 80 },
      { name: 'GraphQL', level: 75 },
      { name: 'Python', level: 70 },
    ]
  },
  {
    category: 'Design & Tools',
    items: [
      { name: 'Figma', level: 85 },
      { name: 'Blender', level: 60 },
      { name: 'Git / CI/CD', level: 90 },
      { name: 'Docker', level: 75 },
    ]
  }
]

export function SkillsMatrix() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-16 text-center">
            Technical <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Expertise</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {skills.map((skillGroup, index) => (
            <div key={skillGroup.category} className="space-y-6">
              <FadeIn delay={index * 0.1} direction="up">
                <h3 className="text-2xl font-bold mb-6 border-b border-gray-800 pb-2">
                  {skillGroup.category}
                </h3>
              </FadeIn>
              
              <div className="space-y-4">
                {skillGroup.items.map((skill, idx) => (
                  <SkillBar key={skill.name} skill={skill} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillBar({ skill, index }: { skill: { name: string, level: number }, index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-300 font-medium">{skill.name}</span>
        <span className="text-gray-500">{skill.level}%</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
