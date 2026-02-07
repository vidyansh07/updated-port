'use client'

import { FadeIn } from '@/components/layout/FadeIn'
import { Heart, Lightbulb, Rocket, Users } from 'lucide-react'

const values = [
  {
    title: 'User-Centric',
    description: 'I believe that great software starts with empathy for the user. Every line of code should ultimately serve human needs.',
    icon: Users,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Continuous Learning',
    description: 'Technology never stops evolving, and neither do I. I stay on the bleeding edge to deliver modern solutions.',
    icon: Lightbulb,
    color: 'from-amber-500 to-orange-500'
  },
  {
    title: 'Quality First',
    description: 'Clean, maintainable code is non-negotiable. I take pride in craftsmanship and robust architecture.',
    icon: Heart,
    color: 'from-red-500 to-pink-500'
  },
  {
    title: 'Innovation',
    description: 'Pushing boundaries is part of the job. I love experimenting with new tech like 3D web and AI.',
    icon: Rocket,
    color: 'from-purple-500 to-indigo-500'
  }
]

export function ValuesCards() {
  return (
    <section className="py-20 bg-gray-900/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-16 text-center">
            Values & <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Philosophy</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <FadeIn key={value.title} delay={index * 0.1} direction="up" fullWidth>
              <div className="h-full p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl hover:border-gray-700 transition-colors group">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${value.color} p-3 mb-6 transform group-hover:scale-110 transition-transform`}>
                  <value.icon className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
