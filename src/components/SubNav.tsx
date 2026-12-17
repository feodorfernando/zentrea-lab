'use client'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

/** Sticky in-page navigation (Overview · Features · …) that highlights the section in view. */
export default function SubNav({ title, sections, action }: { title: string; sections: { id: string; label: string }[]; action?: React.ReactNode }) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-120px 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [sections])

  return (
    <div className="glass sticky top-14 z-40 border-y border-line">
      <div className="container-x flex h-14 items-center justify-between gap-4">
        <span className="hidden font-display font-bold text-fg sm:block">{title}</span>
        <nav className="-mx-2 flex gap-1 overflow-x-auto text-sm font-medium [&::-webkit-scrollbar]:hidden">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={`relative whitespace-nowrap px-3 py-4 transition ${active === s.id ? 'text-brand' : 'text-text hover:text-fg'}`}>
              {s.label}
              {active === s.id && <motion.span layoutId="subnav-line" className="absolute inset-x-3 bottom-0 h-0.5 bg-brand" />}
            </a>
          ))}
        </nav>
        {action && <div className="hidden shrink-0 md:block [&_.btn-primary]:!py-1.5 [&_.btn-primary]:text-[13px]">{action}</div>}
      </div>
    </div>
  )
}
