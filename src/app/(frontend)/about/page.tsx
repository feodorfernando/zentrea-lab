import CTA from '@/components/CTA'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import TextFill from '@/components/TextFill'

export const metadata = { title: 'About' }

const values = [
  { t: 'Clarity over complexity', d: 'The best data system is the one your team actually understands and uses.' },
  { t: 'Engineered to last', d: 'Tested, observable, documented. We build platforms you can grow on for years.' },
  { t: 'Security by default', d: 'Least-privilege access, encryption everywhere and governance from day one.' },
  { t: 'Outcomes, not output', d: 'We measure success in decisions made and hours saved — not dashboards shipped.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Zenovant Technologies" title="Technology with a *big* obsession: useful data." />
      <section className="container-x py-16 sm:py-28">
        <TextFill text="We are engineers, analysts and designers who believe data should feel effortless. We partner with ambitious teams to design platforms that are elegant on the surface and rock-solid underneath." />
      </section>
      <section className="container-x grid gap-4 pb-10 sm:grid-cols-2">
        {values.map((v, i) => (
          <Reveal key={v.t} delay={(i % 2) * 0.08} className="card p-10">
            <p className="mb-8 font-mono text-sm text-brand">0{i + 1}</p>
            <h2 className="text-2xl font-semibold tracking-tight">{v.t}</h2>
            <p className="mt-2 text-muted">{v.d}</p>
          </Reveal>
        ))}
      </section>
      <CTA />
    </>
  )
}
