import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { SectionHead } from '../components/Reveal'
import { editions, type Edition } from '../content/sections'

/** Drawn cover used until real event photos are added. */
function Cover({ i }: { i: number }) {
  const c = i === 1 ? '#00e5ff' : '#c6ff00'
  return (
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden>
      <rect width="600" height="600" fill="#11141b" />
      <g fill="none" stroke={c} strokeOpacity=".5">
        {i === 0 && Array.from({ length: 14 }, (_, k) => <rect key={k} x={300 - k * 26} y={260 - k * 26} width={k * 52} height={k * 52} transform={`rotate(${k * 6} 300 260)`} />)}
        {i === 1 && Array.from({ length: 16 }, (_, k) => <circle key={k} cx={240 + k * 8} cy="260" r={14 + k * 20} />)}
        {i === 2 && Array.from({ length: 18 }, (_, k) => <path key={k} d={`M${-100 + k * 45} 600L300 ${40 + k * 4}L${700 - k * 45} 600`} />)}
      </g>
    </svg>
  )
}

function Panel({ e, i, open, onOpen }: { e: Edition; i: number; open: boolean; onOpen: () => void }) {
  const [activePhoto, setActivePhoto] = useState(0)
  const photo = e.photos[activePhoto] ?? e.photos[0]
  const hasGallery = e.photos.length > 1
  const step = (dir: -1 | 1) => setActivePhoto((idx) => (idx + dir + e.photos.length) % e.photos.length)
  const list = (title: string, items: string[]) =>
    items.length > 0 && (
      <div className="mt-3"><h4 className="label">{title}</h4><ul className="mt-1 text-sm">{items.map((x) => <li key={x}>{x}</li>)}</ul></div>
    )
  return (
    // the unclipped outer element is what gets observed; a fully clipped element never counts as visible
    <motion.article
      initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.1 }}
      onMouseEnter={onOpen}
      className={`group relative flex min-h-[30rem] flex-col justify-between overflow-hidden border border-line transition-[flex-grow] duration-500 lg:min-h-[36rem] lg:basis-0 ${open ? 'lg:grow-[2.6]' : 'lg:grow'}`}
    >
      <motion.div className="absolute inset-0" variants={{ hidden: { clipPath: 'inset(0 0 100% 0)' }, shown: { clipPath: 'inset(0 0 0% 0)' } }} transition={{ duration: 0.8, delay: i * 0.12 }}>
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
          {photo ? <img key={photo.src} src={photo.src} alt={photo.alt} decoding="async" className="size-full object-cover object-top" /> : <Cover i={i} />}
        </div>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink from-25% via-ink/60 to-transparent" />
      <span className={`pointer-events-none absolute top-4 left-5 font-head text-8xl font-bold transition-colors duration-500 ${open ? 'text-lime' : 'text-white max-lg:text-lime'}`} aria-hidden>{e.number}</span>
      {hasGallery && (
        <div className={`relative z-10 flex items-center justify-end gap-1.5 p-4 transition-opacity duration-300 ${open ? 'opacity-100' : 'lg:pointer-events-none lg:opacity-0'}`}>
          <span className="mr-1 border border-line bg-ink/85 px-2 py-1 font-tech text-[.68rem] tracking-[.14em] text-mute">
            {String(activePhoto + 1).padStart(2, '0')} / {String(e.photos.length).padStart(2, '0')}
          </span>
          <button type="button" onClick={() => step(-1)} aria-label={`Previous ${e.name} photo`} className="grid size-8 place-items-center border border-line bg-ink/85 text-white hover:border-lime hover:text-lime">
            <ChevronLeft size={16} />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={`Next ${e.name} photo`} className="grid size-8 place-items-center border border-line bg-ink/85 text-white hover:border-lime hover:text-lime">
            <ChevronRight size={16} />
          </button>
        </div>
      )}
      <div className="mt-auto p-6">
        <h3 className="text-2xl font-bold uppercase">
          <button type="button" onClick={onOpen} onFocus={onOpen} aria-expanded={open} className="text-left uppercase after:absolute after:inset-0">{e.name}</button>
        </h3>
        <div className={`mt-3 max-w-md transition-opacity duration-500 ${open ? '' : 'lg:invisible lg:opacity-0'}`}>
          <p className="text-[#c3c8d0]">{e.summary}</p>
          {list('Project showcase', e.projects)}
          {list('Winning teams', e.winners)}
          {e.photos.length === 0 && <p className="mt-4 font-tech text-xs uppercase tracking-[.14em] text-mute">Photos and results coming soon</p>}
          {hasGallery && (
            <div className="relative z-10 mt-4 grid max-w-xs grid-cols-3 gap-2">
              {e.photos.map((p, idx) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setActivePhoto(idx)}
                  aria-label={`View photo ${idx + 1} of ${e.name}`}
                  aria-pressed={activePhoto === idx}
                  className={`overflow-hidden border transition-colors ${activePhoto === idx ? 'border-lime' : 'border-line opacity-70 hover:border-cyan hover:opacity-100'}`}
                >
                  <img src={p.src} alt={p.alt} decoding="async" className="aspect-[4/3] w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export function Highlights() {
  const [open, setOpen] = useState(0)
  return (
    <section id="highlights" className="border-t border-line bg-coal py-24 lg:py-36">
      <div className="wrap">
        <SectionHead label="Previous editions" title="Three rounds before this one">A record of the earlier Brain Battle events.</SectionHead>
        <div className="mt-14 flex flex-col gap-3 lg:flex-row">
          {editions.map((e, i) => <Panel key={e.number} e={e} i={i} open={open === i} onOpen={() => setOpen(i)} />)}
        </div>
      </div>
    </section>
  )
}
