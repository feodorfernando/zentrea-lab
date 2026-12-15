import Reveal from './Reveal'
import WordReveal from './WordReveal'

export default function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
      <div className="grid-bg absolute inset-0 -z-10 opacity-70" />
      <div className="container-x">
        <Reveal><p className="eyebrow mb-5">{eyebrow}</p></Reveal>
        <WordReveal text={title} className="display max-w-4xl" />
        {lead && (
          <Reveal delay={0.3}>
            <p className="lead mt-6 max-w-2xl">{lead}</p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
