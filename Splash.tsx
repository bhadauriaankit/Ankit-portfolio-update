'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Splash({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'done'>('loading')

  const lines = [
    '> Initializing portfolio.exe...',
    '> Loading CCM modules...',
    '> Injecting Quadient SDK...',
    '> Mounting AI pipeline...',
    '> Calibrating design system...',
    '> READY.',
  ]

  const [visibleLines, setVisibleLines] = useState<string[]>([])

  useEffect(() => {
    let p = 0
    const interval = setInterval(() => {
      p += Math.random() * 18 + 8
      if (p >= 100) {
        p = 100
        setProgress(100)
        clearInterval(interval)
        setTimeout(() => setPhase('done'), 600)
        setTimeout(() => onComplete(), 1400)
        return
      }
      setProgress(Math.min(Math.round(p), 100))
    }, 140)
    return () => clearInterval(interval)
  }, [onComplete])

  useEffect(() => {
    lines.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, line])
      }, i * 260 + 100)
    })
  }, [])

  return (
    <AnimatePresence>
      {phase === 'loading' && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020408] mesh-grid"
        >
          {/* Corner decorations */}
          <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-[var(--neon-cyan)] opacity-60" />
          <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-[var(--neon-cyan)] opacity-60" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-[var(--neon-cyan)] opacity-60" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-[var(--neon-cyan)] opacity-60" />

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-12 text-center"
          >
            <div
              className="text-5xl md:text-7xl font-black tracking-[0.2em] neon-gradient mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ANKIT SINGH
            </div>
            <div
              className="text-xs tracking-[0.4em] text-slate-500 uppercase"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              CCM Engineer · Full-Stack · AI/ML
            </div>
          </motion.div>

          {/* Terminal log */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="w-full max-w-sm mx-auto px-6 mb-8"
          >
            <div
              className="text-xs space-y-1"
              style={{ fontFamily: 'var(--font-mono)', color: 'rgba(0,245,255,0.5)' }}
            >
              {visibleLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={i === visibleLines.length - 1 && progress === 100 ? 'text-[var(--neon-green)]' : ''}
                >
                  {line}
                  {i === visibleLines.length - 1 && progress < 100 && (
                    <span className="cursor-blink ml-1">_</span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Progress bar */}
          <div className="w-64 mx-auto">
            <div className="flex justify-between text-xs mb-2 text-slate-600" style={{ fontFamily: 'var(--font-mono)' }}>
              <span>LOADING</span>
              <span className="text-[var(--neon-cyan)]">{progress}%</span>
            </div>
            <div className="w-full h-[2px] bg-[rgba(0,245,255,0.1)] relative overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-blue)]"
                style={{ width: `${progress}%` }}
                transition={{ type: 'spring', stiffness: 120 }}
              />
              <div
                className="absolute top-0 right-0 w-2 h-full"
                style={{
                  background: 'var(--neon-cyan)',
                  boxShadow: '0 0 8px var(--neon-cyan)',
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
