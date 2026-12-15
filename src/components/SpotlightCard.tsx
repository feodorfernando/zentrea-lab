'use client'

import { motion, useMotionTemplate, useMotionValue } from 'motion/react'

/** Card with a soft light that follows the cursor, plus a subtle lift on hover. */
export default function SpotlightCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, color-mix(in oklab, var(--brand) 14%, transparent), transparent 70%)`
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - r.left)
        y.set(e.clientY - r.top)
      }}
      onPointerLeave={() => {
        x.set(-400)
        y.set(-400)
      }}
      className={`card group relative overflow-hidden ${className}`}
    >
      <motion.div className="pointer-events-none absolute inset-0 z-10" style={{ background: bg }} />
      {children}
    </motion.div>
  )
}
