'use client'
import { useState } from 'react'
import Splash from './components/Splash'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Education from './sections/Education'
import Contact from './sections/Contact'

export default function Home() {
  const [splashDone, setSplashDone] = useState(false)

  return (
    <main className="relative min-h-screen bg-[var(--void-950)]">
      <Splash onComplete={() => setSplashDone(true)} />

      {splashDone && (
        <>
          <Navigation />
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
          <Footer />
        </>
      )}
    </main>
  )
}
