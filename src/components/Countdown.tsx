import { useEffect, useState } from 'react'
import { site } from '../content/site'

export function Countdown() {
  const target = Date.parse(site.event.start)
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    if (Number.isNaN(target)) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [target])

  const left = Math.max(0, target - now)
  const known = !Number.isNaN(target)
  if (known && left === 0) return <p className="font-tech text-lime">The hackathon has started.</p>
  const s = Math.floor(left / 1000)
  const parts = [
    ['Days', Math.floor(s / 86400)],
    ['Hours', Math.floor(s / 3600) % 24],
    ['Mins', Math.floor(s / 60) % 60],
    ['Secs', s % 60],
  ] as const

  return (
    <div role="timer" aria-label={known ? 'Time left until the hackathon begins' : 'Event date to be announced'}>
      <div className="grid w-full max-w-md grid-cols-4 border border-line bg-ink/70">
        {parts.map(([label, v]) => (
          <div key={label} className="border-r border-line px-2 py-3 last:border-r-0">
            <div className="font-tech text-2xl font-bold tabular-nums sm:text-3xl">{known ? String(v).padStart(2, '0') : '--'}</div>
            <div className="mt-1 font-tech text-[.62rem] uppercase tracking-[.2em] text-mute">{label}</div>
          </div>
        ))}
      </div>
      {!known && <p className="mt-2 font-tech text-xs text-mute">Countdown starts once the event date is announced.</p>}
    </div>
  )
}
