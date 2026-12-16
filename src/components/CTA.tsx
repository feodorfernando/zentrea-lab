import Link from 'next/link'
import Magnetic from './Magnetic'
import Reveal from './Reveal'
import WordReveal from './WordReveal'

export default function CTA() {
  return (
    <section className="container-x py-28 sm:py-36">
      <div className="noise relative overflow-hidden rounded-[36px] bg-gradient-to-br from-brand-deep via-brand to-[#2f8cf0] px-6 py-20 text-center text-white sm:px-16 sm:py-28">
        <div
          className="absolute -top-1/2 left-1/2 h-[140%] w-[90%] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(closest-side, rgb(255 255 255 / 0.35), transparent), radial-gradient(closest-side at 70% 60%, var(--brand-2), transparent)' }}
        />
        <div className="relative">
          <WordReveal as="h2" text="Let’s build what your data deserves." className="h2 mx-auto max-w-3xl" />
          <Reveal delay={0.3}>
            <p className="mx-auto mt-5 max-w-xl text-lg opacity-70">
              Tell us where you are today. We’ll show you what’s possible in the next 90 days.
            </p>
            <div className="mt-10">
              <Magnetic>
                <Link href="/contact" className="btn bg-white text-brand-deep hover:bg-white/90">
                  Start a conversation <span aria-hidden>→</span>
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
