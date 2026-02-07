import { Metadata } from 'next'
import { BioSection } from '@/components/sections/about/BioSection'
import { JourneyTimeline } from '@/components/sections/about/JourneyTimeline'
import { SkillsMatrix } from '@/components/sections/about/SkillsMatrix'
import { ValuesCards } from '@/components/sections/about/ValuesCards'
import { CTASection } from '@/components/sections/home/CTASection'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about my background, experience, and technical skills.',
}

export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen">
      <BioSection />
      <ValuesCards />
      <JourneyTimeline />
      <SkillsMatrix />
      {/* Reusing CTA Section from Home */}
      <CTASection />
    </div>
  )
}
