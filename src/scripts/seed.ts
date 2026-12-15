/**
 * Fills the CMS with starter content.  Run:  npm run seed
 * Safe to re-run: existing items (matched by slug) are skipped.
 * Optional: set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to also create an admin login.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const rt = (...paragraphs: string[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: paragraphs.map((text) =>
      text.startsWith('## ')
        ? {
            type: 'heading', tag: 'h2', format: '', indent: 0, version: 1, direction: 'ltr',
            children: [{ type: 'text', text: text.slice(3), format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
          }
        : {
            type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0, textStyle: '',
            children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
          },
    ),
  },
})

const solutions = [
  {
    title: 'Data Engineering', tagline: 'Pipelines that never sleep.', accent: 'blue',
    summary: 'Modern ELT pipelines, lakehouse architecture and real-time streaming — reliable, observable and cost-efficient.',
    features: [
      { title: 'Lakehouse architecture', description: 'Open formats on cloud storage with warehouse-grade performance.' },
      { title: 'Streaming ingestion', description: 'Kafka and CDC pipelines that keep data fresh to the second.' },
      { title: 'Data observability', description: 'Freshness, volume and schema checks that alert before users notice.' },
    ],
  },
  {
    title: 'AI & Machine Learning', tagline: 'Intelligence, in production.', accent: 'violet',
    summary: 'From forecasting to generative AI assistants — models that are monitored, explainable and wired into real workflows.',
    features: [
      { title: 'Generative AI & RAG', description: 'Assistants grounded in your own documents and data.' },
      { title: 'Forecasting', description: 'Demand, revenue and capacity predictions you can trust.' },
      { title: 'MLOps', description: 'Versioned, tested and monitored models with automatic retraining.' },
    ],
  },
  {
    title: 'Analytics & BI', tagline: 'Answers at a glance.', accent: 'teal',
    summary: 'Semantic layers, metrics and dashboards that give every team one consistent version of the truth.',
    features: [
      { title: 'Metrics layer', description: 'Define KPIs once, use them everywhere.' },
      { title: 'Executive dashboards', description: 'Beautiful, fast dashboards designed around decisions.' },
      { title: 'Self-service', description: 'Let teams explore safely without waiting on analysts.' },
    ],
  },
  {
    title: 'Cloud Data Platforms', tagline: 'Scale without the sprawl.', accent: 'amber',
    summary: 'Design, migration and optimisation on AWS, Azure and Google Cloud — infrastructure as code from day one.',
    features: [
      { title: 'Migration', description: 'Move legacy warehouses with zero-downtime cutovers.' },
      { title: 'FinOps', description: 'Cut cloud data spend with usage-aware optimisation.' },
      { title: 'Infrastructure as code', description: 'Reproducible environments with Terraform.' },
    ],
  },
  {
    title: 'Data Governance', tagline: 'Trust, built in.', accent: 'rose',
    summary: 'Catalogues, lineage, access policies and privacy controls that keep you compliant without slowing you down.',
    features: [
      { title: 'Data catalogue & lineage', description: 'Know where every number comes from.' },
      { title: 'Access control', description: 'Fine-grained, auditable permissions.' },
      { title: 'Privacy & compliance', description: 'GDPR-ready masking and retention policies.' },
    ],
  },
  {
    title: 'IoT & Telemetry', tagline: 'Every signal, understood.', accent: 'teal',
    summary: 'Ingest and analyse high-volume sensor and device data for monitoring, maintenance and optimisation.',
    features: [
      { title: 'Time-series storage', description: 'Billions of points, queried in milliseconds.' },
      { title: 'Anomaly detection', description: 'Spot failures before they happen.' },
      { title: 'Edge to cloud', description: 'Secure pipelines from devices to dashboards.' },
    ],
  },
]

const products = [
  {
    name: 'Zentrea Flow', category: 'Data pipeline platform', tagline: 'Every source. One flow.', accent: 'blue',
    summary: 'A visual, code-friendly pipeline builder with 200+ connectors, built-in quality checks and real-time monitoring.',
    features: [
      { title: '200+ connectors', description: 'Databases, SaaS apps, files and event streams.' },
      { title: 'Quality gates', description: 'Bad data is caught and quarantined automatically.' },
      { title: 'Live lineage', description: 'See exactly how data moves through your stack.' },
    ],
  },
  {
    name: 'Zentrea Insight', category: 'Analytics & AI', tagline: 'Ask your data anything.', accent: 'violet',
    summary: 'Natural-language analytics on top of your warehouse — ask a question, get a governed, explainable answer and chart.',
    features: [
      { title: 'Natural-language queries', description: 'Plain-English questions, SQL-accurate answers.' },
      { title: 'Governed metrics', description: 'Answers always use your approved definitions.' },
      { title: 'Shareable stories', description: 'Turn findings into live, interactive reports.' },
    ],
  },
]

async function run() {
  const payload = await getPayload({ config })

  for (const [i, s] of solutions.entries()) {
    const slug = s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
    const exists = await payload.find({ collection: 'solutions', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (exists.docs.length) continue
    await payload.create({
      collection: 'solutions',
      data: {
        ...s, slug, order: i, featured: true, _status: 'published',
        accent: s.accent as 'blue',
        content: rt(
          '## Our approach',
          `${s.summary} We start with a short discovery sprint to understand your sources, users and goals, then deliver in small, measurable increments.`,
          'Every engagement ends with documentation, training and a platform your team can confidently own.',
        ),
      },
    })
    payload.logger.info(`Created solution: ${s.title}`)
  }

  for (const [i, p] of products.entries()) {
    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const exists = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (exists.docs.length) continue
    await payload.create({
      collection: 'products',
      data: {
        ...p, slug, order: i, featured: true, _status: 'published',
        accent: p.accent as 'blue',
        ctaLabel: 'Request a demo', ctaUrl: '/contact',
        content: rt('## Built for teams', `${p.summary} Deploy in your own cloud or use our managed service.`),
      },
    })
    payload.logger.info(`Created product: ${p.name}`)
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      heroEyebrow: 'Data engineering · AI · Analytics',
      heroTitle: 'Data, made beautifully useful.',
      heroSubtitle:
        'Zentrea Lab builds the platforms, pipelines and intelligence that turn scattered data into decisions — at any scale.',
      stats: [
        { value: 2.4, suffix: 'B+', label: 'Records processed daily' },
        { value: 99.98, suffix: '%', label: 'Pipeline uptime' },
        { value: 40, suffix: '+', label: 'Data products shipped' },
        { value: 6, suffix: 'x', label: 'Faster time to insight' },
      ],
      email: 'hello@zentrealab.com',
      socials: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/' }],
    },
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
