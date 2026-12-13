import { site } from '../content/site'

const KEY = 'bb-analytics'
declare global { interface Window { dataLayer: unknown[] } }

export const readConsent = () => { try { return localStorage.getItem(KEY) } catch { return null } }
export const saveConsent = (ok: boolean) => { try { localStorage.setItem(KEY, ok ? 'yes' : 'no') } catch { /* storage blocked */ } }

export function loadAnalytics() {
  if (!site.analyticsId) return
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  // gtag requires the arguments object itself
  function gtag(..._args: unknown[]) { window.dataLayer.push(arguments) }
  gtag('js', new Date())
  gtag('config', site.analyticsId)
}
