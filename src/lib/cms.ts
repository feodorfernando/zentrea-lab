import 'server-only'
import { connection } from 'next/server'
import { cache } from 'react'
import * as demo from '@/content/demo'
import { asset } from '@/lib/asset'
import type { Document, Insight, Media, Partner, Product, SiteSetting, Solution } from '@/payload-types'

/**
 * STATIC_SITE=1 builds a plain static site (e.g. for GitHub Pages) from src/content/demo.ts.
 * Otherwise content comes live from Payload CMS (the admin panel).
 */
export const isStatic = process.env.STATIC_SITE === '1'

export const payload = cache(async () => {
  const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')])
  return getPayload({ config })
})

/* ---------- static content ---------- */
const now = new Date(0).toISOString()
let fileId = 1
const media = (path: string, alt: string): Media => ({
  id: fileId++, alt, url: asset(path), filename: path.split('/').pop(), width: 1600, height: 1000, updatedAt: now, createdAt: now,
})
const doc = (path: string, title: string): Document => ({
  id: fileId++, title, url: asset(path), filename: path.split('/').pop(),
  mimeType: path.endsWith('.pdf') ? 'application/pdf' : 'image/png', updatedAt: now, createdAt: now,
})
const solutionImages: Record<string, string> = {
  'data-engineering': '/images/data-engineering.jpg',
  'ai-machine-learning': '/images/ai-machine-learning.jpg',
  'analytics-bi': '/images/analytics-bi.jpg',
  'cloud-data-platforms': '/images/cloud-platforms.jpg',
  'data-governance': '/images/data-governance.jpg',
}
const withIds = <T extends object>(items: T[], prefix: string | number) => items.map((x, j) => ({ ...x, id: `${prefix}-${j}` }))

const staticSolutions: Solution[] = demo.solutions.map((s, i) => {
  const slug = demo.toSlug(s.title)
  return {
    ...s,
    id: i + 1,
    slug,
    order: i,
    featured: true,
    accent: s.accent as Solution['accent'],
    image: solutionImages[slug] ? media(solutionImages[slug], s.title) : null,
    content: demo.solutionContent(s.summary) as unknown as Solution['content'],
    challenge: { ...s.challenge, points: withIds(s.challenge.points, `c${i}`) },
    approach: { ...s.approach, steps: withIds(s.approach.steps, `a${i}`) },
    benefits: withIds(s.benefits, `b${i}`) as Solution['benefits'],
    features: withIds(s.features, `f${i}`) as Solution['features'],
    _status: 'published',
    createdAt: now,
    updatedAt: now,
  }
})
const staticProducts: Product[] = demo.products.map((p, i) => ({
  ...p,
  id: i + 1,
  slug: demo.toSlug(p.name),
  order: i,
  featured: true,
  accent: p.accent as Product['accent'],
  image: media(p.image, p.name),
  ctaLabel: 'Request a demo',
  ctaUrl: '/contact',
  content: null,
  overview: { intro: p.overview.intro, highlights: p.overview.highlights.map((text, j) => ({ text, id: `h${i}-${j}` })) },
  features: withIds(p.features, `f${i}`),
  benefits: withIds(p.benefits, `b${i}`),
  productSheet: { title: p.productSheet.title, description: p.productSheet.description, file: doc(p.productSheet.file, p.productSheet.title) },
  _status: 'published',
  createdAt: now,
  updatedAt: now,
}))
const staticInsights: Insight[] = demo.insights.map((x, i) => {
  const slug = demo.toSlug(x.title)
  return {
    id: i + 1,
    slug,
    title: x.title,
    type: x.type,
    publishedAt: new Date(x.publishedAt).toISOString(),
    readTime: x.readTime,
    summary: x.summary,
    cover: media(`/insights/${slug}-cover.jpg`, x.title),
    file: doc(`/insights/${slug}.${x.type === 'infographic' ? 'png' : 'pdf'}`, x.title),
    products: staticProducts.filter((p) => x.products.includes(p.name)),
    solutions: staticSolutions.filter((s) => x.solutions.includes(s.title)),
    featured: true,
    _status: 'published' as const,
    createdAt: now,
    updatedAt: now,
  }
}).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
const staticPartners: Partner[] = demo.partners.map((p, i) => ({
  ...p,
  id: i + 1,
  order: i,
  logo: p.logo ? media(p.logo, p.name) : null,
  createdAt: now,
  updatedAt: now,
}))
const staticSettings: SiteSetting = {
  id: 1,
  ...demo.settings,
  stats: demo.settings.stats.map((s, i) => ({ ...s, id: String(i) })),
  socials: demo.settings.socials.map((s, i) => ({ ...s, id: String(i) })),
}

