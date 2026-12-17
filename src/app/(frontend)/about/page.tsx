import Link from 'next/link'
import Arc from '@/components/Arc'
import Counter from '@/components/Counter'
import CTA from '@/components/CTA'
import Icon from '@/components/Icon'
import PageHeader from '@/components/PageHeader'
import Parallax from '@/components/Parallax'
import PartnerLogo from '@/components/PartnerLogo'
import Reveal from '@/components/Reveal'
import SectionHead from '@/components/SectionHead'
import TextFill from '@/components/TextFill'
import Visual from '@/components/Visual'
import { asset } from '@/lib/asset'
import { getPartners, getSettings } from '@/lib/cms'

export const metadata = { title: 'About Us', description: 'Who we are, what we believe and who we work with.' }

const values = [
  { icon: 'target', t: 'Clarity over complexity', d: 'The best data system is the one your team actually understands and uses.' },
  { icon: 'layers', t: 'Engineered to last', d: 'Tested, observable, documented. We build platforms you can grow on for years.' },
  { icon: 'lock', t: 'Security by default', d: 'Least-privilege access, encryption everywhere and governance from day one.' },
  { icon: 'chart', t: 'Outcomes, not output', d: 'We measure success in decisions made and hours saved, not dashboards shipped.' },
]

const industries = [
  { icon: 'savings', t: 'Banking & financial services', d: 'Risk, regulatory reporting and customer analytics.' },
  { icon: 'shield', t: 'Insurance', d: 'Claims automation, pricing models and fraud detection.' },
  { icon: 'workflow', t: 'Manufacturing', d: 'IoT telemetry, quality analytics and predictive maintenance.' },
  { icon: 'users', t: 'Retail & consumer', d: 'Demand forecasting, personalisation and supply chain.' },
  { icon: 'eye', t: 'Healthcare & life sciences', d: 'Secure data platforms for clinical and operational insight.' },
  { icon: 'globe', t: 'Public sector', d: 'Open, governed data that serves citizens better.' },
]

export default async function AboutPage() {
  const [settings, partners] = await Promise.all([getSettings(), getPartners()])
  return (
    <>
      <PageHeader eyebrow="About Us" title="Technology with a *big* obsession: useful data." />

      {/* Who we are */}
      <section className="container-x grid items-center gap-14 pb-24 lg:grid-cols-2">
        <div>
          <Reveal><p className="eyebrow mb-4">Who we are</p></Reveal>
          <TextFill text="We are engineers, analysts and designers who believe data should feel effortless." />
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed">
              Zenovant Technologies partners with ambitious organisations to design, build and run the platforms behind their
              decisions: data pipelines, cloud platforms, analytics and AI. We combine deep engineering with clear communication,
              so the systems we deliver are elegant on the surface and rock-solid underneath.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Parallax className="rounded-lg">
            <Visual
              image={{ id: 0, alt: 'Data platform illustration', url: asset('/images/data-governance.jpg'), updatedAt: '', createdAt: '' }}
              seed="about"
              className="aspect-[4/3] rounded-lg"
            />
          </Parallax>
        </Reveal>
      </section>

      {/* Mission & vision */}
      <section className="bg-bg-soft py-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { k: 'Our mission', t: 'Turn scattered data into confident decisions, for every team, at any scale.' },
            { k: 'Our vision', t: 'A world where every organisation can trust its data as much as its people.' },
          ].map((m, i) => (
            <Reveal key={m.k} delay={i * 0.08} className="rounded-lg border-l-4 border-brand bg-card p-10">
              <p className="eyebrow mb-4">{m.k}</p>
              <p className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-snug font-bold text-fg">{m.t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Numbers */}
      {settings.stats?.length ? (
        <section className="band">
          <Arc className="-top-[480px] -right-[400px] size-[720px] opacity-60" />
          <div className="container-x relative grid grid-cols-2 gap-y-12 py-20 lg:grid-cols-4">
            {settings.stats.map((s, i) => (
              <Reveal key={s.id ?? i} delay={i * 0.08} className="border-l border-white/20 pl-6">
                <p className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-extrabold text-white">
                  <Counter value={s.value} suffix={s.suffix ?? ''} />
                </p>
                <p className="mt-2 text-sm text-white/70">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* Values */}
      <section className="container-x py-24 sm:py-32">
        <SectionHead eyebrow="Our values" title="What we *believe.*" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08} className="card p-8">
              <span className="mb-6 grid size-12 place-items-center rounded-lg bg-brand/10 text-brand"><Icon name={v.icon} /></span>
              <h3 className="text-lg font-bold">{v.t}</h3>
              <p className="mt-2 text-[15px] text-muted">{v.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="bg-bg-soft py-24 sm:py-32">
        <div className="container-x">
          <SectionHead eyebrow="Who we work with" title="Industries we *serve.*" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((x, i) => (
              <Reveal key={x.t} delay={(i % 3) * 0.08} className="flex gap-5 rounded-lg border-l-4 border-brand bg-card p-7">
                <span className="text-brand"><Icon name={x.icon} className="size-7" /></span>
                <div>
                  <h3 className="text-lg font-bold">{x.t}</h3>
                  <p className="mt-1 text-[15px] text-muted">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      {partners.length > 0 && (
        <section className="container-x py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Partners" title="Our *ecosystem.*" />
            <Reveal className="mb-12"><Link href="/partners" className="btn-ghost">Meet our partners <span aria-hidden>›</span></Link></Reveal>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {partners.slice(0, 8).map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.06}><PartnerLogo partner={p} className="h-12" /></Reveal>
            ))}
          </div>
        </section>
      )}
      <CTA />
    </>
  )
}
