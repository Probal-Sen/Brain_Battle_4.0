import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { nav } from '../content/sections'
import { Logo } from './Logo'

export function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40)
      let current = 'home'
      for (const { id } of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    document.documentElement.style.overflowY = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
      document.documentElement.style.overflowY = ''
    }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid || open ? 'border-line bg-ink/95' : 'border-transparent'}`}>
      <div className="wrap flex h-[72px] items-center justify-between">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}
              className={`relative py-2 font-tech text-xs uppercase tracking-[.16em] transition-colors hover:text-white ${active === n.id ? 'text-white' : 'text-mute'}`}>
              {n.label}
              {active === n.id && <motion.span layoutId="active" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-lime" />}
            </a>
          ))}
          <a href="#register" className="btn btn-lime !min-h-10 !px-4 !py-2 !text-xs">Register now</a>
        </nav>
        <button type="button" className="grid size-11 place-items-center border border-line lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-ink lg:hidden">
            <ul className="wrap py-4">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`flex items-baseline gap-4 border-b border-line py-4 font-head text-2xl font-bold uppercase ${active === n.id ? 'text-lime' : ''}`}>
                    <span className="font-tech text-xs text-mute">0{i + 1}</span>{n.label}
                  </a>
                </motion.li>
              ))}
              <li><a href="#register" onClick={() => setOpen(false)} className="btn btn-lime mt-6 w-full">Register now</a></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
