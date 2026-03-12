'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'
import { ExternalLink, ChevronRight, FolderOpen } from 'lucide-react'

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-16"
      >
        <span className="section-label">Projects</span>
        <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,245,255,0.3)] to-transparent" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {resumeData.projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            className="glass-card p-8 hover:border-[rgba(0,245,255,0.3)] transition-all group relative overflow-hidden scan-container"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Icon + Title row */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="mb-3">
                  <FolderOpen size={20} className="text-[var(--neon-cyan)] opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3
                  className="text-lg font-bold text-white group-hover:text-[var(--neon-cyan)] transition-colors leading-tight"
                  style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em', fontSize: '1rem' }}
                >
                  {project.title}
                </h3>
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-[var(--neon-cyan)] transition-colors mt-1"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>

            {/* Bullets */}
            <ul className="space-y-3 mb-8">
              {project.bullets.map((bullet, j) => (
                <li key={j} className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed">
                  <ChevronRight size={12} className="text-[var(--neon-cyan)] mt-1 flex-shrink-0 opacity-50" />
                  {bullet}
                </li>
              ))}
            </ul>

            {/* Stack */}
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech, j) => (
                <span key={j} className="tech-badge">{tech}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
