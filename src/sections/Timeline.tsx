import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { SectionHead } from '../components/Reveal'
import { timeline } from '../content/sections'

gsap.registerPlugin(ScrollTrigger)

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scrollTrigger = { trigger: ref.current, start: 'top 75%', end: 'bottom 55%', scrub: 0.4 }
      gsap.fromTo('.tl-fill', { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger })
      gsap.from('.tl-item', { opacity: 0.25, stagger: 0.15, ease: 'none', scrollTrigger: { ...scrollTrigger } })
    }, ref)
    return () => mm.revert()
  }, [])

  return (
    <section id="timeline" className="py-24 lg:py-36">
      <div className="wrap">
        <SectionHead label="Events scheduled" title="Brain Battle 4.0 is back">
          Join us at UIT Burdwan for a thrilling hackathon where innovation meets intensity. Compete, collaborate, and code your way to glory. Exciting prizes, real-world challenges, and a platform to unleash your creativity - all in one epic tech showdown.
        </SectionHead>
        <p className="mt-3 font-tech text-xs uppercase tracking-[.16em] text-lime">Hack the future. Win the battle.</p>
        <ol ref={ref} className="relative mt-16 lg:mt-20 lg:grid lg:h-[26rem] lg:grid-cols-5">
          <span aria-hidden className="absolute top-0 bottom-0 left-[5px] w-px bg-line lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full" />
          <span aria-hidden className="tl-fill absolute top-0 bottom-0 left-[5px] w-px origin-top [transform:scaleY(var(--p,1))] bg-lime lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full lg:origin-left lg:[transform:scaleX(var(--p,1))]" />
          {timeline.map((t, i) => (
            <li key={t.title} className="tl-item relative pb-10 pl-9 last:pb-0 lg:pb-0 lg:pl-0">
              <span aria-hidden className={`absolute top-1.5 left-0 size-[11px] border bg-ink lg:top-[calc(50%-5px)] ${i % 2 ? 'border-cyan' : 'border-lime'}`} />
              <div className={`lg:absolute lg:w-[155%] lg:pr-4 ${i === timeline.length - 1 ? 'lg:right-0 lg:!w-[130%] lg:pr-0 lg:text-right' : 'lg:left-0'} ${i % 2 ? 'lg:top-[calc(50%+2rem)]' : 'lg:bottom-[calc(50%+2rem)]'}`}>
                <p className="font-tech text-[.68rem] uppercase tracking-[.14em] text-mute">{t.date || 'Date to be announced'}</p>
                <h3 className="mt-2 text-lg font-bold uppercase leading-tight">{t.title}</h3>
                <p className="mt-1 text-sm text-mute">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
