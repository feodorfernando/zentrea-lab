import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CTA from '@/components/CTA'
import { InsightsBrowser } from '@/components/Insights'
import Magnetic from '@/components/Magnetic'
import Parallax from '@/components/Parallax'
import { Benefits, Features, Overview, ProductSheet } from '@/components/ProductSections'
import Reveal from '@/components/Reveal'
import RichText from '@/components/RichText'
import SectionHead from '@/components/SectionHead'
import { Explore, exploreItems } from '@/components/Story'
import SubNav from '@/components/SubNav'
import Visual from '@/components/Visual'
import WordReveal from '@/components/WordReveal'
import { getInsights, getProduct, getProducts, getSolutions, productParams } from '@/lib/cms'

export const generateStaticParams = productParams

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug)
  if (!p) return {}
  return { title: p.seo?.metaTitle || p.name, description: p.seo?.metaDescription || p.summary }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const p = await getProduct(slug)
  if (!p) notFound()
  const [solutions, products, insights] = await Promise.all([getSolutions(), getProducts(), getInsights({ product: p.id })])
  const gallery = (p.gallery ?? []).filter((g) => typeof g === 'object')
  const hasSheet = typeof p.productSheet?.file === 'object' && !!p.productSheet?.file?.url

  const sections = [
    (p.overview?.intro || p.overview?.highlights?.length) && { id: 'overview', label: 'Overview' },
    p.features?.length && { id: 'features', label: 'Features' },
    p.benefits?.length && { id: 'benefits', label: 'Benefits' },
    hasSheet && { id: 'product-sheet', label: 'Product Sheet' },
    insights.length && { id: 'insights', label: 'Insights' },
  ].filter(Boolean) as { id: string; label: string }[]

  const cta = (
    <Link href={p.ctaUrl || '/contact'} className="btn-primary">
      {p.ctaLabel || 'Request a demo'} <span aria-hidden>›</span>
    </Link>
  )

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="grid-bg absolute inset-0 -z-10 opacity-50" />
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal>
              <p className="eyebrow">
                <Link href="/products" className="hover:underline">Products</Link>
                {p.category && <span className="text-muted"> / {p.category}</span>}
              </p>
            </Reveal>
            <WordReveal text={p.name} className="display mt-5" />
            {p.tagline && <Reveal delay={0.2}><p className="mt-4 font-display text-[clamp(1.4rem,2.6vw,2rem)] font-bold text-brand">{p.tagline}</p></Reveal>}
            <Reveal delay={0.3}>
              <p className="lead mt-5 max-w-xl text-lg">{p.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>{cta}</Magnetic>
                {hasSheet && <a href="#product-sheet" className="btn-ghost">Product sheet</a>}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Parallax className="rounded-lg">
              <Visual image={p.image} accent={p.accent} seed={p.name} priority sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[16/11] rounded-lg" />
            </Parallax>
          </Reveal>
        </div>
      </section>

      <SubNav title={p.name} sections={sections} action={cta} />

      <Overview p={p} />
      <Features features={p.features} />
      <Benefits benefits={p.benefits} />
      <ProductSheet p={p} />

      {gallery.length > 0 && (
        <section className="container-x grid gap-4 pb-16 md:grid-cols-2">
          {gallery.map((g, i) => (
            <Reveal key={i} delay={(i % 2) * 0.08}>
              <Visual image={g} seed={`${p.name}${i}`} className="card aspect-[4/3]" sizes="(min-width:768px) 50vw, 100vw" />
            </Reveal>
          ))}
        </section>
      )}
      {p.content ? <section className="container-x max-w-3xl pb-16"><RichText data={p.content} /></section> : null}

      {insights.length > 0 && (
        <section id="insights" className="scroll-mt-28 bg-bg-soft py-24 sm:py-32">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHead eyebrow="Insights" title="White Papers. Infographics. *Reports.*" lead={`Research and guides from our experts on the problems ${p.name} solves.`} />
              <Reveal className="mb-12"><Link href="/insights" className="btn-ghost">All insights <span aria-hidden>›</span></Link></Reveal>
            </div>
            <InsightsBrowser insights={insights} />
          </div>
        </section>
      )}

      <div id="explore" className="scroll-mt-28">
        <Explore items={exploreItems(solutions, products, { kind: 'Product', id: p.id })} />
      </div>
      <CTA title={`See ${p.name} in action.`} text="Book a 30-minute demo with our experts, tailored to your data and your goals." />
    </>
  )
}
