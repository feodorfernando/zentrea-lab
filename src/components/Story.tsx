import Link from 'next/link'
import type { Product, Solution } from '@/payload-types'
import { Benefits, Features } from './ProductSections'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'
import Steps from './Steps'
import TextFill from './TextFill'
import Visual from './Visual'
import WordReveal from './WordReveal'

type Doc = Solution | Product

/** Solution pages: The Challenge → The Solution → Key capabilities → The Benefits */
export function StorySections({ doc }: { doc: Solution }) {
  const { challenge, approach, benefits, features } = doc
  return (
    <>
      {(challenge?.intro || challenge?.points?.length) && (
        <section id="challenge" className="container-x scroll-mt-28 py-24 sm:py-36">
          <Reveal><p className="eyebrow mb-6 flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" />The Challenge</p></Reveal>
          {challenge.intro && <div className="max-w-5xl"><TextFill text={challenge.intro} /></div>}
          {challenge.points?.length ? (
            <div className="mt-16 grid gap-4 md:grid-cols-3">
              {challenge.points.map((p, i) => (
                <Reveal key={p.id ?? i} delay={i * 0.08} className="card relative overflow-hidden p-8">
                  <span className="mb-10 block font-mono text-sm text-muted">0{i + 1}</span>
                  <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                  {p.description && <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.description}</p>}
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand to-transparent" />
                </Reveal>
              ))}
            </div>
          ) : null}
        </section>
      )}

      {(approach?.intro || approach?.steps?.length) && (
        <section id="solution" className="scroll-mt-28 bg-bg-soft py-24 sm:py-36">
          <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.2fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Reveal><p className="eyebrow mb-4 flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" />The Solution</p></Reveal>
              <WordReveal as="h2" text="How we *solve* it." className="h2" />
              {approach.intro && <Reveal delay={0.2}><p className="lead mt-6 max-w-md">{approach.intro}</p></Reveal>}
            </div>
            {approach.steps?.length ? <Steps steps={approach.steps} /> : null}
          </div>
        </section>
      )}

      <Features features={features} eyebrow="Key capabilities" />
      <Benefits benefits={benefits} />
    </>
  )
}

type ExploreItem = { href: string; title: string; kind: 'Product' | 'Solution'; summary: string; image?: Doc['image']; accent?: string | null }

/** "Explore our platform and solutions": a horizontally scrolling strip of everything else. */
export function Explore({ items }: { items: ExploreItem[] }) {
  if (!items.length) return null
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Reveal><p className="eyebrow mb-4">Explore</p></Reveal>
          <WordReveal as="h2" text="Explore our *platform* and solutions." className="h2 max-w-3xl" />
        </div>
        <Reveal className="flex gap-3">
          <Link href="/products" className="btn-ghost">Products</Link>
          <Link href="/solutions" className="btn-ghost">Solutions</Link>
        </Reveal>
      </div>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:px-8 xl:px-[calc((100vw_-_1200px)/2_+_32px)] scroll-px-5 sm:scroll-px-8 xl:scroll-px-[calc((100vw_-_1200px)/2_+_32px)] [&::-webkit-scrollbar]:hidden">
        {items.map((it, i) => (
          <Reveal key={it.href} delay={Math.min(i, 4) * 0.06} className="w-[82vw] shrink-0 snap-start sm:w-[380px]">
            <Link href={it.href} className="block h-full">
              <SpotlightCard className="flex h-full flex-col">
                <Visual image={it.image} accent={it.accent} seed={it.title} className="h-44" sizes="380px" />
                <div className="flex flex-1 flex-col p-7">
                  <p className="mb-2 text-xs font-medium tracking-wide text-brand uppercase">{it.kind}</p>
                  <h3 className="text-xl font-semibold tracking-tight">{it.title}</h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-[15px] text-muted">{it.summary}</p>
                  <span className="mt-5 text-sm font-medium transition-transform duration-300 group-hover:translate-x-1">Discover →</span>
                </div>
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function exploreItems(solutions: Solution[], products: Product[], exclude?: { kind: 'Product' | 'Solution'; id: number }): ExploreItem[] {
  return [
    ...products.map((p) => ({ href: `/products/${p.slug}`, title: p.name, kind: 'Product' as const, summary: p.summary, image: p.image, accent: p.accent })),
    ...solutions.map((s) => ({ href: `/solutions/${s.slug}`, title: s.title, kind: 'Solution' as const, summary: s.summary, image: s.image, accent: s.accent })),
  ].filter((it) => !(exclude && it.kind === exclude.kind && it.href.endsWith(`/${(exclude.kind === 'Product' ? products : solutions).find((d) => d.id === exclude.id)?.slug}`)))
}
