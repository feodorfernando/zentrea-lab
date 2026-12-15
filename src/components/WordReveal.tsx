'use client'

import { motion } from 'motion/react'

/** Headline that rises in word by word. Words wrapped in *asterisks* get the brand gradient. */
export default function WordReveal({
  text,
  className = '',
  delay = 0,
  as: Tag = 'h1',
}: {
  text: string
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'p'
}) {
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => {
        const accent = /^\*.*\*[.,!?]?$/.test(w)
        const clean = w.replace(/\*/g, '')
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${accent ? 'text-gradient' : ''}`}
              initial={{ y: '105%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {clean}
              {i < words.length - 1 && ' '}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}
