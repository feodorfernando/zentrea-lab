'use client'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import type { Document, Insight, Media } from '@/payload-types'
import Icon from './Icon'

export const typeLabels = { 'white-paper': 'White Paper', infographic: 'Infographic', report: 'Report' } as const
const tabs = [
  { value: 'all', label: 'All' },
  { value: 'white-paper', label: 'White Papers' },
  { value: 'infographic', label: 'Infographics' },
  { value: 'report', label: 'Reports' },
] as const

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export function InsightCard({ x }: { x: Insight }) {
  const cover = typeof x.cover === 'object' && x.cover?.url ? (x.cover as Media) : null
  const file = typeof x.file === 'object' && x.file?.url ? (x.file as Document) : null
  const href = file?.url || x.externalUrl || undefined
  const action = file ? (x.type === 'infographic' ? 'View infographic' : 'Download') : 'Read more'
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgb(0_0_92/0.3)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-navy">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover.url!} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
        )}
        <span className="absolute top-4 left-4 rounded-[3px] bg-white px-2.5 py-1 text-[11px] font-bold tracking-[0.14em] text-navy uppercase">
          {typeLabels[x.type]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-xs font-medium text-muted">
          {fmt(x.publishedAt)}{x.readTime ? ` · ${x.readTime}` : ''}
        </p>
        <h3 className="mt-3 text-xl leading-snug font-bold">{x.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{x.summary}</p>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener"
            download={file && x.type !== 'infographic' ? '' : undefined}
            className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-brand after:absolute after:inset-0 hover:underline"
          >
            <Icon name={file && x.type !== 'infographic' ? 'download' : 'arrow'} className="size-4" /> {action}
          </a>
        )}
      </div>
    </article>
  )
}

/** Insight cards with All / White Papers / Infographics / Reports tabs. */
export function InsightsBrowser({ insights, showTabs = true }: { insights: Insight[]; showTabs?: boolean }) {
  const [tab, setTab] = useState<string>('all')
  const available = tabs.filter((t) => t.value === 'all' || insights.some((x) => x.type === t.value))
  const shown = insights.filter((x) => tab === 'all' || x.type === tab)
  return (
    <div>
      {showTabs && available.length > 2 && (
        <div role="tablist" className="mb-10 flex flex-wrap gap-2">
          {available.map((t) => (
            <button
              key={t.value}
              role="tab"
              aria-selected={tab === t.value}
              onClick={() => setTab(t.value)}
              className={`relative rounded-[4px] border px-4 py-2 text-sm font-semibold transition ${
                tab === t.value ? 'border-navy text-white dark:border-brand' : 'border-line text-fg hover:border-fg/40'
              }`}
            >
              {tab === t.value && <motion.span layoutId="insight-tab" className="absolute inset-0 rounded-[3px] bg-navy dark:bg-brand" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      )}
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((x) => (
            <motion.div
              key={x.id}
              layout
              className="relative"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <InsightCard x={x} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
