import { useState, type FormEvent } from 'react'
import { site } from '../content/site'

export type Status = 'idle' | 'sending' | 'success' | 'error' | 'mail'
const rules: Record<string, (v: string) => string> = {
  name: (v) => (v ? '' : 'Enter your name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address, like name@domain.com.'),
  message: (v) => (v.length >= 10 ? '' : 'Write at least 10 characters.'),
}

export const formsReady = Boolean(site.forms.endpoint)
export const canSend = formsReady || Boolean(site.contact.email)

export function useSiteForm(subject: string) {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]))
    const found: Record<string, string> = {}
    for (const [k, v] of Object.entries(data)) {
      const message = rules[k]?.(v)
      if (message) found[k] = message
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      ;(form.elements.namedItem(first) as HTMLElement).focus()
      return
    }
    if (data.company) return // spam trap
    delete data.company

    if (!formsReady) {
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n')
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.forms.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, subject, ...(site.forms.accessKey && { access_key: site.forms.accessKey }) }),
        signal: AbortSignal.timeout(15000),
      })
      const reply = await res.json().catch(() => ({}))
      if (!res.ok || reply.success === false) throw new Error('rejected')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }
  return { status, errors, onSubmit }
}
