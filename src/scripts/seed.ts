/**
 * Fills the CMS with starter content.  Run:  npm run seed
 * Safe to re-run: existing items (matched by slug) are skipped, or refreshed with SEED_UPDATE=1.
 * Optional: set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to also create an admin login.
 */
import config from '@payload-config'
import path from 'node:path'
import { getPayload } from 'payload'
import { insights, partners, products, settings, solutionContent, solutions, toSlug } from '../content/demo'

const solutionImages: Record<string, string> = {
  'data-engineering': '/images/data-engineering.jpg',
  'ai-machine-learning': '/images/ai-machine-learning.jpg',
  'analytics-bi': '/images/analytics-bi.jpg',
  'cloud-data-platforms': '/images/cloud-platforms.jpg',
  'data-governance': '/images/data-governance.jpg',
}

async function run() {
  const payload = await getPayload({ config })

  /** Uploads a file from /public once, and returns its id. */
  const upload = async (collection: 'media' | 'documents', file: string, label: string) => {
    const filename = path.basename(file)
    const found = await payload.find({ collection, where: { filename: { equals: filename } }, limit: 1 })
    if (found.docs.length) return found.docs[0].id
    const data = collection === 'media' ? { alt: label } : { title: label }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const created = await payload.create({ collection, data: data as any, filePath: path.resolve('public' + file) })
    return created.id
  }

  for (const [i, s] of solutions.entries()) {
    const slug = toSlug(s.title)
    const exists = await payload.find({ collection: 'solutions', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (exists.docs.length && !process.env.SEED_UPDATE) continue
    const data = {
        ...s, slug, order: i, featured: true, _status: 'published' as const,
        accent: s.accent as 'blue',
        image: solutionImages[slug] ? await upload('media', solutionImages[slug], s.title) : undefined,
        content: solutionContent(s.summary),
    }
    if (exists.docs.length) await payload.update({ collection: 'solutions', id: exists.docs[0].id, data })
    else await payload.create({ collection: 'solutions', data })
    payload.logger.info(`${exists.docs.length ? 'Updated' : 'Created'} solution: ${s.title}`)
  }

  for (const [i, p] of products.entries()) {
    const slug = toSlug(p.name)
    const exists = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (exists.docs.length && !process.env.SEED_UPDATE) continue
    const data = {
        ...p, slug, order: i, featured: true, _status: 'published' as const,
        accent: p.accent as 'blue',
        ctaLabel: 'Request a demo', ctaUrl: '/contact',
        image: await upload('media', p.image, p.name),
        overview: { intro: p.overview.intro, highlights: p.overview.highlights.map((text) => ({ text })) },
        productSheet: { ...p.productSheet, file: await upload('documents', p.productSheet.file, p.productSheet.title) },
    }
    if (exists.docs.length) await payload.update({ collection: 'products', id: exists.docs[0].id, data })
    else await payload.create({ collection: 'products', data })
    payload.logger.info(`${exists.docs.length ? 'Updated' : 'Created'} product: ${p.name}`)
  }

  const ids = async (collection: 'products' | 'solutions', titles: string[]) =>
    (await Promise.all(titles.map((t) => payload.find({ collection, where: { slug: { equals: toSlug(t) } }, limit: 1, draft: true }))))
      .flatMap((r) => r.docs.map((d) => d.id))

  for (const x of insights) {
    const slug = toSlug(x.title)
    const exists = await payload.find({ collection: 'insights', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (exists.docs.length && !process.env.SEED_UPDATE) continue
    const data = {
      title: x.title, slug, type: x.type, summary: x.summary, readTime: x.readTime,
      publishedAt: new Date(x.publishedAt).toISOString(), featured: true, _status: 'published' as const,
      cover: await upload('media', `/insights/${slug}-cover.jpg`, x.title),
      file: await upload('documents', `/insights/${slug}.${x.type === 'infographic' ? 'png' : 'pdf'}`, x.title),
      products: await ids('products', x.products),
      solutions: await ids('solutions', x.solutions),
    }
    if (exists.docs.length) await payload.update({ collection: 'insights', id: exists.docs[0].id, data })
    else await payload.create({ collection: 'insights', data })
    payload.logger.info(`${exists.docs.length ? 'Updated' : 'Created'} insight: ${x.title}`)
  }

  for (const [i, p] of partners.entries()) {
    const exists = await payload.find({ collection: 'partners', where: { name: { equals: p.name } }, limit: 1 })
    if (exists.docs.length) continue
    await payload.create({
      collection: 'partners',
      data: { ...p, order: i, logo: p.logo ? await upload('media', p.logo, p.name) : undefined },
    })
    payload.logger.info(`Created partner: ${p.name}`)
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: settings,
  })

  const { SEED_ADMIN_EMAIL: email, SEED_ADMIN_PASSWORD: password } = process.env
  if (email && password) {
    const u = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
    if (!u.docs.length) {
      await payload.create({ collection: 'users', data: { email, password, role: 'admin', name: 'Admin' } })
      payload.logger.info(`Created admin user: ${email}`)
    }
  }

  payload.logger.info('Seed complete.')
  process.exit(0)
}

try {
  await run()
} catch (e) {
  console.error(e)
  process.exit(1)
}
