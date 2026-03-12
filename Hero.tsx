'use client'
import { motion } from 'framer-motion'
import { ArrowDown, ExternalLink, Mail, Linkedin, Globe } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center mesh-grid overflow-hidden"
    >
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--neon-cyan), transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-8 blur-[100px]"
        style={{ background: 'radial-gradient(circle, var(--neon-purple), transparent)' }} />

      {/* Orbital rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="orbital w-[600px] h-[600px] opacity-20" />
        <div className="orbital-2 absolute w-[800px] h-[800px] opacity-10" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <div className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse-glow" />
          <span className="text-xs tracking-[0.3em] text-slate-400 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: 'easeOut' }}
          className="text-6xl sm:text-8xl md:text-[10rem] font-black leading-none tracking-tight mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="neon-gradient">ANKIT</span>
          <br />
          <span className="text-white opacity-90">SINGH</span>
        </motion.h1>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mb-3"
        >
          <div className="w-24 h-px hero-line mx-auto mb-4" />
          <p
            className="text-sm md:text-base tracking-[0.35em] text-slate-400 uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Junior CCM Engineer · 3× Quadient Certified
          </p>
        </motion.div>

        {/* Roles row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-3 mt-6 mb-10"
        >
          {['Software Engineer', 'Full-Stack Developer', 'AI/ML Engineer', 'Quadient Developer'].map((role, i) => (
            <span key={i} className="tech-badge">{role}</span>
          ))}
        </motion.div>

        {/* Location & contact quick */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-12"
        >
          <span className="text-xs text-slate-500 tracking-wider" style={{ fontFamily: 'var(--font-mono)' }}>
            📍 Lucknow, India
          </span>
          <a
            href="mailto:ankitsingh20114@gmail.com"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-[var(--neon-cyan)] transition-colors"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Mail size={12} />
            ankitsingh20114@gmail.com
          </a>
          <a
            href="tel:8004201404"
            className="text-xs text-slate-400 hover:text-[var(--neon-cyan)] transition-colors"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            +91 8004201404
          </a>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#experience"
            className="px-8 py-3 bg-[var(--neon-cyan)] text-[#020408] text-sm font-bold tracking-widest hover:shadow-[0_0_30px_rgba(0,245,255,0.4)] transition-all duration-300"
            style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem' }}
          >
            VIEW EXPERIENCE
          </a>
          <a
            href="https://www.linkedin.com/in/ankitsingh-it"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-[rgba(0,245,255,0.3)] text-[var(--neon-cyan)] text-xs tracking-widest hover:bg-[rgba(0,245,255,0.08)] transition-all"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Linkedin size={13} /> LINKEDIN
          </a>
          <a
            href="https://bhadauriaankit.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-[rgba(255,255,255,0.1)] text-slate-400 text-xs tracking-widest hover:border-[rgba(0,245,255,0.3)] hover:text-[var(--neon-cyan)] transition-all"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Globe size={13} /> GitHub
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] text-slate-600 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} className="text-[var(--neon-cyan)] opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
