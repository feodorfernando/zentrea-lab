import Link from 'next/link'
import CTA from '@/components/CTA'
import PageHeader from '@/components/PageHeader'
import Parallax from '@/components/Parallax'
import Reveal from '@/components/Reveal'
import Visual from '@/components/Visual'
import { getProducts } from '@/lib/cms'

export const metadata = { title: 'Products' }

export default async function ProductsPage() {
  const products = await getProducts()
  return (
    <>
      <PageHeader eyebrow="Products" title="Tools we built because we *needed* them." lead="Battle-tested on client projects, now available for your team." />
      <section className="container-x space-y-6">
        {products.map((p, i) => (
          <Reveal key={p.id}>
            <Link href={`/products/${p.slug}`} className="card group grid overflow-hidden md:grid-cols-5">
              <Parallax className={`min-h-64 md:col-span-3 ${i % 2 ? 'md:order-2' : ''}`}>
                <Visual image={p.image} accent={p.accent} seed={p.name} className="h-full min-h-64" sizes="(min-width:768px) 60vw, 100vw" />
              </Parallax>
              <div className="flex flex-col justify-center p-8 sm:p-12 md:col-span-2">
                {p.category && <p className="eyebrow mb-2">{p.category}</p>}
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h2>
                {p.tagline && <p className="mt-2 text-lg text-fg/80">{p.tagline}</p>}
                <p className="mt-3 text-muted">{p.summary}</p>
                <span className="mt-6 text-sm font-medium transition-transform duration-300 group-hover:translate-x-1">Discover {p.name} →</span>
              </div>
            </Link>
          </Reveal>
        ))}
        {products.length === 0 && <p className="text-muted">No products published yet.</p>}
      </section>
      <CTA />
    </>
  )
}
