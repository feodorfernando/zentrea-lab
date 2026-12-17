import Link from 'next/link'
import Counter from '@/components/Counter'
import CTA from '@/components/CTA'
import HeroCanvas from '@/components/HeroCanvas'
import Magnetic from '@/components/Magnetic'
import Marquee from '@/components/Marquee'
import Parallax from '@/components/Parallax'
import Reveal from '@/components/Reveal'
import ScrollStory from '@/components/ScrollStory'
import SpotlightCard from '@/components/SpotlightCard'
import TextFill from '@/components/TextFill'
import Visual from '@/components/Visual'
import WordReveal from '@/components/WordReveal'
import { InsightsBrowser } from '@/components/Insights'
import PartnerLogo from '@/components/PartnerLogo'
import SectionHead from '@/components/SectionHead'
import { getInsights, getPartners, getProducts, getSettings, getSolutions } from '@/lib/cms'

const capabilities = [
  'Data engineering', 'Lakehouse architecture', 'Real-time streaming', 'dbt & modelling', 'MLOps',
  'Generative AI', 'Forecasting', 'BI & dashboards', 'Data governance', 'Cloud migration', 'IoT telemetry',
]

// Bento layout: first card is large, the rest fill around it.
const bento = ['lg:col-span-4 lg:row-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2']

