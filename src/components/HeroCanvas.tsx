'use client'

import { useEffect, useRef } from 'react'

type P = { x: number; y: number; vx: number; vy: number; r: number }
type Packet = { a: number; b: number; t: number; speed: number }

/** A living data network: drifting nodes, connections and packets travelling between them. */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true
    let pts: P[] = []
    let packets: Packet[] = []
    const mouse = { x: -9999, y: -9999 }
    let colors = { a: '#3b5bfd', b: '#00b3a4', line: 'rgba(0,0,0,0.08)' }

    const readColors = () => {
      const s = getComputedStyle(document.documentElement)
      const dark = document.documentElement.classList.contains('dark')
      colors = {
        a: s.getPropertyValue('--brand').trim() || '#3b5bfd',
        b: s.getPropertyValue('--brand-2').trim() || '#00b3a4',
        line: dark ? 'rgba(170,205,255,' : 'rgba(21,97,214,',
      }
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(110, (w * h) / 11000))
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
      }))
      packets = []
    }

    const LINK = 130
    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = mouse.x - p.x, dy = mouse.y - p.y
        const d = Math.hypot(dx, dy)
        if (d < 180) {
          p.x += (dx / d) * 0.35
          p.y += (dy / d) * 0.35
        }
      }
      // connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            ctx.strokeStyle = `${colors.line}${(1 - d / LINK) * 0.22})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
            if (!reduce && packets.length < 26 && Math.random() < 0.0009) {
              packets.push({ a: i, b: j, t: 0, speed: 0.008 + Math.random() * 0.012 })
            }
          }
        }
      }
      // nodes
      for (const p of pts) {
        ctx.fillStyle = `${colors.line}0.45)`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      // packets
      packets = packets.filter((k) => k.t <= 1)
      for (const k of packets) {
        k.t += k.speed
        const a = pts[k.a], b = pts[k.b]
        if (!a || !b) continue
        const x = a.x + (b.x - a.x) * k.t
        const y = a.y + (b.y - a.y) * k.t
        const g = ctx.createRadialGradient(x, y, 0, x, y, 10)
        g.addColorStop(0, k.a % 2 ? colors.a : colors.b)
        g.addColorStop(1, 'transparent')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, 10, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce && visible) raf = requestAnimationFrame(frame)
    }

    readColors()
    resize()
    frame()

    const ro = new ResizeObserver(() => { resize(); if (reduce) frame() })
    ro.observe(canvas)
    const mo = new MutationObserver(() => { readColors(); if (reduce) frame() })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(frame)
    })
    io.observe(canvas)
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => { mouse.x = mouse.y = -9999 }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
}
