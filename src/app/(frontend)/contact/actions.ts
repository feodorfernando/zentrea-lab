'use server'

import { payload } from '@/lib/cms'

export type ContactState = { ok: boolean; message: string } | null

export async function submitContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const get = (k: string) => String(form.get(k) ?? '').trim()
  // Honeypot: real visitors never fill this hidden field.
  if (get('website')) return { ok: true, message: 'Thanks — we’ll be in touch.' }

  const data = {
    name: get('name'),
    email: get('email'),
    company: get('company'),
    interest: get('interest'),
    message: get('message'),
  }
  if (!data.name || !data.message || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return { ok: false, message: 'Please add your name, a valid email and a message.' }
  }
  try {
    const p = await payload()
    await p.create({ collection: 'contact-submissions', data: { ...data, status: 'new' } })
    return { ok: true, message: 'Thanks — your message is in. We usually reply within one business day.' }
  } catch {
    return { ok: false, message: 'Something went wrong. Please email us directly.' }
  }
}
