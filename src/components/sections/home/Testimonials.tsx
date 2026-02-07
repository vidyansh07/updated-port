import Image from 'next/image'
import { Star, Quote } from 'lucide-react'
import { FadeIn } from '@/components/layout/FadeIn'

interface Testimonial {
  id: string
  name: string
  company?: string
  testimonial: string
  rating: number
  avatar?: string
}

async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/clients?minRating=4`,
      { cache: 'no-store' }
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.slice(0, 3)
  } catch (error) {
    console.error('Failed to fetch testimonials:', error)
    return []
  }
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
        />
      ))}
    </div>
  )
}

export async function Testimonials() {
  const testimonials = await getTestimonials()

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <FadeIn delay={0.2} direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Client <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Testimonials</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              What clients say about working with me
            </p>
          </div>
        </FadeIn>

        {testimonials.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            No testimonials yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.id} delay={0.4 + index * 0.1} direction="up">
                <div className="relative p-8 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl hover:border-purple-500/50 transition-all duration-300">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 text-purple-500/20">
                    <Quote size={48} />
                  </div>

                  {/* Rating */}
                  <div className="mb-4">
                    <StarRating rating={testimonial.rating} />
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-300 mb-6 italic relative z-10">
                    "{testimonial.testimonial}"
                  </p>

                  {/* Client Info */}
                  <div className="flex items-center gap-4">
                    {testimonial.avatar ? (
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-purple-500/50">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-white">
                        {testimonial.name}
                      </p>
                      {testimonial.company && (
                        <p className="text-sm text-gray-400">
                          {testimonial.company}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
