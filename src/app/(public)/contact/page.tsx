import { Metadata } from 'next'
import { FadeIn } from '@/components/layout/FadeIn'
import { ContactForm } from '@/components/forms/ContactForm'
import { Mail, MapPin, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with us for your next project.',
}

export default function ContactPage() {
  return (
    <div className="bg-black min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Let's <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Connect</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Have a project in mind? We'd love to hear from you. Send us a message and we'll get back to you as soon as possible.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
          {/* Contact Info */}
          <FadeIn direction="right" delay={0.2}>
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Email</h3>
                    <p className="text-gray-400 hover:text-purple-400 transition-colors">
                      <a href="mailto:hello@example.com">hello@example.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Phone</h3>
                    <p className="text-gray-400">
                      <a href="tel:+1234567890">+1 (234) 567-890</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Location</h3>
                    <p className="text-gray-400">
                      San Francisco, CA<br />
                      United States
                    </p>
                  </div>
                </div>
              </div>

               {/* Map Placeholder */}
               <div className="mt-12 h-64 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-500">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" /> Interactive Map Area
                  </span>
               </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="left" delay={0.3}>
            <ContactForm />
          </FadeIn>
        </div>

      </div>
    </div>
  )
}
