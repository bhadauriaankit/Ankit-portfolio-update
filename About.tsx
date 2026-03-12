'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'
import { Shield, Zap, Code2, Brain } from 'lucide-react'

const stats = [
  { label: 'Quadient Certifications', value: '3×', icon: Shield },
  { label: 'Enterprise CCM Systems', value: 'Live', icon: Zap },
  { label: 'Months at DBP Offshore', value: '5+', icon: Code2 },
  { label: 'AI Projects Shipped', value: '2+', icon: Brain },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const { basics } = resumeData

  return (
    <section id="about" ref={ref} className="py-32 px-6 max-w-7xl mx-auto">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-16"
      >
        <span className="section-label">About</span>
        <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,245,255,0.3)] to-transparent" />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left: Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h2
            className="text-4xl md:text-5xl font-black mb-8 leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="neon-gradient">Engineering</span>
            <br />
            <span className="text-white">at Enterprise Scale.</span>
          </h2>

          <div className="space-y-5">
            {basics.summary.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="text-slate-300 leading-relaxed text-base"
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Career direction */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="mt-8 p-4 border-l-2 border-[var(--neon-cyan)] bg-[rgba(0,245,255,0.04)]"
          >
            <p className="text-xs text-[var(--neon-cyan)] tracking-wider mb-2 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
              Career Direction
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">{resumeData.careerDirection.statement}</p>
          </motion.div>
        </motion.div>

        {/* Right: Stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass-card p-6 hover:border-[rgba(0,245,255,0.3)] transition-all group scan-container"
                >
                  <Icon size={18} className="text-[var(--neon-cyan)] mb-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                  <div className="stat-number text-3xl font-black mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-500 leading-tight" style={{ fontFamily: 'var(--font-mono)' }}>
                    {stat.label}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Languages */}
          <div className="glass-card p-6">
            <p className="section-label mb-4">Languages</p>
            <div className="space-y-3">
              {basics.languages?.map((lang, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">{lang.name}</span>
                  <span className="tech-badge">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="glass-card p-6 flex items-center gap-4">
            <div className="w-10 h-10 border border-[rgba(0,245,255,0.2)] flex items-center justify-center text-lg">
              📍
            </div>
            <div>
              <div className="text-sm text-slate-300">{basics.location}</div>
              <div className="text-xs text-slate-600" style={{ fontFamily: 'var(--font-mono)' }}>Base of Operations</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
