import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { site } from '../content/site'

export function Register() {
  const url = site.registrationUrl
  return (
    <section id="register" className="bg-lime py-20 text-ink lg:py-28">
      <Reveal className="wrap grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="font-tech text-xs font-bold uppercase tracking-[.2em]">Status: {site.status}</p>
          <h2 className="h2 mt-5">Ready to challenge your limits?</h2>
          <p className="mt-6 max-w-lg font-medium">Get your team together and put your idea to the test. Team size: {site.event.teamSize || 'to be announced'}.</p>
        </div>
        <div className="lg:col-span-4">
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn w-full !min-h-20 border-ink !text-lg hover:bg-ink hover:text-lime">Register now <ArrowUpRight /></a>
          ) : (
            <a href="#announcement" className="btn w-full !min-h-20 border-ink hover:bg-ink hover:text-lime">Get registration alert</a>
          )}
          <p className="mt-3 font-tech text-xs">{url ? 'Opens the official registration form in a new tab.' : 'The registration form link will appear here when it opens.'}</p>
        </div>
      </Reveal>
    </section>
  )
}
