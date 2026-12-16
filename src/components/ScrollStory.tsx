'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { asset } from '@/lib/asset'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { k: '01', title: 'Collect', text: 'Connect every source — databases, SaaS tools, sensors, files — through resilient, observable pipelines.' },
  { k: '02', title: 'Unify', text: 'Model, clean and govern it in one trusted layer, so every team works from the same truth.' },
  { k: '03', title: 'Understand', text: 'Dashboards, forecasting and machine learning that surface what matters, not just what happened.' },
  { k: '04', title: 'Act', text: 'Put intelligence into products and workflows, with automation that closes the loop in real time.' },
]

/** Apple-style pinned section: the panel stays put while the story advances with scroll. */
export default function ScrollStory() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>('[data-step]')
        const dots = gsap.utils.toArray<HTMLElement>('[data-dot]')
        gsap.set(items.slice(1), { autoAlpha: 0, y: 40 })
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * steps.length}`,
            pin: true,
            scrub: 0.6,
          },
        })
        tl.to('[data-progress]', { scaleX: 1, ease: 'none', duration: steps.length - 1 }, 0)
        tl.to('[data-orb]', { rotate: 270, scale: 1.25, ease: 'none', duration: steps.length - 1 }, 0)
        items.forEach((el, i) => {
          if (i === 0) return
          tl.to(items[i - 1], { autoAlpha: 0, y: -40, duration: 0.25 }, i - 0.5)
          tl.to(el, { autoAlpha: 1, y: 0, duration: 0.3 }, i - 0.22)
          tl.to(dots[i], { backgroundColor: 'var(--brand)', duration: 0.2 }, i - 0.3)
        })
      }, root)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="relative overflow-hidden bg-bg-soft md:h-screen">
      <div className="container-x grid h-full items-center gap-12 py-24 md:grid-cols-2 md:py-0">
        <div className="relative">
          <p className="eyebrow mb-4">How we work</p>
          <h2 className="h2 mb-10">From raw data to <span className="text-gradient">real outcomes.</span></h2>
          <div className="relative md:h-48">
            {steps.map((s) => (
              <div key={s.k} data-step className="mb-10 md:absolute md:inset-0 md:mb-0">
                <p className="mb-2 font-mono text-sm text-brand">{s.k}</p>
                <h3 className="mb-3 text-3xl font-semibold tracking-tight">{s.title}</h3>
                <p className="lead max-w-md">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 hidden items-center gap-4 md:flex">
            <div className="flex gap-2">
              {steps.map((s, i) => (
                <span key={s.k} data-dot className={`size-2 rounded-full ${i === 0 ? 'bg-brand' : 'bg-line'}`} />
              ))}
            </div>
            <div className="h-px flex-1 bg-line">
              <div data-progress className="h-px origin-left scale-x-0 bg-brand" />
            </div>
          </div>
        </div>
        <div className="relative hidden aspect-square items-center justify-center md:flex">
          <div data-orb className="relative size-[78%]">
            {[0, 1, 2].map((r) => (
              <div
                key={r}
                className="absolute rounded-full border border-line"
                style={{ inset: `${r * 15}%`, borderStyle: r === 1 ? 'dashed' : 'solid' }}
              />
            ))}
            <div className="absolute inset-[7%] rounded-full border-2 border-transparent border-t-brand/70 border-r-brand-2/40" />
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className="absolute size-2.5 rounded-full"
                style={{
                  left: `${50 + 46 * Math.cos((i / 10) * Math.PI * 2)}%`,
                  top: `${50 + 46 * Math.sin((i / 10) * Math.PI * 2)}%`,
                  background: i % 2 ? 'var(--brand)' : 'var(--brand-2)',
                  transform: 'translate(-50%,-50%)',
                }}
              />
            ))}
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative size-[24%]">
              <div
                className="absolute -inset-[30%] rounded-full blur-2xl"
                style={{ background: 'linear-gradient(135deg, var(--brand), var(--brand-2))', opacity: 0.5 }}
              />
              <div className="absolute inset-0 grid place-items-center rounded-full bg-card shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset('/brand/icon.png')} alt="" className="w-[62%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
