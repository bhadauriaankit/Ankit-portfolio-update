'use client'
import { Terminal } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[rgba(0,245,255,0.06)]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Terminal size={12} className="text-[var(--neon-cyan)]" />
          <span className="text-xs text-slate-600 tracking-wider" style={{ fontFamily: 'var(--font-mono)' }}>
            ANKIT SINGH © 2025
          </span>
        </div>
        <div className="text-xs text-slate-700 tracking-wider" style={{ fontFamily: 'var(--font-mono)' }}>
          Lucknow, Uttar Pradesh, India
        </div>
        <div className="flex gap-6">
          <a
            href="https://www.linkedin.com/in/ankitsingh-it"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-600 hover:text-[var(--neon-cyan)] transition-colors tracking-wider"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            LINKEDIN
          </a>
          <a
            href="https://github.com/bhadauriaankit"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-600 hover:text-[var(--neon-cyan)] transition-colors tracking-wider"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Github
          </a>
          <a
            href="mailto:ankitsingh20114@gmail.com"
            className="text-xs text-slate-600 hover:text-[var(--neon-cyan)] transition-colors tracking-wider"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            EMAIL
          </a>
        </div>
      </div>
    </footer>
  )
}
