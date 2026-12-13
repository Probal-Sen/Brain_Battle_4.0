import { ArrowUpRight, Bell } from 'lucide-react'
import { site } from '../content/site'

/** Links to the real form. Until a URL is set, it offers a notification instead of pretending. */
export function RegisterButton({ className = '' }: { className?: string }) {
  return site.registrationUrl ? (
    <a href={site.registrationUrl} target="_blank" rel="noopener noreferrer" className={`btn btn-lime ${className}`}>
      Register now <ArrowUpRight size={18} />
    </a>
  ) : (
    <a href="#announcement" className={`btn btn-lime ${className}`}>
      Get registration alert <Bell size={17} />
    </a>
  )
}
