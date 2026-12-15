'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useActionState } from 'react'
import { submitContact, type ContactState } from '@/app/(frontend)/contact/actions'

const field =
  'w-full rounded-2xl border border-line bg-card px-4 py-3.5 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/15'

export default function ContactForm({ interests }: { interests: string[] }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, null)

  return (
    <AnimatePresence mode="wait">
      {state?.ok ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card grid min-h-[420px] place-items-center p-10 text-center"
        >
          <div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
              className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-2 text-white"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12l5 5L20 7" /></svg>
            </motion.div>
            <p className="text-2xl font-semibold tracking-tight">Message sent</p>
            <p className="lead mt-2">{state.message}</p>
          </div>
        </motion.div>
      ) : (
        <motion.form key="form" action={action} exit={{ opacity: 0, y: -10 }} className="card space-y-4 p-6 sm:p-8">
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
          {state && !state.ok && <p className="text-sm text-rose-500">{state.message}</p>}
          <button className="btn-primary w-full sm:w-auto" disabled={pending}>
            {pending ? 'Sending…' : 'Send message'}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