/* ---------- queries ---------- */
const published = { _status: { equals: 'published' } } as const

export const getSolutions = cache(async (opts: { featured?: boolean } = {}): Promise<Solution[]> => {
  if (isStatic) return staticSolutions.filter((s) => !opts.featured || s.featured)
  await connection() // always render fresh CMS content
  const res = await (await payload()).find({
    collection: 'solutions',
    where: opts.featured ? { and: [published, { featured: { equals: true } }] } : published,
    sort: 'order',
    depth: 1,
    limit: 100,
  })
  return res.docs
})

export const getSolution = cache(async (slug: string): Promise<Solution | null> => {
  if (isStatic) return staticSolutions.find((s) => s.slug === slug) ?? null
  await connection()
  const res = await (await payload()).find({
    collection: 'solutions',
    where: { and: [published, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  })
  return res.docs[0] ?? null
})

export const getProducts = cache(async (opts: { featured?: boolean } = {}): Promise<Product[]> => {
  if (isStatic) return staticProducts.filter((p) => !opts.featured || p.featured)
  await connection()
  const res = await (await payload()).find({
    collection: 'products',
    where: opts.featured ? { and: [published, { featured: { equals: true } }] } : published,
    sort: 'order',
    depth: 1,
    limit: 100,
  })
  return res.docs
})

export const getProduct = cache(async (slug: string): Promise<Product | null> => {
  if (isStatic) return staticProducts.find((p) => p.slug === slug) ?? null
  await connection()
  const res = await (await payload()).find({
    collection: 'products',
    where: { and: [published, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  })
  return res.docs[0] ?? null
})

export const getSettings = cache(async (): Promise<SiteSetting> => {
  if (isStatic) return staticSettings
  await connection()
  return (await payload()).findGlobal({ slug: 'site-settings' })
})

const relId = (r: number | { id: number }) => (typeof r === 'object' ? r.id : r)

export const getInsights = cache(
  async (opts: { product?: number; solution?: number; limit?: number } = {}): Promise<Insight[]> => {
    if (isStatic) {
      return staticInsights
        .filter((x) => !opts.product || (x.products ?? []).some((r) => relId(r) === opts.product))
        .filter((x) => !opts.solution || (x.solutions ?? []).some((r) => relId(r) === opts.solution))
        .slice(0, opts.limit ?? 100)
    }
    await connection()
    const and: object[] = [published]
    if (opts.product) and.push({ products: { contains: opts.product } })
    if (opts.solution) and.push({ solutions: { contains: opts.solution } })
    const res = await (await payload()).find({
      collection: 'insights',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      where: { and } as any,
      sort: '-publishedAt',
      depth: 1,
      limit: opts.limit ?? 100,
    })
    return res.docs
  },
)

export const getPartners = cache(async (): Promise<Partner[]> => {
  if (isStatic) return staticPartners
  await connection()
  const res = await (await payload()).find({ collection: 'partners', sort: 'order', depth: 1, limit: 200 })
  return res.docs
})

/** Slugs to pre-build in static mode; in CMS mode pages render on demand. */
export const solutionParams = async () => (isStatic ? staticSolutions.map((s) => ({ slug: s.slug! })) : [])
export const productParams = async () => (isStatic ? staticProducts.map((p) => ({ slug: p.slug! })) : [])
