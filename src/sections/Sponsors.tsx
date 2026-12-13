import { SectionHead } from '../components/Reveal'
import { sponsorTiers } from '../content/sections'

export function Sponsors() {
  return (
    <section id="sponsors" className="py-24 lg:py-32">
      <div className="wrap">
        <SectionHead label="Sponsors and partners" title="Back the builders">Interested in supporting Brain Battle 4.0? <a href="#contact" className="text-cyan underline">Write to the organizers</a>.</SectionHead>
        <div className="mt-12 border-t border-line">
          {sponsorTiers.map((t) => (
            <div key={t.title} className="grid gap-4 border-b border-line py-8 md:grid-cols-[16rem_1fr] md:items-center">
              <h3 className="font-tech text-xs uppercase tracking-[.18em] text-mute">{t.title}</h3>
              {t.sponsors.length ? (
                <ul className="flex flex-wrap items-center gap-10">
                  {t.sponsors.map((s) => (
                    <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer"><img src={s.logo} alt={s.name} loading="lazy" className="h-10 w-auto max-w-40 object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" /></a></li>
                  ))}
                </ul>
              ) : <p className="font-head text-lg">To be announced</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
