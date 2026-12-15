import Reveal from './Reveal'

export default function FeatureGrid({ features }: { features?: { title: string; description?: string | null; id?: string | null }[] | null }) {
  if (!features?.length) return null
  return (
    <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f, i) => (
        <Reveal key={f.id ?? i} delay={(i % 3) * 0.08} className="bg-card p-8">
          <span className="mb-6 grid size-10 place-items-center rounded-xl bg-bg-soft font-mono text-sm text-brand">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="mb-2 text-lg font-semibold tracking-tight">{f.title}</h3>
          {f.description && <p className="text-[15px] leading-relaxed text-muted">{f.description}</p>}
        </Reveal>
      ))}
    </div>
  )
}
