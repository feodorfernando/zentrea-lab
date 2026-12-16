'use client'

import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'

type Step = { title: string; description?: string | null; id?: string | null }

/** Numbered steps on a vertical line that "draws" itself as you scroll. */
export default function Steps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <ol ref={ref} className="relative space-y-12 pl-14 sm:pl-20">
      <span className="absolute top-2 bottom-2 left-[19px] w-px bg-line sm:left-[23px]" />
      <motion.span
        style={{ scaleY }}
        className="absolute top-2 bottom-2 left-[19px] w-px origin-top bg-gradient-to-b from-brand to-brand-2 sm:left-[23px]"
      />
      {steps.map((s, i) => (
        <motion.li
          key={s.id ?? i}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <span className="absolute top-0 -left-14 grid size-10 place-items-center rounded-full border border-line bg-card font-mono text-sm text-brand shadow-sm sm:-left-20 sm:size-12">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h3>
          {s.description && <p className="lead mt-2 max-w-xl">{s.description}</p>}
        </motion.li>
      ))}
    </ol>
  )
}
