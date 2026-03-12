'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { resumeData } from '../data/resume'
import { Mail, Phone, Linkedin, Globe, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { basics } = resumeData

  const links = [
    {
      label: 'Email',
      value: basics.email,
      href: `mailto:${basics.email}`,
      icon: Mail,
      desc: 'Primary contact',
    },
    {
      label: 'Phone',
      value: basics.phone,
      href: `tel:${basics.phone}`,
      icon: Phone,
      desc: 'Direct line',
    },
    {
      label: 'LinkedIn',
      value: 'ankitsingh-it',
      href: basics.links.linkedin,
      icon: Linkedin,
      desc: 'Professional network',
    },
    {
      label: 'Github',
      value: 'bhadauriaankit',
      href: basics.links.portfolio,
      icon: Globe,
      desc: 'Code repository',
    },
  ]

  return (
    <section id="contact" ref={ref} className="py-32 px-6 bg-[var(--void-900)] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, var(--neon-cyan), transparent)' }} />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="section-label">Contact</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,245,255,0.3)] to-transparent" />
        </motion.div>

        {/* Big headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl md:text-7xl font-black leading-none mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="neon-gradient">Let's Build</span>
            <br />
            <span className="text-white opacity-90">Together.</span>
          </h2>
          <p className="text-slate-400 max-w-md mx-auto leading-relaxed">
            Open to Software Engineer, Full-Stack Developer, AI/ML Engineer, and CCM / Quadient Developer roles.
          </p>
        </motion.div>

        {/* Links grid */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {links.map((link, i) => {
            const Icon = link.icon
            return (
              <motion.a
                key={i}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="glass-card p-6 hover:border-[rgba(0,245,255,0.35)] transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[rgba(0,245,255,0.2)] flex items-center justify-center group-hover:border-[var(--neon-cyan)] transition-all">
                    <Icon size={16} className="text-[var(--neon-cyan)] opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5" style={{ fontFamily: 'var(--font-mono)' }}>
                      {link.label}
                    </div>
                    <div className="text-sm text-slate-300 group-hover:text-[var(--neon-cyan)] transition-colors">
                      {link.value}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-slate-600 group-hover:text-[var(--neon-cyan)] transition-colors" />
              </motion.a>
            )
          })}
        </div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center"
        >
          <a
            href={`mailto:${basics.email}`}
            className="inline-block px-12 py-4 bg-[var(--neon-cyan)] text-[#020408] font-black tracking-widest text-sm hover:shadow-[0_0_40px_rgba(0,245,255,0.5)] transition-all duration-300 hover:-translate-y-0.5"
            style={{ fontFamily: 'var(--font-display)', fontSize: '0.72rem' }}
          >
            SEND ME A MESSAGE
          </a>
        </motion.div>
      </div>
    </section>
  )
}
