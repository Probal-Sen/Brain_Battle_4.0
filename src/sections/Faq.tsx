import { Plus } from 'lucide-react'
import { useState } from 'react'
import { SectionHead } from '../components/Reveal'
import { faqs } from '../content/sections'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="border-t border-line bg-coal py-24 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHead label="FAQ" title="Before you ask" /></div>
        <div className="border-t border-line lg:col-span-8">
          {faqs.map((f, i) => (
            <div key={f.q} className="border-b border-line">
              <h3>
                <button type="button" id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-bold">
                  {f.q}<Plus className={`shrink-0 text-lime transition-transform ${open === i ? 'rotate-45' : ''}`} />
                </button>
              </h3>
              <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className={`grid transition-[grid-template-rows,visibility] duration-300 ${open === i ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
                <div className="overflow-hidden"><p className="max-w-xl pb-6 leading-relaxed text-mute">{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
