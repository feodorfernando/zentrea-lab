import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CTA from '@/components/CTA'
import { InsightsBrowser } from '@/components/Insights'
import Magnetic from '@/components/Magnetic'
import SectionHead from '@/components/SectionHead'
import SubNav from '@/components/SubNav'
import Parallax from '@/components/Parallax'
import Reveal from '@/components/Reveal'
import RichText from '@/components/RichText'
import { Explore, exploreItems, StorySections } from '@/components/Story'
import Visual from '@/components/Visual'
import WordReveal from '@/components/WordReveal'
import { getInsights, getProducts, getSolution, getSolutions, solutionParams } from '@/lib/cms'

export const generateStaticParams = solutionParams

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getSolution((await params).slug)
  if (!s) return {}
  return { title: s.seo?.metaTitle || s.title, description: s.seo?.metaDescription || s.summary }
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params
  const s = await getSolution(slug)
  if (!s) notFound()
  const [solutions, products, insights] = await Promise.all([getSolutions(), getProducts(), getInsights({ solution: s.id })])
  const sections = [
    (s.challenge?.intro || s.challenge?.points?.length) && { id: 'challenge', label: 'The Challenge' },
    (s.approach?.intro || s.approach?.steps?.length) && { id: 'solution', label: 'The Solution' },
    s.features?.length && { id: 'features', label: 'Capabilities' },
    s.benefits?.length && { id: 'benefits', label: 'The Benefits' },
    insights.length && { id: 'insights', label: 'Insights' },
  ].filter(Boolean) as { id: string; label: string }[]
  const cta = <Link href="/contact" className="btn-primary">Talk to an expert <span aria-hidden>›</span></Link>

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="grid-bg absolute inset-0 -z-10 opacity-50" />
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal><Link href="/solutions" className="eyebrow hover:underline">Solutions</Link></Reveal>
            <WordReveal text={s.title} className="display mt-5" />
            {s.tagline && <Reveal delay={0.2}><p className="mt-4 font-display text-[clamp(1.4rem,2.6vw,2rem)] font-bold text-brand">{s.tagline}</p></Reveal>}
            <Reveal delay={0.3}>
              <p className="lead mt-5 max-w-xl text-lg">{s.summary}</p>
              <div className="mt-8"><Magnetic>{cta}</Magnetic></div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Parallax className="rounded-lg">
              <Visual image={s.image} accent={s.accent} seed={s.title} priority sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[16/11] rounded-lg" />
            </Parallax>
          </Reveal>
        </div>
      </section>
      <SubNav title={s.title} sections={sections} action={cta} />
      <StorySections doc={s} />
      {s.content ? <section className="container-x max-w-3xl py-16"><RichText data={s.content} /></section> : null}
      {insights.length > 0 && (
        <section id="insights" className="scroll-mt-28 bg-bg-soft py-24 sm:py-32">
          <div className="container-x">
            <SectionHead eyebrow="Insights" title="White Papers. Infographics. *Reports.*" />
            <InsightsBrowser insights={insights} />
          </div>
        </section>
      )}
      <Explore items={exploreItems(solutions, products, { kind: 'Solution', id: s.id })} />
      <CTA />
    </>
  )
}
