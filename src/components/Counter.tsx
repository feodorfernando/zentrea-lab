'use client'

import { animate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'

export default function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  useEffect(() => {
    if (!inView || !ref.current) return
    const decimals = Number.isInteger(value) ? 0 : 1
    const ctl = animate(0, value, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals }) + suffix
      },
    })
    return () => ctl.stop()
  }, [inView, value, suffix])
  return <span ref={ref}>0{suffix}</span>
}
