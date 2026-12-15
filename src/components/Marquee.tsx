export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="animate-marquee flex w-max gap-3 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="rounded-full border border-line px-5 py-2 text-sm whitespace-nowrap text-muted">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
