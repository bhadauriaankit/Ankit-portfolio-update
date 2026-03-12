'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'
import { GraduationCap, Award, Calendar } from 'lucide-react'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" ref={ref} className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-16"
      >
        <span className="section-label">Education & Certs</span>
        <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,245,255,0.3)] to-transparent" />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Education */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <GraduationCap size={16} className="text-[var(--neon-cyan)]" />
            <span className="text-sm tracking-widest text-slate-400 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
              Education
            </span>
          </div>
          <div className="space-y-5">
            {resumeData.education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="glass-card p-6 hover:border-[rgba(0,245,255,0.25)] transition-all"
              >
                <h4
                  className="text-sm font-bold text-white mb-1 leading-snug"
                  style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.04em', fontSize: '0.82rem' }}
                >
                  {edu.degree}
                </h4>
                <div className="text-[var(--neon-cyan)] text-xs mb-2 opacity-80">{edu.institution}</div>
                <div className="flex items-center gap-1.5 text-xs text-slate-600" style={{ fontFamily: 'var(--font-mono)' }}>
                  <Calendar size={10} />
                  {edu.dates}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Award size={16} className="text-[var(--neon-cyan)]" />
            <span className="text-sm tracking-widest text-slate-400 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
              Certifications
            </span>
          </div>
          <div className="space-y-4">
            {resumeData.certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-5 hover:border-[rgba(0,245,255,0.25)] transition-all group flex items-start gap-4"
              >
                <div className="w-8 h-8 border border-[rgba(0,245,255,0.2)] flex items-center justify-center flex-shrink-0 group-hover:border-[var(--neon-cyan)] transition-all">
                  <Award size={14} className="text-[var(--neon-cyan)] opacity-60 group-hover:opacity-100" />
                </div>
                <div>
                  <div className="text-sm text-slate-300 leading-snug font-medium">{cert.name}</div>
                  <div className="text-xs text-slate-600 mt-1" style={{ fontFamily: 'var(--font-mono)' }}>
                    {cert.issuer}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
