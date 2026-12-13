import { ContactForm } from '../components/Forms'
import { SectionHead } from '../components/Reveal'
import { ContactLinks } from '../components/Footer'
import { site } from '../content/site'

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead label={site.organizer ? `Contact ${site.organizer}` : 'Contact'} title="Ask the organizers">Questions for {site.organizer || 'the organizers'} about entry, teams or sponsorship go here.</SectionHead>
          <div className="mt-8"><ContactLinks /></div>
        </div>
        <div className="lg:col-span-7"><ContactForm /></div>
      </div>
    </section>
  )
}
