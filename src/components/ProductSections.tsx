import type { Document, Product } from '@/payload-types'
import Arc from './Arc'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import Stat from './Stat'
import WordReveal from './WordReveal'

const fileOf = (f?: number | Document | null) => (typeof f === 'object' && f?.url ? f : null)

export const formatBytes = (n?: number | null) => (n ? (n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.round(n / 1e3)} KB`) : null)

/** Solution Overview: what the product is, with its highlights beside it. */
export function Overview({ p }: { p: Product }) {
  const { intro, highlights } = p.overview ?? {}
  if (!intro && !highlights?.length) return null
  return (
    <section id="overview" className="container-x scroll-mt-28 py-24 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <Reveal><p className="eyebrow mb-4">Solution Overview</p></Reveal>
          <WordReveal as="h2" text={`What is *${p.name}?*`} className="h2" />
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            {intro?.split(/\n\s*\n/).map((para, i) => <Reveal key={i} delay={0.1 + i * 0.05}><p>{para}</p></Reveal>)}
          </div>
        </div>
        {highlights?.length ? (
          <Reveal delay={0.15} className="self-start rounded-lg border-l-4 border-brand bg-bg-soft p-8 sm:p-10">
            <p className="mb-6 text-sm font-semibold tracking-[0.18em] text-fg uppercase">At a glance</p>
            <ul className="space-y-4">
              {highlights.map((h, i) => (
                <li key={h.id ?? i} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Icon name="check" className="size-3.5" /></span>
                  <span className="font-medium text-fg">{h.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}

/** Solution Features: icon cards. */
export function Features({ features, title = 'Everything you need, *built in.*', eyebrow = 'Solution Features' }: {
  features?: Product['features']
  title?: string
  eyebrow?: string
}) {
  if (!features?.length) return null
  return (
    <section id="features" className="scroll-mt-28 bg-bg-soft py-24 sm:py-32">
      <div className="container-x">
        <SectionHead eyebrow={eyebrow} title={title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.id ?? i} delay={(i % 3) * 0.08} className="group h-full">
              <div className="card relative h-full overflow-hidden p-8 transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_20px_50px_-20px_rgb(0_0_92/0.25)]">
                <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand transition-transform duration-500 group-hover:scale-y-100" />
                <span className="mb-6 grid size-12 place-items-center rounded-lg bg-brand/10 text-brand">
                  <Icon name={f.icon} />
                </span>
                <h3 className="mb-2 text-lg font-bold">{f.title}</h3>
                {f.description && <p className="text-[15px] leading-relaxed text-muted">{f.description}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** The Benefits: a navy band of icon cards, with optional headline numbers that count up. */
export function Benefits({ benefits }: { benefits?: Product['benefits'] }) {
  if (!benefits?.length) return null
  return (
    <section id="benefits" className="band scroll-mt-28">
      <Arc className="-top-[400px] -right-[360px] size-[720px] opacity-70" />
      <div className="container-x relative py-24 sm:py-32">
        <div className="mb-14 max-w-3xl">
          <Reveal><p className="eyebrow mb-4">The Benefits</p></Reveal>
          <WordReveal as="h2" text="What changes for *you.*" className="h2" />
        </div>
        <div className="grid gap-px overflow-hidden rounded-lg bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.id ?? i} delay={(i % 3) * 0.08} className="bg-navy p-8 sm:p-10">
              <div className="mb-6 flex items-center justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-lg bg-white/10 text-[#7cc0ff]"><Icon name={b.icon} /></span>
                {b.value && (
                  <span className="font-display text-[clamp(2.25rem,4vw,3rem)] leading-none font-extrabold text-white">
                    <Stat value={b.value} />
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold">{b.title}</h3>
              {b.description && <p className="mt-2 text-[15px] leading-relaxed text-white/75">{b.description}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Product Sheet: a download card for the product's PDF. */
export function ProductSheet({ p }: { p: Product }) {
  const sheet = p.productSheet
  const file = fileOf(sheet?.file)
  if (!file) return null
  const size = formatBytes(file.filesize)
  return (
    <section id="product-sheet" className="container-x scroll-mt-28 py-24 sm:py-32">
      <Reveal>
        <div className="relative grid items-center gap-12 overflow-hidden rounded-lg bg-gradient-to-br from-navy to-[#00008a] p-8 text-white sm:p-14 md:grid-cols-[1.3fr_1fr]">
          <Arc className="-bottom-[470px] -left-[380px] size-[620px] opacity-40" />
          <div className="relative">
            <p className="eyebrow mb-4 !text-[#7cc0ff]">Product Sheet</p>
            <h2 className="h2 !text-white">{sheet?.title || `${p.name} Product Sheet`}</h2>
            {sheet?.description && <p className="mt-5 max-w-xl text-lg text-white/80">{sheet.description}</p>}
            <a href={file.url!} download className="btn mt-8 bg-brand text-white hover:bg-white hover:text-navy" target="_blank" rel="noopener">
              <Icon name="download" className="size-5" /> Download today
            </a>
            <p className="mt-3 text-sm text-white/55">PDF{size ? ` · ${size}` : ''} · No sign-up needed</p>
          </div>
          {/* A paper mock-up of the sheet */}
          <div className="relative mx-auto w-full max-w-[300px] [perspective:1200px]" aria-hidden>
            <div className="rotate-y-[-14deg] rotate-x-[6deg] rounded-md bg-white p-6 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.6)] transition-transform duration-700 hover:rotate-0">
              <div className="mb-4 h-2 w-16 rounded bg-brand" />
              <p className="font-display text-xl leading-tight font-extrabold !text-[#00005c]">{p.name}</p>
              <p className="mt-1 text-[11px] text-[#5d6879]">{p.category}</p>
              <div className="mt-5 space-y-1.5">
                {[100, 92, 96, 70].map((w, i) => <div key={i} className="h-1.5 rounded bg-[#e3e6ec]" style={{ width: `${w}%` }} />)}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => <div key={i} className="h-10 rounded bg-[#e6f1fd]" />)}
              </div>
              <div className="mt-5 space-y-1.5">
                {[94, 88, 60].map((w, i) => <div key={i} className="h-1.5 rounded bg-[#e3e6ec]" style={{ width: `${w}%` }} />)}
              </div>
              <div className="mt-6 h-8 rounded bg-[#00005c]" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
