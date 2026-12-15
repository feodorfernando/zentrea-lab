import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CTA from '@/components/CTA'
import FeatureGrid from '@/components/FeatureGrid'
import Magnetic from '@/components/Magnetic'
import Parallax from '@/components/Parallax'
import Reveal from '@/components/Reveal'
import RichText from '@/components/RichText'
import Visual from '@/components/Visual'
import WordReveal from '@/components/WordReveal'
import { getProduct, productParams } from '@/lib/cms'

export const generateStaticParams = productParams

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug)
  if (!p) return {}
  return { title: p.seo?.metaTitle || p.name, description: p.seo?.metaDescription || p.summary }
}

export default async function ProductPage({ params }: Props) {
  const p = await getProduct((await params).slug)
  if (!p) notFound()
  const gallery = (p.gallery ?? []).filter((g) => typeof g === 'object')

  return (
    <>
      {/* Sub-nav, like Apple product pages */}
      <div className="glass sticky top-14 z-40 border-b border-line">
        <div className="container-x flex h-12 items-center justify-between">
          <span className="font-semibold tracking-tight">{p.name}</span>
          <Link href={p.ctaUrl || '/contact'} className="btn-primary !px-4 !py-1 text-[13px]">{p.ctaLabel || 'Request a demo'}</Link>
        </div>
      </div>
      <section className="container-x pt-24 pb-14 text-center">
        {p.category && <Reveal><p className="eyebrow">{p.category}</p></Reveal>}
        <WordReveal text={p.name} className="display mx-auto mt-4 max-w-4xl" />
        {p.tagline && <Reveal delay={0.2}><p className="text-gradient mt-4 text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-tight">{p.tagline}</p></Reveal>}
        <Reveal delay={0.3}>
          <p className="lead mx-auto mt-5 max-w-2xl">{p.summary}</p>
          <div className="mt-8"><Magnetic><Link href={p.ctaUrl || '/contact'} className="btn-primary">{p.ctaLabel || 'Request a demo'}</Link></Magnetic></div>
        </Reveal>
      </section>
      <Reveal className="container-x">
        <Parallax className="rounded-[32px]">
          <Visual image={p.image} accent={p.accent} seed={p.name} priority sizes="100vw" className="aspect-[16/8] rounded-[32px]" />
        </Parallax>
      </Reveal>
      {p.features?.length ? (
        <section className="container-x py-24">
          <h2 className="h2 mb-10">Features</h2>
          <FeatureGrid features={p.features} />
        </section>
      ) : null}
      {gallery.length > 0 && (
        <section className="container-x grid gap-4 pb-16 md:grid-cols-2">
          {gallery.map((g, i) => (
            <Reveal key={i} delay={(i % 2) * 0.08}>
              <Visual image={g} seed={`${p.name}${i}`} className="card aspect-[4/3]" sizes="(min-width:768px) 50vw, 100vw" />
            </Reveal>
          ))}
        </section>
      )}
      {p.content ? <section className="container-x max-w-3xl py-10"><RichText data={p.content} /></section> : null}
      <CTA />
    </>
  )
}
