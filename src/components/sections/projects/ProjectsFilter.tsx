'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Project, ProjectCard } from '@/components/cards/ProjectCard'
import { FadeIn } from '@/components/layout/FadeIn'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

interface ProjectsFilterProps {
  projects: Project[]
  categories: string[]
}

export function ProjectsFilter({ projects, categories }: ProjectsFilterProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory
      const matchesSearch = 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      
      return matchesCategory && matchesSearch
    })
  }, [projects, activeCategory, searchQuery])

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 justify-between items-center">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <Button
              variant={activeCategory === 'All' ? 'default' : 'outline'}
              onClick={() => setActiveCategory('All')}
              className={activeCategory === 'All' ? 'bg-purple-600 hover:bg-purple-700' : 'border-gray-700 text-gray-300 hover:bg-gray-800'}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category)}
                className={activeCategory === category ? 'bg-purple-600 hover:bg-purple-700' : 'border-gray-700 text-gray-300 hover:bg-gray-800'}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              <Search size={16} />
            </div>
            <Input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-gray-900/50 border-gray-700 focus:border-purple-500 text-white placeholder:text-gray-600 rounded-full"
            />
          </div>
        </div>

        {/* Grid */}
        <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
            <Button 
                variant="link" 
                onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                className="text-purple-400 mt-2"
            >
                Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
