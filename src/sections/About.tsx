import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Reveal, SectionHead } from '../components/Reveal'
import { objectives, stats } from '../content/sections'
import { site } from '../content/site'

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    const a = animate(0, value, { duration: 1.2, onUpdate: (v) => setN(Math.round(v)) })
    return () => a.stop()
  }, [seen, value])
  return <span ref={ref} className="tabular-nums">{String(n).padStart(2, '0')}{suffix}</span>
}

function Schematic() {
  const steps = ['IDEA', 'BUILD', 'DEMO']
  return (
    <svg viewBox="0 0 320 400" className="w-full max-w-sm" role="img" aria-label="Diagram: idea, then build, then demo">
      <g stroke="#262b36" fill="none">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 40} 0V400`} />)}
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M0 ${i * 40}H320`} />)}
      </g>
      <path d="M100 80H220V200H100V320H220" fill="none" stroke="#00e5ff" strokeWidth="1.5" strokeDasharray="6 6" />
      {steps.map((s, i) => {
        const x = i === 1 ? 80 : 200
        const y = [60, 180, 300][i]
        const cx = i === 1 ? 40 : x
        return (
          <g key={s} transform={`translate(${cx + (i === 1 ? 20 : -40)} ${y})`}>
            <rect width="80" height="40" fill="#08090d" stroke="#c6ff00" />
            <text x="40" y="25" textAnchor="middle" fill="#fff" fontFamily="Space Mono, monospace" fontSize="13" letterSpacing="2">{s}</text>
          </g>
        )
      })}
      <circle cx="220" cy="320" r="3" fill="#c6ff00" />
    </svg>
  )
}

export function About() {
  const e = site.event
  const info = [['Who can join', e.participation], ['Team size', e.teamSize], ['Entry fee', e.fee], ['Venue', e.venue]]
  return (
    <section id="about" className="border-t border-line py-24 lg:py-36">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead label="About Brain Battle 4.0" title="Where ideas have to work">
              Brain Battle 4.0 is the ultimate hackathon experience hosted by <strong className="font-semibold text-lime">Coding Junction</strong>, where digital innovators converge to tackle real-world challenges, unleash their creativity, and push the boundaries of what’s possible through code and collaboration.
            </SectionHead>
            <Reveal delay={0.05}>
              <p className="mt-4 max-w-xl leading-relaxed text-mute">
                Open to all code warriors, data architects, and digital rebels. Whether you&apos;re a seasoned hacker or a fresh recruit to the resistance, this event will challenge you to think beyond the system and build something that breaks the rules.
              </p>
            </Reveal>
            <ol className="mt-12 border-t border-line">
              {objectives.map((o, i) => (
                <li key={o.title} className="border-b border-line">
                  <Reveal delay={i * 0.08} className="grid gap-2 py-6 sm:grid-cols-[4rem_1fr]">
                    <span className="font-tech text-lime">0{i + 1}</span>
                    <div><h3 className="text-xl font-bold">{o.title}</h3><p className="mt-2 text-mute">{o.text}</p></div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex justify-center lg:col-span-5 lg:justify-end lg:pt-24"><Reveal className="w-full max-w-sm"><Schematic /></Reveal></div>
        </div>

        <dl className="mt-20 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-12">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink p-6 lg:col-span-3">
              <dd className="font-head text-7xl font-bold text-lime"><Counter value={s.value} suffix={s.suffix} /></dd>
              <dt className="mt-3 font-tech text-xs uppercase tracking-[.16em] text-mute">{s.label}</dt>
            </div>
          ))}
          <div className="bg-coal p-6 sm:col-span-2 lg:col-span-6">
            <h3 className="label">{site.organizer ? `Participation · Organized by ${site.organizer}` : 'Participation'}</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {info.map(([k, v]) => (
                <div key={k}><div className="text-sm text-mute">{k}</div><div className="font-head font-medium">{v || 'To be announced'}</div></div>
              ))}
            </div>
          </div>
        </dl>
      </div>
    </section>
  )
}