export default async function Home() {
  const [settings, featuredSolutions, allSolutions, featuredProducts, insights, partners] = await Promise.all([
    getSettings(),
    getSolutions({ featured: true }),
    getSolutions(),
    getProducts({ featured: true }),
    getInsights({ limit: 3 }),
    getPartners(),
  ])
  const solutions = (featuredSolutions.length ? featuredSolutions : allSolutions).slice(0, 6)
  const stats = settings.stats?.length
    ? settings.stats
    : [
        { id: '1', value: 2.4, suffix: 'B+', label: 'Records processed daily' },
        { id: '2', value: 99.98, suffix: '%', label: 'Pipeline uptime' },
        { id: '3', value: 40, suffix: '+', label: 'Data products shipped' },
        { id: '4', value: 6, suffix: 'x', label: 'Faster time to insight' },
      ]
  // Put the last word of the hero title in the brand gradient.
  const title = (settings.heroTitle || 'Data, made beautifully useful.').replace(/(\S+)$/, '*$1*')

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-14">
        <HeroCanvas />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--bg)_75%)]" />
        <div className="container-x relative text-center">
          <Reveal>
            <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-4 py-1.5 text-[13px] text-muted backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              {settings.heroEyebrow}
            </p>
          </Reveal>
          <WordReveal text={title} className="display mx-auto max-w-5xl" delay={0.1} />
          <Reveal delay={0.5}>
            <p className="lead mx-auto mt-7 max-w-2xl">{settings.heroSubtitle}</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <Link href="/solutions" className="btn-primary">Explore solutions</Link>
              </Magnetic>
              <Link href="/contact" className="btn-ghost">Book a call <span aria-hidden>→</span></Link>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-[0.2em] text-muted uppercase sm:flex">
          Scroll
          <span className="h-10 w-px overflow-hidden bg-line">
            <span className="block h-1/2 w-full bg-brand motion-safe:animate-bounce" />
          </span>
        </div>
      </section>

      {/* CAPABILITIES MARQUEE */}
      <section className="border-y border-line py-6">
        <Marquee items={capabilities} />
      </section>

      {/* STATEMENT */}
      <section className="container-x py-28 sm:py-40">
        <p className="eyebrow mb-6">Why Zenovant Technologies</p>
        <TextFill text="Most companies are drowning in data and starving for insight. We design the systems that change that — fast, secure and built to last." />
      </section>

      {/* SOLUTIONS BENTO */}
      <section className="container-x pb-28 sm:pb-40">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><p className="eyebrow mb-4">Solutions</p></Reveal>
            <WordReveal as="h2" text="Everything your data needs. *Nothing* it doesn’t." className="h2 max-w-3xl" />
          </div>
          <Reveal><Link href="/solutions" className="link-arrow">All solutions →</Link></Reveal>
        </div>
        {solutions.length === 0 ? (
          <EmptyHint what="solutions" />
        ) : (
          <div className="grid auto-rows-[minmax(260px,auto)] gap-4 lg:grid-cols-6">
            {solutions.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 0.08} className={bento[i] ?? 'lg:col-span-2'}>
                <Link href={`/solutions/${s.slug}`} className="block h-full">
                  <SpotlightCard className="flex h-full flex-col">
                    <Visual
                      image={s.image}
                      accent={s.accent}
                      seed={s.title}
                      className={i === 0 ? 'min-h-64 flex-1' : 'h-40'}
                      sizes={i === 0 ? '(min-width:1024px) 66vw, 100vw' : '(min-width:1024px) 33vw, 100vw'}
                    />
                    <div className="relative p-7">
                      {s.tagline && <p className="mb-1 text-sm text-brand">{s.tagline}</p>}
                      <h3 className={`font-semibold tracking-tight ${i === 0 ? 'text-3xl' : 'text-xl'}`}>{s.title}</h3>
                      <p className="mt-2 line-clamp-2 text-[15px] text-muted">{s.summary}</p>
                      <span className="mt-4 inline-block text-sm font-medium text-fg/70 transition-transform duration-300 group-hover:translate-x-1">
                        Learn more →
                      </span>
                    </div>
                  </SpotlightCard>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* PINNED SCROLL STORY */}
      <ScrollStory />

      {/* STATS */}
      <section className="container-x py-28 sm:py-36">
        <div className="grid grid-cols-2 gap-y-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.id ?? i} delay={i * 0.08} className="border-l border-line pl-6">
              <p className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold text-fg">
                <Counter value={s.value} suffix={s.suffix ?? ''} />
              </p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="bg-bg-soft py-28 sm:py-40">
        <div className="container-x">
          <div className="mb-16 text-center">
            <Reveal><p className="eyebrow mb-4">Products</p></Reveal>
            <WordReveal as="h2" text="Software that thinks in *data.*" className="h2" />
          </div>
          {featuredProducts.length === 0 ? (
            <EmptyHint what="products" />
          ) : (
            <div className="space-y-6">
              {featuredProducts.map((p, i) => (
                <Reveal key={p.id}>
                  <div className="card grid overflow-hidden lg:grid-cols-2">
                    <div className={`flex flex-col justify-center p-8 sm:p-14 ${i % 2 ? 'lg:order-2' : ''}`}>
                      {p.category && <p className="eyebrow mb-3">{p.category}</p>}
                      <h3 className="text-4xl font-extrabold sm:text-5xl">{p.name}</h3>
                      {p.tagline && <p className="mt-3 font-display text-xl font-bold text-brand">{p.tagline}</p>}
                      <p className="mt-4 text-muted">{p.summary}</p>
                      <div className="mt-8 flex flex-wrap gap-3">
                        <Link href={`/products/${p.slug}`} className="btn-primary">Learn more</Link>
                        <Link href={p.ctaUrl || '/contact'} className="btn-ghost">{p.ctaLabel || 'Request a demo'}</Link>
                      </div>
                    </div>
                    <Parallax className="min-h-72 lg:min-h-[480px]">
                      <Visual image={p.image} accent={p.accent} seed={p.name} className="h-full min-h-72 lg:min-h-[480px]" />
                    </Parallax>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* LATEST INSIGHTS */}
      {insights.length > 0 && (
        <section className="container-x py-28 sm:py-36">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Latest insights" title="White Papers. Infographics. *Reports.*" />
            <Reveal className="mb-12"><Link href="/insights" className="btn-ghost">All insights <span aria-hidden>›</span></Link></Reveal>
          </div>
          <InsightsBrowser insights={insights} showTabs={false} />
        </section>
      )}

      {/* PARTNERS */}
      {partners.length > 0 && (
        <section className="border-t border-line py-16">
          <div className="container-x flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
            <Reveal><p className="eyebrow">Our partners</p></Reveal>
            {partners.slice(0, 4).map((p, i) => (
              <Reveal key={p.id} delay={i * 0.05}><PartnerLogo partner={p} className="h-10" /></Reveal>
            ))}
            <Reveal><Link href="/partners" className="font-semibold text-brand hover:underline">All partners ›</Link></Reveal>
          </div>
        </section>
      )}

      <CTA />
    </>
  )
}

function EmptyHint({ what }: { what: string }) {
  return (
    <div className="card p-10 text-center text-muted">
      No published {what} yet. Add some in the <a className="link-arrow" href="/admin">admin panel</a> or run <code>npm run seed</code>.
    </div>
  )
}
