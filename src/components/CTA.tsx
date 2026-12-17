import Link from 'next/link'
import Arc from './Arc'
import Reveal from './Reveal'

/** Closing "talk to us" band: navy with a blue arc, text left, actions right. */
export default function CTA({
  title = 'Ready to connect with our experts?',
  text = 'Tell us where you are today. We’ll show you what’s possible in the next 90 days.',
}: { title?: string; text?: string }) {
  return (
    <section className="band">
      <Arc className="-bottom-[680px] -left-[460px] size-[760px] opacity-90" />
      <div className="container-x relative grid items-center gap-10 py-20 sm:py-24 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="eyebrow mb-4">Contact us</p>
          <h2 className="h2 max-w-2xl">{title}</h2>
          <p className="mt-4 max-w-xl text-lg text-white/75">{text}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap gap-3 md:justify-end">
          <Link href="/contact" className="btn bg-brand text-white hover:bg-white hover:text-navy">
            Contact our experts <span aria-hidden>›</span>
          </Link>
          <Link href="/products" className="btn border border-white/30 text-white hover:bg-white/10">
            Explore products
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
