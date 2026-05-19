import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'

import Navbar from './components/Navbar'
import LoadingScreen from './components/LoadingScreen'
import ScrollToTop from './components/ScrollToTop'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import ParticlesBg from './components/ParticlesBg'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Languages from './sections/Languages'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    if (isDark) {
      html.classList.remove('light')
    } else {
      html.classList.add('light')
    }
  }, [isDark])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <div className={`relative min-h-screen ${isDark ? 'bg-[#020617]' : 'bg-[#f0f9ff]'}`}>
          <ParticlesBg />
          <Navbar isDark={isDark} onToggleTheme={() => setIsDark(d => !d)} />

          <main>
            <Hero isDark={isDark} />
            <About isDark={isDark} />
            <Skills isDark={isDark} />
            <Experience isDark={isDark} />
            <Education isDark={isDark} />
            <Languages isDark={isDark} />
            <Contact isDark={isDark} />
          </main>

          <Footer isDark={isDark} />
          <ScrollToTop />
          <FloatingWhatsApp />
        </div>
      )}
    </>
  )
}
