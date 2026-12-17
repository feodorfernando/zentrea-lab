import Arc from '@/components/Arc'
import ContactForm from '@/components/ContactForm'
import Icon from '@/components/Icon'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import StaticContactForm from '@/components/StaticContactForm'
import { getSettings, getSolutions, isStatic } from '@/lib/cms'

export const metadata = { title: 'Contact Us' }

const steps = [
  'We reply within one business day.',
  'A 30-minute call with a senior expert to understand your goals.',
  'A clear proposal: scope, timeline and outcomes.',
]

export default async function ContactPage() {
  const [settings, solutions] = await Promise.all([getSettings(), getSolutions()])
  const interests = solutions.map((s) => s.title)
  return (
    <>
      <PageHeader eyebrow="Contact Us" title="Let’s talk *data.*" lead="Tell us a little about your goals. A senior engineer, not a sales bot, will reply." />
      <section className="container-x pb-28">
        <div className="grid overflow-hidden rounded-lg border border-line lg:grid-cols-[1fr_1.5fr]">
          <Reveal className="band p-8 sm:p-12">
            <Arc className="-bottom-[470px] -left-[380px] size-[620px] opacity-50" />
            <div className="relative space-y-8">
              <div>
                <p className="eyebrow mb-2">Get in touch</p>
                <h2 className="text-2xl font-bold">Contact our experts</h2>
              </div>
              {settings.email && (
                <a href={`mailto:${settings.email}`} className="flex items-start gap-4 hover:text-[#7cc0ff]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10"><Icon name="arrow" className="size-5" /></span>
                  <span><span className="block text-sm text-white/60">Email</span><span className="text-lg font-semibold">{settings.email}</span></span>
                </a>
              )}
              {settings.phone && (
                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10"><Icon name="users" className="size-5" /></span>
                  <span><span className="block text-sm text-white/60">Phone</span><span className="text-lg font-semibold">{settings.phone}</span></span>
                </div>
              )}
              {settings.address && (
                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10"><Icon name="globe" className="size-5" /></span>
                  <span><span className="block text-sm text-white/60">Office</span><span className="text-lg font-semibold whitespace-pre-line">{settings.address}</span></span>
                </div>
              )}
              <div className="border-t border-white/15 pt-8">
                <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-white/60 uppercase">What happens next</p>
                <ol className="space-y-4">
                  {steps.map((s, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold">{i + 1}</span>
                      <span className="text-white/85">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="bg-card p-8 sm:p-12">
            <h2 className="mb-2 text-2xl font-bold">Send us a message</h2>
            <p className="mb-8 text-muted">Tell us about your project and we’ll be in touch.</p>
            {isStatic ? <StaticContactForm interests={interests} email={settings.email || 'hello@zenovant.com'} /> : <ContactForm interests={interests} />}
          </Reveal>
        </div>
      </section>
    </>
  )
}
