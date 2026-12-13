import { MotionConfig } from 'framer-motion'
import { ReactLenis } from 'lenis/react'
import { useEffect, useState } from 'react'
import { Consent } from './components/Consent'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { loadAnalytics, readConsent } from './lib/analytics'
import { About } from './sections/About'
import { Announcement } from './sections/Announcement'
import { Contact } from './sections/Contact'
import { Faq } from './sections/Faq'
import { Hero } from './sections/Hero'
import { Highlights } from './sections/Highlights'
import { Register } from './sections/Register'
import { Sponsors } from './sections/Sponsors'
import { Timeline } from './sections/Timeline'

export default function App() {
  const [smooth] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    document.getElementById('loader')?.classList.add('done')
    if (readConsent() === 'yes') loadAnalytics()
    // honour links such as /#faq, since sections render after the page loads
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      {smooth && <ReactLenis root options={{ anchors: true, lerp: 0.12 }} />}
      <a href="#about" className="sr-only z-[70] bg-lime p-3 text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Announcement />
        <Timeline />
        <Register />
        <Sponsors />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Consent />
    </MotionConfig>
  )
}
