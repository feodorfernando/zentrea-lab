import Reveal from './Reveal'
import WordReveal from './WordReveal'

/** Eyebrow + heading (+ optional lead) used at the top of page sections. */
export default function SectionHead({ eyebrow, title, lead, className = '' }: { eyebrow: string; title: string; lead?: string | null; className?: string }) {
  return (
    <div className={`mb-12 max-w-3xl ${className}`}>
      <Reveal><p className="eyebrow mb-4">{eyebrow}</p></Reveal>
      <WordReveal as="h2" text={title} className="h2" />
      {lead && <Reveal delay={0.15}><p className="lead mt-5 text-lg">{lead}</p></Reveal>}
    </div>
  )
}
