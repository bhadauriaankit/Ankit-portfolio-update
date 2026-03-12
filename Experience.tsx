'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'
import { MapPin, Calendar, ChevronRight } from 'lucide-react'

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref} className="py-32 px-6 bg-[var(--void-900)]">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="section-label">Experience</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,245,255,0.3)] to-transparent" />
        </motion.div>

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--neon-cyan)] via-[rgba(0,245,255,0.2)] to-transparent hidden md:block" />

          <div className="space-y-16">
            {resumeData.experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="relative md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-[18px] top-2 w-3 h-3 rounded-full border-2 border-[var(--neon-cyan)] bg-[var(--void-900)] hidden md:block"
                  style={{ boxShadow: '0 0 12px var(--neon-cyan)' }} />

                {/* Card */}
                <div className="glass-card p-8 hover:border-[rgba(0,245,255,0.25)] transition-all group">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {i === 0 && (
                          <span className="text-[10px] bg-[rgba(0,255,136,0.15)] text-[var(--neon-green)] border border-[rgba(0,255,136,0.25)] px-2 py-0.5 tracking-widest"
                            style={{ fontFamily: 'var(--font-mono)' }}>
                            CURRENT
                          </span>
                        )}
                      </div>
                      <h3
                        className="text-2xl font-black text-white group-hover:text-[var(--neon-cyan)] transition-colors"
                        style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', letterSpacing: '0.05em' }}
                      >
                        {exp.role}
                      </h3>
                      <div className="text-[var(--neon-cyan)] text-sm mt-1 font-medium">{exp.company}</div>
                    </div>

                    <div className="text-right space-y-1">
                      <div className="flex items-center gap-1.5 justify-end text-xs text-slate-500" style={{ fontFamily: 'var(--font-mono)' }}>
                        <Calendar size={11} />
                        {exp.dates}
                      </div>
                      <div className="flex items-center gap-1.5 justify-end text-xs text-slate-500" style={{ fontFamily: 'var(--font-mono)' }}>
                        <MapPin size={11} />
                        {exp.location}
                      </div>
                      <div className="text-xs text-slate-600" style={{ fontFamily: 'var(--font-mono)' }}>
                        {exp.duration}
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gradient-to-r from-[rgba(0,245,255,0.15)] to-transparent mb-6" />

                  {/* Bullets */}
                  <ul className="space-y-3">
                    {exp.bullets.map((bullet, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: i * 0.2 + j * 0.06 + 0.3 }}
                        className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed"
                      >
                        <ChevronRight size={14} className="text-[var(--neon-cyan)] mt-0.5 flex-shrink-0 opacity-60" />
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
