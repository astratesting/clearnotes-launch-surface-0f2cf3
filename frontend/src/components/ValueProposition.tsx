'use client'

import { motion } from 'framer-motion'

const propositions = [
  {
    number: '01',
    title: 'Never miss an action item',
    subtitle: 'Every commitment, captured',
    description: 'Our AI doesn&apos;t just transcribe — it understands. ClearNotes identifies who&apos;s doing what by when, and delivers a clean action list to your inbox.',
    visual: (
      <div className="relative">
        <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-red-400 rounded-full mr-2" />
            <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2" />
            <div className="w-3 h-3 bg-green-400 rounded-full" />
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-sky-blue/20 rounded-full flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm font-medium text-gray-900">Sarah: Send Q1 report by Friday</p>
                <p className="text-xs text-gray-500 mt-1">Due: Mar 15 • Owner: Sarah</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-mint/20 rounded-full flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm font-medium text-gray-900">Mike: Review design mockups</p>
                <p className="text-xs text-gray-500 mt-1">Due: Mar 12 • Owner: Mike</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-sand/20 rounded-full flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm font-medium text-gray-900">Team: Finalize roadmap</p>
                <p className="text-xs text-gray-500 mt-1">Due: Mar 20 • Owner: All</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: '02',
    title: 'Calm, not chaotic',
    subtitle: 'A breathable experience',
    description: 'Most tools add noise. ClearNotes removes it. Soft gradients, generous whitespace, and a harbor-inspired aesthetic that feels like a deep breath.',
    visual: (
      <div className="relative">
        <div className="bg-gradient-to-br from-sky-blue/20 to-mint/20 rounded-2xl p-8 max-w-md">
          <div className="space-y-4">
            <div className="h-3 bg-white/60 rounded-full w-3/4" />
            <div className="h-3 bg-white/40 rounded-full w-full" />
            <div className="h-3 bg-white/60 rounded-full w-5/6" />
            <div className="h-3 bg-white/40 rounded-full w-2/3" />
          </div>
          <div className="mt-6 flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full shadow-sm" />
            <div className="h-2 bg-white/60 rounded-full flex-1" />
          </div>
        </div>
      </div>
    ),
  },
  {
    number: '03',
    title: 'Joins your calls automatically',
    subtitle: 'Zero-friction capture',
    description: 'Connect once to Zoom, Google Meet, or Microsoft Teams. ClearNotes silently joins, listens, and leaves. No manual invites, no &quot;is the bot in?&quot; anxiety.',
    visual: (
      <div className="relative">
        <div className="bg-gray-900 rounded-2xl p-6 max-w-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white text-sm">ClearNotes is listening</span>
            </div>
            <span className="text-gray-400 text-xs">28:34</span>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Alex', color: 'bg-sky-blue' },
              { name: 'Jordan', color: 'bg-mint' },
              { name: 'Taylor', color: 'bg-sand' },
            ].map((person) => (
              <div key={person.name} className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${person.color} rounded-full flex items-center justify-center`}>
                  <span className="text-white text-xs font-medium">
                    {person.name[0]}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="h-2 bg-gray-700 rounded-full w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
]

export default function ValueProposition() {
  return (
    <section className="section-padding bg-soft-gray">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Why teams choose ClearNotes
          </motion.h2>
        </div>

        <div className="space-y-32">
          {propositions.map((prop, index) => (
            <motion.div
              key={prop.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}
            >
              <div className="flex-1">
                <div className="text-sky-blue font-medium mb-4">{prop.number}</div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {prop.title}
                </h3>
                <p className="text-lg text-sky-blue mb-6">{prop.subtitle}</p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {prop.description}
                </p>
              </div>
              <div className="flex-1 flex justify-center">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {prop.visual}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
