import ContactForm from '@/components/ContactForm'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import StaticContactForm from '@/components/StaticContactForm'
import { getSettings, getSolutions, isStatic } from '@/lib/cms'

export const metadata = { title: 'Contact' }

export default async function ContactPage() {
  const [settings, solutions] = await Promise.all([getSettings(), getSolutions()])
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s talk *data.*" lead="Tell us a little about your goals. A senior engineer — not a sales bot — will reply." />
      <section className="container-x grid gap-10 pb-32 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="space-y-8 text-[15px]">
          {settings.email && (
            <div><p className="eyebrow mb-1">Email</p><a href={`mailto:${settings.email}`} className="text-xl font-medium hover:text-brand">{settings.email}</a></div>
          )}
          {settings.phone && <div><p className="eyebrow mb-1">Phone</p><p className="text-xl font-medium">{settings.phone}</p></div>}
          {settings.address && <div><p className="eyebrow mb-1">Office</p><p className="whitespace-pre-line text-xl font-medium">{settings.address}</p></div>}
        </Reveal>
        <Reveal delay={0.1}>
          {isStatic ? (
            <StaticContactForm interests={solutions.map((s) => s.title)} email={settings.email || 'hello@zentrealab.com'} />
          ) : (
            <ContactForm interests={solutions.map((s) => s.title)} />
          )}
        </Reveal>
      </section>
    </>
  )
}
