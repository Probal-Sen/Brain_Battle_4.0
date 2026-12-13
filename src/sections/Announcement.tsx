import { Countdown } from '../components/Countdown'
import { NotifyForm } from '../components/Forms'
import { Reveal, SectionHead } from '../components/Reveal'
import { site } from '../content/site'

export function Announcement() {
  const e = site.event
  const rows = [
    ...(site.organizer ? [['Organized by', site.organizer]] : []),
    ['Event date', e.date],
    ['Registration opens', e.registrationOpens],
    ['Venue', e.venue],
    ['Participation', e.participation],
  ]
  return (
    <section id="announcement" className="border-t border-line">
      <div className="strip-border" aria-hidden />
      <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <p className="mb-5 flex items-center gap-3 font-tech text-xs uppercase tracking-[.2em] text-lime"><span className="pulse" />{site.status}</p>
          <SectionHead label="Announcement" title="4.0 is next" />
          <dl className="mt-8 border-t border-line">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[13rem_1fr]">
                <dt className="font-tech text-xs uppercase tracking-[.16em] text-mute">{k}</dt>
                <dd className="font-head font-medium">{v || 'To be announced'}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8"><Countdown /></div>
        </div>
        <Reveal className="self-center border border-line bg-coal p-6 sm:p-8 lg:col-span-5">
          <h3 className="mb-6 text-2xl font-bold uppercase">Hear it first</h3>
          <NotifyForm />
        </Reveal>
      </div>
      <div className="strip-border" aria-hidden />
    </section>
  )
}
