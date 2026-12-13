import { useState } from 'react'
import { site } from '../content/site'
import { loadAnalytics, readConsent, saveConsent } from '../lib/analytics'

/** Shown only when a Google Analytics ID is set. Analytics loads only after "Allow". */
export function Consent() {
  const [show, setShow] = useState(() => Boolean(site.analyticsId) && readConsent() === null)
  if (!show) return null
  const choose = (ok: boolean) => {
    saveConsent(ok)
    if (ok) loadAnalytics()
    setShow(false)
  }
  return (
    <div role="region" aria-label="Analytics consent" className="fixed inset-x-3 bottom-3 z-[55] border border-line bg-coal p-4 sm:left-auto sm:max-w-sm">
      <p className="text-sm">We use Google Analytics to count visits. Allow it? <a href="/privacy.html" className="underline">Privacy policy</a></p>
      <div className="mt-3 flex gap-2">
        <button type="button" className="btn btn-lime !min-h-10 flex-1 !py-2" onClick={() => choose(true)}>Allow</button>
        <button type="button" className="btn btn-line !min-h-10 flex-1 !py-2" onClick={() => choose(false)}>Decline</button>
      </div>
    </div>
  )
}
