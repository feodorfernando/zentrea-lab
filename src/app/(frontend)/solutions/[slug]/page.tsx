import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CTA from '@/components/CTA'
import Parallax from '@/components/Parallax'
import Reveal from '@/components/Reveal'
import RichText from '@/components/RichText'
import { Explore, exploreItems, StorySections } from '@/components/Story'
import Visual from '@/components/Visual'
import WordReveal from '@/components/WordReveal'
import { getProducts, getSolution, getSolutions, solutionParams } from '@/lib/cms'

export const generateStaticParams = solutionParams

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getSolution((await params).slug)
  if (!s) return {}
  return { title: s.seo?.metaTitle || s.title, description: s.seo?.metaDescription || s.summary }
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params
  const [s, solutions, products] = await Promise.all([getSolution(slug), getSolutions(), getProducts()])
  if (!s) notFound()

  return (
    <>
      <section className="container-x pt-36 pb-14 text-center sm:pt-44">
        <Reveal><Link href="/solutions" className="eyebrow hover:text-fg">← Solutions</Link></Reveal>
        <WordReveal text={s.title} className="display mx-auto mt-5 max-w-4xl" />
        {s.tagline && <Reveal delay={0.25}><p className="text-gradient mt-4 text-2xl font-semibold tracking-tight">{s.tagline}</p></Reveal>}
        <Reveal delay={0.35}>
          <p className="lead mx-auto mt-5 max-w-2xl">{s.summary}</p>
          <div className="mt-8"><Link href="/contact" className="btn-primary">Talk to an expert</Link></div>
        </Reveal>
      </section>
      <Reveal className="container-x">
        <Parallax className="rounded-[32px]">
          <Visual image={s.image} accent={s.accent} seed={s.title} priority sizes="100vw" className="aspect-[16/8] rounded-[32px]" />
        </Parallax>
      </Reveal>
      <StorySections doc={s} />
      {s.content ? <section className="container-x max-w-3xl pb-16"><RichText data={s.content} /></section> : null}
      <Explore items={exploreItems(solutions, products, { kind: 'Solution', id: s.id })} />
      <CTA />
    </>
  )
}
