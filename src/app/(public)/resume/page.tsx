import { Metadata } from 'next'
import { FadeIn } from '@/components/layout/FadeIn'
import { Button } from '@/components/ui/button'
import { Download, Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react'
import { JourneyTimeline } from '@/components/sections/about/JourneyTimeline'
import { SkillsMatrix } from '@/components/sections/about/SkillsMatrix'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Professional experience, skills, and education.',
}

export default function ResumePage() {
  return (
    <div className="bg-white text-black min-h-screen pt-24 pb-20">
      {/* Note: Resume usually looks better on white paper-like background */}
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        {/* Actions */}
        <FadeIn direction="down" className="flex justify-end mb-8 print:hidden">
            <Button className="bg-black hover:bg-gray-800 text-white" onClick={() => window.print()}>
                <Download className="mr-2 h-4 w-4" /> Download PDF
            </Button>
        </FadeIn>

        <FadeIn direction="up">
            <div className="bg-white p-8 md:p-12 shadow-2xl border border-gray-100 rounded-sm" id="resume-content">
                {/* Header */}
                <header className="border-b-2 border-black pb-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-black">John Doe</h1>
                        <p className="text-xl text-gray-600">Senior Full Stack Developer</p>
                    </div>
                    
                    <div className="text-sm space-y-2 text-gray-600">
                        <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" /> john.doe@example.com
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" /> (123) 456-7890
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" /> San Francisco, CA
                        </div>
                        <div className="flex items-center gap-2">
                            <Globe className="h-4 w-4" /> www.portfolio.com
                        </div>
                    </div>
                </header>

                {/* Summary */}
                <section className="mb-10">
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-4 border-b border-gray-200 pb-2 text-black">Professional Summary</h2>
                    <p className="text-gray-700 leading-relaxed">
                        Innovative and detail-oriented Full Stack Developer with 5+ years of experience building responsive, scalable web applications. 
                        Proficient in the React ecosystem, Node.js, and cloud architectures. 
                        Proven track record of improving site performance and user engagement. 
                        Passionate about clean code, accessibility, and modern UI/UX design.
                    </p>
                </section>

                {/* Experience - Reusing Logic but styling for print/resume */}
                <section className="mb-10">
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-6 border-b border-gray-200 pb-2 text-black">Experience</h2>
                    
                    <div className="space-y-8">
                        <div>
                            <div className="flex justify-between items-baseline mb-2">
                                <h3 className="text-lg font-bold text-black">Senior Frontend Engineer</h3>
                                <span className="text-sm font-semibold text-gray-500">2021 - Present</span>
                            </div>
                            <div className="text-gray-700 italic mb-3">Tech Innovators Inc.</div>
                            <ul className="list-disc list-outside ml-5 space-y-1 text-gray-700 text-sm">
                                <li>Led the migration of a legacy monolithic application to a micro-frontend architecture using Next.js and Module Federation.</li>
                                <li>Improved application performance by 40% through code splitting, lazy loading, and image optimization.</li>
                                <li>Mentored junior developers and established code quality standards and CI/CD pipelines.</li>
                            </ul>
                        </div>

                        <div>
                            <div className="flex justify-between items-baseline mb-2">
                                <h3 className="text-lg font-bold text-black">Software Developer</h3>
                                <span className="text-sm font-semibold text-gray-500">2019 - 2021</span>
                            </div>
                            <div className="text-gray-700 italic mb-3">Creative Solutions Agency</div>
                            <ul className="list-disc list-outside ml-5 space-y-1 text-gray-700 text-sm">
                                <li>Developed and maintained client websites using React, Gatsby, and WordPress.</li>
                                <li>Collaborated with designers to implement pixel-perfect user interfaces and animations using GSAP.</li>
                                <li>Integrated third-party APIs including Stripe, Contentful, and Hubspot.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Skills */}
                <section className="mb-10">
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-6 border-b border-gray-200 pb-2 text-black">Technical Skills</h2>
                    
                    <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-700">
                        <div><strong>Languages:</strong> JavaScript (ES6+), TypeScript, HTML5, CSS3/SCSS, SQL, Python</div>
                        <div><strong>Frontend:</strong> React, Next.js, Vue.js, Tailwind CSS, Redux, Framer Motion</div>
                        <div><strong>Backend:</strong> Node.js, Express, PostgreSQL, MongoDB, GraphQL</div>
                        <div><strong>Tools & DevOps:</strong> Git, Docker, AWS, Vercel, Figma, Jest, Cypress</div>
                    </div>
                </section>

                {/* Education */}
                <section>
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-6 border-b border-gray-200 pb-2 text-black">Education</h2>
                    
                    <div>
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="text-lg font-bold text-black">BS in Computer Science</h3>
                            <span className="text-sm font-semibold text-gray-500">2015 - 2019</span>
                        </div>
                        <div className="text-gray-700">University of Technology</div>
                        <div className="text-sm text-gray-600 mt-1">Graduated with Honors, GPA 3.8/4.0</div>
                    </div>
                </section>

            </div>
        </FadeIn>
      </div>
    </div>
  )
}
