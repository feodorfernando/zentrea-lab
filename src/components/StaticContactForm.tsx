'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

const field =
  'w-full rounded-2xl border border-line bg-card px-4 py-3.5 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/15'

/**
 * Contact form for the static (no-server) version of the site.
 * If NEXT_PUBLIC_FORM_ENDPOINT is set (e.g. a Formspree URL), messages are posted there.
 * Otherwise it opens the visitor's email app with the message filled in.
 */
export default function StaticContactForm({ interests, email }: { interests: string[]; email: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    if (data.website) return setState('sent') // honeypot
    if (!endpoint) {
      const body = `${data.message}\n\n— ${data.name}${data.company ? `, ${data.company}` : ''}\n${data.email}`
      const subject = `Website enquiry${data.interest ? `: ${data.interest}` : ''}`
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return setState('sent')
    }
    setState('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setState(res.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  return (
    <AnimatePresence mode="wait">
      {state === 'sent' ? (
        <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="card grid min-h-[420px] place-items-center p-10 text-center">
          <div>
            <div className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-2 text-white">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12l5 5L20 7" /></svg>
            </div>
            <p className="text-2xl font-semibold tracking-tight">{endpoint ? 'Message sent' : 'Almost there'}</p>
            <p className="lead mt-2">
              {endpoint ? 'Thanks — we usually reply within one business day.' : `Your email app should open with the message ready. If not, write to ${email}.`}
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0, y: -10 }} className="card space-y-4 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={field} name="name" placeholder="Your name" required autoComplete="name" />
            <input className={field} name="email" type="email" placeholder="Work email" required autoComplete="email" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={field} name="company" placeholder="Company" autoComplete="organization" />
            <select className={field} name="interest" defaultValue="">
              <option value="" disabled>I’m interested in…</option>
              {interests.map((i) => <option key={i}>{i}</option>)}
              <option>Something else</option>
            </select>
          </div>
          <textarea className={`${field} min-h-40 resize-y`} name="message" placeholder="Tell us about your data challenge" required />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          {state === 'error' && <p className="text-sm text-rose-500">Something went wrong. Please email {email} directly.</p>}
          <button className="btn-primary w-full sm:w-auto" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
