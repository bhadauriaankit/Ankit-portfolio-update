'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'

const groupColors: Record<string, string> = {
  ccmEnterprise: 'var(--neon-cyan)',
  languagesFrameworks: 'var(--neon-blue)',
  aiMl: 'var(--neon-purple)',
  backendCloud: 'var(--neon-green)',
  tools: '#ff9f43',
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const groups = Object.entries(resumeData.skills)

  return (
    <section id="skills" ref={ref} className="py-32 px-6 bg-[var(--void-900)]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="section-label">Skills</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,245,255,0.3)] to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map(([key, group], gi) => {
            const color = groupColors[key] || 'var(--neon-cyan)'
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: gi * 0.1 }}
                className="glass-card p-6 hover:border-[rgba(0,245,255,0.25)] transition-all group"
              >
                {/* Group header */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-2 h-2 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
                  <span
                    className="text-xs tracking-[0.2em] uppercase font-medium"
                    style={{ fontFamily: 'var(--font-mono)', color }}
                  >
                    {group.label}
                  </span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, si) => (
                    <motion.span
                      key={si}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: gi * 0.1 + si * 0.04 + 0.2 }}
                      className="text-xs px-3 py-1.5 border rounded-sm transition-all duration-200"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.05em',
                        borderColor: `${color}30`,
                        color: 'rgba(226,234,244,0.7)',
                        background: `${color}08`,
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget
                        el.style.borderColor = color
                        el.style.color = color
                        el.style.background = `${color}15`
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget
                        el.style.borderColor = `${color}30`
                        el.style.color = 'rgba(226,234,244,0.7)'
                        el.style.background = `${color}08`
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
