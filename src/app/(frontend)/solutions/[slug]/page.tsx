import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CTA from '@/components/CTA'
import FeatureGrid from '@/components/FeatureGrid'
import Parallax from '@/components/Parallax'
import Reveal from '@/components/Reveal'
import RichText from '@/components/RichText'
import Visual from '@/components/Visual'
import WordReveal from '@/components/WordReveal'
import { getSolution, getSolutions, solutionParams } from '@/lib/cms'

export const generateStaticParams = solutionParams

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getSolution((await params).slug)
  if (!s) return {}
  return { title: s.seo?.metaTitle || s.title, description: s.seo?.metaDescription || s.summary }
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params
  const [s, all] = await Promise.all([getSolution(slug), getSolutions()])
  if (!s) notFound()
  const others = all.filter((o) => o.id !== s.id).slice(0, 3)

  return (
    <>
      <section className="container-x pt-36 pb-14 text-center sm:pt-44">
        <Reveal><Link href="/solutions" className="eyebrow hover:text-fg">← Solutions</Link></Reveal>
        <WordReveal text={s.title} className="display mx-auto mt-5 max-w-4xl" />
        {s.tagline && <Reveal delay={0.25}><p className="text-gradient mt-4 text-2xl font-semibold tracking-tight">{s.tagline}</p></Reveal>}
        <Reveal delay={0.35}><p className="lead mx-auto mt-5 max-w-2xl">{s.summary}</p></Reveal>
      </section>
      <Reveal className="container-x">
        <Parallax className="rounded-[32px]">
          <Visual image={s.image} accent={s.accent} seed={s.title} priority sizes="100vw" className="aspect-[16/8] rounded-[32px]" />
        </Parallax>
      </Reveal>
      {s.features?.length ? (
        <section className="container-x py-24">
          <h2 className="h2 mb-10">What’s included</h2>
          <FeatureGrid features={s.features} />
        </section>
      ) : null}
      {s.content ? (
        <section className="container-x max-w-3xl py-10"><RichText data={s.content} /></section>
      ) : null}
      {others.length > 0 && (
        <section className="container-x pt-16">
          <p className="eyebrow mb-6">Explore more</p>
          <div className="grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.id} href={`/solutions/${o.slug}`} className="card group p-6 transition-colors hover:bg-bg-soft">
                <h3 className="font-semibold">{o.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{o.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <CTA />
    </>
  )
}
