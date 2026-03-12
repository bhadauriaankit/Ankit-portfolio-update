'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Terminal } from 'lucide-react'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-card border-b border-[rgba(0,245,255,0.1)]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-8 h-8 border border-[var(--neon-cyan)] flex items-center justify-center group-hover:glow-cyan transition-all">
              <Terminal size={14} className="text-[var(--neon-cyan)]" />
            </div>
            <span
              className="font-display text-sm tracking-widest text-[var(--neon-cyan)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              AS
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActive(item.href)}
                className={`text-xs tracking-widest uppercase transition-all duration-200 hover:text-[var(--neon-cyan)] ${
                  active === item.href ? 'text-[var(--neon-cyan)]' : 'text-slate-400'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="mailto:ankitsingh20114@gmail.com"
            className="hidden md:flex items-center gap-2 px-4 py-2 border border-[var(--neon-cyan)] text-[var(--neon-cyan)] text-xs tracking-wider hover:bg-[rgba(0,245,255,0.08)] transition-all"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            HIRE ME
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[var(--neon-cyan)] p-1"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 glass-card pt-20 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 mt-10">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-2xl font-display text-slate-300 hover:text-[var(--neon-cyan)] transition-colors border-b border-[rgba(0,245,255,0.1)] pb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="mailto:ankitsingh20114@gmail.com"
                className="mt-4 text-center py-3 border border-[var(--neon-cyan)] text-[var(--neon-cyan)] tracking-widest text-sm"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                HIRE ME
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
