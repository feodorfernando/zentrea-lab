import Link from 'next/link'
import CTA from '@/components/CTA'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import SpotlightCard from '@/components/SpotlightCard'
import Visual from '@/components/Visual'
import { getSolutions } from '@/lib/cms'

export const metadata = { title: 'Solutions' }

export default async function SolutionsPage() {
  const solutions = await getSolutions()
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Built for every stage of your *data* journey."
        lead="From the first pipeline to production AI — pick a starting point, or let us design the whole platform."
      />
      <section className="container-x grid gap-5 pb-10 md:grid-cols-2">
        {solutions.map((s, i) => (
          <Reveal key={s.id} delay={(i % 2) * 0.08}>
            <Link href={`/solutions/${s.slug}`} className="block h-full">
              <SpotlightCard className="h-full">
                <Visual image={s.image} accent={s.accent} seed={s.title} className="aspect-[16/9]" sizes="(min-width:768px) 50vw, 100vw" />
                <div className="p-8">
                  {s.tagline && <p className="mb-1 text-sm text-brand">{s.tagline}</p>}
                  <h2 className="text-2xl font-semibold tracking-tight">{s.title}</h2>
                  <p className="mt-2 text-muted">{s.summary}</p>
                  <span className="mt-5 inline-block text-sm font-medium transition-transform duration-300 group-hover:translate-x-1">Explore →</span>
                </div>
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
        {solutions.length === 0 && <p className="text-muted">No solutions published yet.</p>}
      </section>
      <CTA />
    </>
  )
}
