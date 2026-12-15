/**
 * Fills the CMS with starter content.  Run:  npm run seed
 * Safe to re-run: existing items (matched by slug) are skipped.
 * Optional: set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to also create an admin login.
 */
import config from '@payload-config'
import { getPayload } from 'payload'
import { productContent, products, settings, solutionContent, solutions, toSlug } from '../content/demo'

async function run() {
  const payload = await getPayload({ config })

  for (const [i, s] of solutions.entries()) {
    const slug = toSlug(s.title)
    const exists = await payload.find({ collection: 'solutions', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (exists.docs.length) continue
    await payload.create({
      collection: 'solutions',
      data: {
        ...s, slug, order: i, featured: true, _status: 'published',
        accent: s.accent as 'blue',
        content: solutionContent(s.summary),
      },
    })
    payload.logger.info(`Created solution: ${s.title}`)
  }

  for (const [i, p] of products.entries()) {
    const slug = toSlug(p.name)
    const exists = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (exists.docs.length) continue
    await payload.create({
      collection: 'products',
      data: {
        ...p, slug, order: i, featured: true, _status: 'published',
        accent: p.accent as 'blue',
        ctaLabel: 'Request a demo', ctaUrl: '/contact',
        content: productContent(p.summary),
      },
    })
    payload.logger.info(`Created product: ${p.name}`)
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
