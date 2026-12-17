import Link from 'next/link'
import Arc from '@/components/Arc'
import CTA from '@/components/CTA'
import Icon from '@/components/Icon'
import PageHeader from '@/components/PageHeader'
import PartnerLogo from '@/components/PartnerLogo'
import Reveal from '@/components/Reveal'
import SectionHead from '@/components/SectionHead'
import { getPartners } from '@/lib/cms'
import type { Partner } from '@/payload-types'

export const metadata = { title: 'Partners', description: 'The Zenovant Technologies partner ecosystem.' }

const categories: { value: Partner['category']; label: string; icon: string; text: string }[] = [
  { value: 'cloud', label: 'Cloud partners', icon: 'cloud', text: 'Secure, scalable infrastructure for the platforms we build and run.' },
  { value: 'data-ai', label: 'Data & AI partners', icon: 'sparkles', text: 'Leading warehouse, analytics and machine learning platforms.' },
  { value: 'technology', label: 'Technology partners', icon: 'layers', text: 'Technology and IT services partners that extend our solutions and delivery.' },
  { value: 'consulting', label: 'Consulting partners', icon: 'users', text: 'Strategy and change specialists for large transformations.' },
]

export default async function PartnersPage() {
  const partners = await getPartners()
  const used = categories.filter((c) => partners.some((p) => p.category === c.value))
  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Better *together.*"
        lead="We work with leading cloud, data and technology companies so our clients get proven building blocks, certified expertise and one accountable team."
      />

      {used.length > 1 && (
      <section className="band">
        <Arc className="-top-[520px] -right-[460px] size-[720px] opacity-60" />
        <div className={`container-x relative grid gap-px py-20 sm:grid-cols-2 ${used.length > 2 ? 'lg:grid-cols-4' : ''}`}>
          {used.map((c, i) => (
            <Reveal key={c.value} delay={i * 0.08} className="p-6">
              <span className="mb-5 grid size-12 place-items-center rounded-lg bg-white/10 text-[#7cc0ff]"><Icon name={c.icon} /></span>
              <h2 className="text-xl font-bold">{c.label}</h2>
              <p className="mt-2 text-[15px] text-white/75">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      )}

      {used.map((c) => {
        const list = partners.filter((p) => p.category === c.value)
        if (!list.length) return null
        return (
          <section key={c.value} className="container-x border-b border-line py-16 last-of-type:border-0">
            <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
              <Reveal>
                <p className="eyebrow mb-3">{c.label}</p>
                <p className="text-[15px] text-muted">{c.text}</p>
              </Reveal>
              <div className={`grid gap-5 ${list.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                {list.map((p, i) => {
                  const Card = (
                    <div className="card group h-full p-7 transition duration-500 hover:-translate-y-1 hover:border-brand/40">
                      <PartnerLogo partner={p} className={list.length > 1 ? 'h-14' : 'h-20'} />
                      {p.description && <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">{p.description}</p>}
                      {p.url && <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">Visit website <span aria-hidden>›</span></span>}
                    </div>
                  )
                  return (
                    <Reveal key={p.id} delay={(i % 2) * 0.08}>
                      {p.url ? <a href={p.url} target="_blank" rel="noopener" className="block h-full">{Card}</a> : Card}
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </section>
        )
      })}

      <section className="bg-bg-soft py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <SectionHead
            className="!mb-0"
            eyebrow="Become a partner"
            title="Let’s build something *together.*"
            lead="Technology vendors, cloud providers and consultancies: if you share our obsession with useful data, we would love to hear from you."
          />
          <Reveal className="rounded-lg border-l-4 border-brand bg-card p-8">
            <ul className="space-y-3 font-medium text-fg">
              {['Joint solutions and go-to-market', 'Certified delivery teams', 'Shared customer success'].map((t) => (
                <li key={t} className="flex gap-3"><span className="text-brand"><Icon name="check" className="size-5" /></span>{t}</li>
              ))}
            </ul>
            <Link href="/contact" className="btn-primary mt-7">Partner with us <span aria-hidden>›</span></Link>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  )
}
