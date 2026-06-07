'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "ClearNotes completely transformed how our team handles meetings. The action items are scary accurate — it's like having a chief of staff in every call.",
    name: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'TechCorp',
    avatar: 'SC',
  },
  {
    quote: "I used to spend hours after meetings writing follow-ups. Now they just arrive in my inbox. It's not magic, it's just... clear.",
    name: 'Marcus Johnson',
    role: 'Product Lead',
    company: 'StartupXYZ',
    avatar: 'MJ',
  },
  {
    quote: "Finally, a meeting tool that doesn't add more chaos. The design alone makes me breathe easier. And the transcripts? Chef's kiss.",
    name: 'Elena Rodriguez',
    role: 'Design Director',
    company: 'DesignCo',
    avatar: 'ER',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-soft-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Loved by{' '}
            <span className="gradient-text">thoughtful teams</span>
          </h2>
          <p className="text-xl text-gray-600">
            See why teams are switching to a calmer way of meeting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-6xl text-sky-blue/10 font-serif leading-none">
                &ldquo;
              </div>

              <div className="mb-6">
                <svg className="w-5 h-5 text-sky-blue mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <p className="text-gray-700 leading-relaxed italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-sky rounded-full flex items-center justify-center text-white font-medium mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trusted By Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-8">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50">
            {['Company A', 'Company B', 'Company D', 'Company C', 'Company E'].map((company) => (
              <div key={company} className="text-2xl font-bold text-gray-300">
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
