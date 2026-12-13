import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Countdown } from '../components/Countdown'
import { RegisterButton } from '../components/RegisterButton'
import { site } from '../content/site'

const Scene3D = lazy(() => import('../components/Scene3D'))

/** If WebGL or the 3D download fails, the hero still works without it. */
class SafeScene extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

const hasWebGL = () => {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.1 + i * 0.09, duration: 0.6 },
})

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(true)
  const [webgl] = useState(hasWebGL)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section id="home" ref={ref} className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" aria-hidden />
      <div className="absolute inset-0" aria-hidden>
        {webgl && (
          <SafeScene>
            <Suspense fallback={null}>
              <Scene3D active={visible} still={still} />
            </Suspense>
          </SafeScene>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink from-35% via-ink/70 via-55% to-transparent lg:bg-linear-to-r lg:from-ink lg:from-20% lg:via-ink/60 lg:via-45%" aria-hidden />

      <div className="wrap relative flex flex-1 flex-col justify-end pt-24 pb-10 lg:justify-center">
        <motion.a {...rise(0)} href="#announcement" className="mb-6 inline-flex w-fit max-w-full items-center gap-3 border border-line bg-ink/80 px-3 py-2 font-tech text-[.7rem] uppercase tracking-[.14em] hover:border-lime">
          <span className="pulse shrink-0" />
          <span>Upcoming: {site.name}. {site.status}</span>
          <ArrowRight size={14} className="shrink-0" />
        </motion.a>
        {site.organizer && (
          <motion.p {...rise(1)} className="mb-3 font-tech text-xs uppercase tracking-[.22em] text-cyan">
            Organized by <span className="text-lime">{site.organizer}</span>
          </motion.p>
        )}
        <motion.h1 {...rise(1)} className="text-[clamp(3.4rem,17vw,9.5rem)] font-bold uppercase leading-[.82] tracking-[-.045em] lg:text-[clamp(5rem,10vw,9.5rem)]">
          Brain<br />Battle <span className="text-lime">4.0</span>
        </motion.h1>
        <motion.p {...rise(2)} className="mt-6 font-head text-lg font-medium uppercase tracking-[.1em] sm:text-2xl">{site.tagline}</motion.p>
        <motion.p {...rise(3)} className="mt-4 max-w-md leading-relaxed text-mute">{site.intro}</motion.p>
        <motion.div {...rise(4)} className="mt-7 flex flex-col gap-3 sm:flex-row">
          <RegisterButton />
          <a href="#about" className="btn btn-line">About the event</a>
        </motion.div>
        <motion.div {...rise(5)} className="mt-8"><Countdown /></motion.div>
      </div>
      <a href="#about" className="absolute right-10 bottom-8 hidden flex-col items-center gap-3 lg:flex" aria-label="Scroll to About">
        <span className="font-tech text-[.65rem] uppercase tracking-[.3em] text-mute">Scroll</span>
        <span className="scroll-cue" />
      </a>
    </section>
  )
}
