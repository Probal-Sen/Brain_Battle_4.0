import { canSend, formsReady, useSiteForm, type Status } from '../lib/useForm'

function Field({ id, name, label, error, type = 'text', area, autoComplete }: { id: string; name: string; label: string; error?: string; type?: string; area?: boolean; autoComplete?: string }) {
  const props = { id, name, className: 'field', autoComplete, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-err` : undefined, maxLength: area ? 2000 : 200 }
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-tech text-xs uppercase tracking-[.16em] text-mute">{label}</label>
      {area ? <textarea {...props} rows={5} /> : <input {...props} type={type} />}
      {error && <p id={`${id}-err`} className="mt-2 text-sm text-[#ff8a8a]">{error}</p>}
    </div>
  )
}

const Trap = () => <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

function Feedback({ status, success }: { status: Status; success: string }) {
  return (
    <div aria-live="polite">
      {status === 'success' && <p className="border-l-2 border-lime pl-3 text-lime">{success}</p>}
      {status === 'mail' && <p className="border-l-2 border-cyan pl-3 text-cyan">Your email app should now be open. Press send there to finish.</p>}
      {status === 'error' && <p className="border-l-2 border-[#ff8a8a] pl-3 text-[#ff8a8a]">That did not go through. Check your connection and try again.</p>}
      {!canSend && <p className="text-sm text-mute">This form opens soon.</p>}
    </div>
  )
}

export function NotifyForm() {
  const { status, errors, onSubmit } = useSiteForm('Brain Battle 4.0: notify me')
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Field id="notify-email" name="email" type="email" autoComplete="email" label="Email for updates" error={errors.email} />
      <Trap />
      <button className="btn btn-lime w-full" disabled={!canSend || status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Notify me'}</button>
      <p className="text-xs text-mute">Used only for event updates. See our <a href="/privacy.html" className="underline">privacy policy</a>.</p>
      <Feedback status={status} success="You are on the list. We will email you with updates." />
    </form>
  )
}

export function ContactForm() {
  const { status, errors, onSubmit } = useSiteForm('Brain Battle 4.0: website message')
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" name="name" autoComplete="name" label="Name" error={errors.name} />
        <Field id="email" name="email" type="email" autoComplete="email" label="Email" error={errors.email} />
      </div>
      <Field id="message" name="message" label="Message" area error={errors.message} />
      <Trap />
      <button className="btn btn-lime w-full sm:w-auto" disabled={!canSend || status === 'sending'}>
        {status === 'sending' ? 'Sending...' : formsReady || !canSend ? 'Send message' : 'Open in email app'}
      </button>
      <Feedback status={status} success="Message sent. The organizers will reply by email." />
    </form>
  )
}
