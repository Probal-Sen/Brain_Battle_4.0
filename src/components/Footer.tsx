import { nav } from '../content/sections'
import { site } from '../content/site'
import { Logo } from './Logo'

export function ContactLinks() {
  const { email, phone, address } = site.contact
  return (
    <ul className="space-y-2">
      {email && <li><a className="break-all hover:text-lime" href={`mailto:${email}`}>{email}</a></li>}
      {phone && <li><a className="hover:text-lime" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a></li>}
      {address && <li className="text-mute">{address}</li>}
    </ul>
  )
}

export function Footer() {
  const socials = Object.entries(site.socials).filter(([, url]) => url)
  const { email, phone, address } = site.contact
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="grid-bg grid-drift absolute inset-0 opacity-25" aria-hidden />
      <div className="wrap relative grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-mute">{site.tagline}</p>
          {site.organizer && <p className="mt-4 font-tech text-xs uppercase tracking-[.16em] text-mute">Organized by <span className="text-lime">{site.organizer}</span></p>}
        </div>
        <nav aria-label="Footer">
          <h2 className="label">Explore</h2>
          <ul className="mt-3 text-sm">
            {[...nav.slice(1), { id: 'register', label: 'Register' }].map((n) => <li key={n.id}><a href={`#${n.id}`} className="inline-block py-1.5 hover:text-lime">{n.label}</a></li>)}
          </ul>
        </nav>
        <div className="text-sm">
          <h2 className="label">{site.organizer ? `${site.organizer} · Contact` : 'Contact'}</h2>
          <div className="mt-4">{email || phone || address ? <ContactLinks /> : <a href="#contact" className="hover:text-lime">Send a message</a>}</div>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-4">{socials.map(([k, url]) => <li key={k}><a href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-cyan">{k}</a></li>)}</ul>
          )}
        </div>
      </div>
      <div className="relative border-t border-line">
        <div className="wrap flex flex-col gap-3 py-6 font-tech text-xs text-mute sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.organizer || site.name}. All rights reserved.</p>
          <p className="flex gap-6"><a href="/privacy.html" className="hover:text-white">Privacy policy</a><a href="/terms.html" className="hover:text-white">Terms and conditions</a></p>
        </div>
      </div>
    </footer>
  )
}
