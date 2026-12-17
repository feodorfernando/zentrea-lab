/**
 * Starter content. Used by `npm run seed` to fill the CMS, and as the site's content
 * when it is built as a static site (GitHub Pages), where there is no CMS.
 */
export const rt = (...paragraphs: string[]) => ({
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

type Item = { title: string; description: string }
type Story = {
  challenge: { intro: string; points: Item[] }
  approach: { intro: string; steps: Item[] }
  benefits: (Item & { value?: string })[]
}

export const solutions: ({ title: string; tagline: string; accent: string; summary: string; features: Item[] } & Story)[] = [
  {
    title: 'Data Engineering', tagline: 'Pipelines that never sleep.', accent: 'blue',
    summary: 'Modern ELT pipelines, lakehouse architecture and real-time streaming — reliable, observable and cost-efficient.',
    challenge: {
      intro: 'Your data lives in dozens of systems, arrives late, breaks without warning — and every report starts with a manual export.',
      points: [
        { title: 'Fragile pipelines', description: 'Scripts and one-off jobs fail silently, and nobody notices until a dashboard is wrong.' },
        { title: 'Data silos', description: 'ERP, CRM, finance and operations each hold a different version of the truth.' },
        { title: 'Rising cloud costs', description: 'Warehouses grow without control, and nobody can say which workload costs what.' },
      ],
    },
    approach: {
      intro: 'We design a modern, governed data platform — then build it in small, measurable increments.',
      steps: [
        { title: 'Assess', description: 'Map every source, consumer and SLA, and find the quick wins.' },
        { title: 'Architect', description: 'Design a lakehouse with open formats, clear layers and infrastructure as code.' },
        { title: 'Build & automate', description: 'Batch and streaming pipelines with tests, monitoring and automatic recovery.' },
        { title: 'Hand over', description: 'Documentation, training and run-books so your team owns it with confidence.' },
      ],
    },
    benefits: [
      { value: '80%', title: 'Less manual data work', description: 'Automated ingestion replaces spreadsheets and exports.' },
      { value: '99.9%', title: 'Pipeline reliability', description: 'Observability catches issues before your users do.' },
      { value: '35%', title: 'Lower platform costs', description: 'Right-sized compute and storage, with cost visibility per team.' },
    ],
    features: [
      { title: 'Lakehouse architecture', description: 'Open formats on cloud storage with warehouse-grade performance.' },
      { title: 'Streaming ingestion', description: 'Kafka and CDC pipelines that keep data fresh to the second.' },
      { title: 'Data observability', description: 'Freshness, volume and schema checks that alert before users notice.' },
    ],
  },
  {
    title: 'AI & Machine Learning', tagline: 'Intelligence, in production.', accent: 'violet',
    summary: 'From forecasting to generative AI assistants — models that are monitored, explainable and wired into real workflows.',
    challenge: {
      intro: 'Most AI projects never leave the notebook. The ones that do are hard to trust, hard to explain and hard to maintain.',
      points: [
        { title: 'Stuck in pilots', description: 'Promising prototypes never reach production or real users.' },
        { title: 'Black-box decisions', description: 'Teams can’t explain or audit why a model made a prediction.' },
        { title: 'Model drift', description: 'Accuracy quietly degrades as the business and its data change.' },
      ],
    },
    approach: {
      intro: 'We start from the business decision, not the algorithm — and engineer AI that runs reliably every day.',
      steps: [
        { title: 'Use-case discovery', description: 'Rank opportunities by value, feasibility and data readiness.' },
        { title: 'Prototype fast', description: 'A working model on your data in weeks, measured against a clear baseline.' },
        { title: 'Productionise', description: 'Versioned, tested models with APIs, guardrails and human review where needed.' },
        { title: 'Monitor & improve', description: 'Drift detection and automatic retraining keep results accurate.' },
      ],
    },
    benefits: [
      { value: '25%', title: 'Better forecast accuracy', description: 'Plan inventory, staff and capacity with more confidence.' },
      { value: '10x', title: 'Faster answers', description: 'AI assistants grounded in your own documents and data.' },
      { value: '100%', title: 'Auditable decisions', description: 'Every prediction is logged, explainable and traceable.' },
    ],
    features: [
      { title: 'Generative AI & RAG', description: 'Assistants grounded in your own documents and data.' },
      { title: 'Forecasting', description: 'Demand, revenue and capacity predictions you can trust.' },
      { title: 'MLOps', description: 'Versioned, tested and monitored models with automatic retraining.' },
    ],
  },
  {
    title: 'Analytics & BI', tagline: 'Answers at a glance.', accent: 'teal',
    summary: 'Semantic layers, metrics and dashboards that give every team one consistent version of the truth.',
    challenge: {
      intro: 'Every meeting starts with a debate about whose numbers are right — and the answer is usually “it depends on the spreadsheet”.',
      points: [
        { title: 'Conflicting KPIs', description: 'The same metric is calculated five different ways across teams.' },
        { title: 'Slow reporting', description: 'Analysts spend days building reports that are outdated on arrival.' },
        { title: 'Dashboard sprawl', description: 'Hundreds of dashboards, few of them trusted or used.' },
      ],
    },
    approach: {
      intro: 'We define your metrics once, model them properly, and design dashboards around the decisions people actually make.',
      steps: [
        { title: 'Metric definitions', description: 'Agree on KPIs with business owners and document them.' },
        { title: 'Semantic layer', description: 'One governed model that every tool and team queries.' },
        { title: 'Decision-first design', description: 'Clean, fast dashboards built for executives, managers and operators.' },
        { title: 'Self-service', description: 'Training and guardrails so teams explore data safely on their own.' },
      ],
    },
    benefits: [
      { value: '1', title: 'Version of the truth', description: 'Every team works from the same certified numbers.' },
      { value: '70%', title: 'Less reporting effort', description: 'Automated, always-fresh reports replace manual work.' },
      { value: '5x', title: 'Faster decisions', description: 'Leaders see what changed and why, at a glance.' },
    ],
    features: [
      { title: 'Metrics layer', description: 'Define KPIs once, use them everywhere.' },
      { title: 'Executive dashboards', description: 'Beautiful, fast dashboards designed around decisions.' },
      { title: 'Self-service', description: 'Let teams explore safely without waiting on analysts.' },
    ],
  },
  {
    title: 'Cloud Data Platforms', tagline: 'Scale without the sprawl.', accent: 'amber',
    summary: 'Design, migration and optimisation on AWS, Azure and Google Cloud — infrastructure as code from day one.',
    challenge: {
      intro: 'Legacy warehouses are slow and expensive to run, but migrating feels risky, disruptive and never-ending.',
      points: [
        { title: 'Ageing infrastructure', description: 'On-premise systems can’t keep up with data volumes or new use cases.' },
        { title: 'Migration risk', description: 'Fear of downtime and data loss keeps critical systems frozen.' },
        { title: 'Unpredictable spend', description: 'Cloud bills grow faster than the value they deliver.' },
      ],
    },
    approach: {
      intro: 'We plan migrations as a series of safe, reversible steps — and build the platform as code so it stays clean.',
      steps: [
        { title: 'Landing zone', description: 'Secure, well-architected cloud foundations with Terraform.' },
        { title: 'Phased migration', description: 'Move workloads in waves, with parallel runs and automated reconciliation.' },
        { title: 'Optimise', description: 'FinOps practices, autoscaling and storage tiering to control costs.' },
      ],
    },
    benefits: [
      { value: '0', title: 'Downtime cut-overs', description: 'Parallel runs mean users never notice the switch.' },
      { value: '40%', title: 'Lower running costs', description: 'Pay for what you use, with clear cost ownership.' },
      { value: '3x', title: 'Faster delivery', description: 'New environments in minutes, not weeks.' },
    ],
    features: [
      { title: 'Migration', description: 'Move legacy warehouses with zero-downtime cutovers.' },
      { title: 'FinOps', description: 'Cut cloud data spend with usage-aware optimisation.' },
      { title: 'Infrastructure as code', description: 'Reproducible environments with Terraform.' },
    ],
  },
  {
    title: 'Data Governance', tagline: 'Trust, built in.', accent: 'rose',
    summary: 'Catalogues, lineage, access policies and privacy controls that keep you compliant without slowing you down.',
    challenge: {
      intro: 'Nobody is sure where data comes from, who can see it, or whether it meets regulations — until an audit asks.',
      points: [
        { title: 'No lineage', description: 'When a number looks wrong, tracing its source takes days.' },
        { title: 'Access chaos', description: 'Permissions are granted ad hoc and never reviewed.' },
        { title: 'Compliance pressure', description: 'GDPR and industry rules demand proof, not promises.' },
      ],
    },
    approach: {
      intro: 'We make governance part of the platform — automated, visible and light enough that people actually follow it.',
      steps: [
        { title: 'Catalogue', description: 'Discover and document data assets with clear owners.' },
        { title: 'Lineage', description: 'Automatic end-to-end lineage from source to dashboard.' },
        { title: 'Policies as code', description: 'Role-based access, masking and retention enforced automatically.' },
      ],
    },
    benefits: [
      { value: '90%', title: 'Faster audits', description: 'Evidence is generated automatically, on demand.' },
      { value: '100%', title: 'Access visibility', description: 'Know exactly who can see what, at any time.' },
      { value: '4x', title: 'Faster root-cause', description: 'Lineage shows where a bad number came from in minutes.' },
    ],
    features: [
      { title: 'Data catalogue & lineage', description: 'Know where every number comes from.' },
      { title: 'Access control', description: 'Fine-grained, auditable permissions.' },
      { title: 'Privacy & compliance', description: 'GDPR-ready masking and retention policies.' },
    ],
  },
  {
    title: 'IoT & Telemetry', tagline: 'Every signal, understood.', accent: 'teal',
    summary: 'Ingest and analyse high-volume sensor and device data for monitoring, maintenance and optimisation.',
    challenge: {
      intro: 'Your machines and devices generate millions of readings a day — yet failures still come as a surprise.',
      points: [
        { title: 'Data overload', description: 'High-frequency sensor data overwhelms traditional databases.' },
        { title: 'Reactive maintenance', description: 'Teams fix equipment after it breaks, not before.' },
        { title: 'Disconnected sites', description: 'Each plant, fleet or location reports in its own format.' },
      ],
    },
    approach: {
      intro: 'We connect devices to a scalable time-series platform and turn raw signals into early warnings.',
      steps: [
        { title: 'Connect', description: 'Secure edge-to-cloud ingestion for any protocol or device.' },
        { title: 'Store & model', description: 'Time-series storage that queries billions of points in milliseconds.' },
        { title: 'Detect & alert', description: 'Anomaly detection and predictive models that flag issues early.' },
      ],
    },
    benefits: [
      { value: '45%', title: 'Less unplanned downtime', description: 'Predictive alerts catch failures before they happen.' },
      { value: '24/7', title: 'Live visibility', description: 'Every asset and site on one real-time dashboard.' },
      { value: '30%', title: 'Lower maintenance costs', description: 'Service equipment when it needs it, not on a fixed schedule.' },
    ],
    features: [
      { title: 'Time-series storage', description: 'Billions of points, queried in milliseconds.' },
      { title: 'Anomaly detection', description: 'Spot failures before they happen.' },
      { title: 'Edge to cloud', description: 'Secure pipelines from devices to dashboards.' },
    ],
  },
]

type Icon = 'automation' | 'shield' | 'chart' | 'api' | 'workflow' | 'users' | 'search' | 'bolt' | 'cloud' | 'database' | 'lock' | 'sparkles' | 'eye' | 'clock' | 'globe' | 'layers' | 'target' | 'savings'
type Feature = { title: string; description: string; icon: Icon }
type Benefit = Feature & { value?: string }

export type DemoProduct = {
  name: string
  category: string
  tagline: string
  accent: string
  summary: string
  image: string
  overview: { intro: string; highlights: string[] }
  features: Feature[]
  benefits: Benefit[]
  productSheet: { title: string; description: string; file: string }
}

export const products: DemoProduct[] = [
  {
    name: 'Zenovant Flow', category: 'Data integration platform', tagline: 'Every source. One flow.', accent: 'blue',
    summary: 'A visual, code-friendly pipeline platform with 200+ connectors, built-in quality checks and real-time monitoring.',
    image: '/images/data-engineering.jpg',
    overview: {
      intro: 'Zenovant Flow is a data integration platform that connects, transforms and monitors every data pipeline in one place. It replaces fragile scripts and one-off jobs with governed, observable flows that analysts and engineers can build together.\n\nIt runs in your own cloud or as a managed service, and is designed for organisations that need reliable, auditable data at scale: banks, insurers, manufacturers and fast-growing digital businesses.',
      highlights: ['200+ ready-made connectors', 'Batch and real-time streaming', 'Built-in data quality gates', 'Live lineage and alerting', 'Deploy in your cloud or fully managed', 'Role-based access and audit trail'],
    },
    features: [
      { title: 'Universal connectors', icon: 'api', description: 'Databases, SaaS applications, files, APIs and event streams, with automatic schema detection.' },
      { title: 'Visual & SQL transformations', icon: 'workflow', description: 'Drag-and-drop for analysts, full SQL and Python for engineers, on the same pipeline.' },
      { title: 'Real-time streaming', icon: 'bolt', description: 'Change-data-capture and streaming ingestion keep data fresh to the second.' },
      { title: 'Data quality gates', icon: 'shield', description: 'Rules and anomaly checks quarantine bad records before they reach your warehouse.' },
      { title: 'Lineage & impact analysis', icon: 'layers', description: 'See where every field comes from and what breaks if a source changes.' },
      { title: 'Monitoring & alerting', icon: 'eye', description: 'Run history, SLAs and alerts by email, Slack or Teams.' },
      { title: 'Orchestration', icon: 'clock', description: 'Schedules, dependencies and automatic retries without extra tooling.' },
      { title: 'Security & governance', icon: 'lock', description: 'SSO, role-based access, encryption and a complete audit trail.' },
      { title: 'Cloud-native deployment', icon: 'cloud', description: 'Runs on AWS, Azure or Google Cloud, or as a fully managed service.' },
    ],
    benefits: [
      { title: 'Faster integrations', value: '10x', icon: 'bolt', description: 'New sources go live in hours instead of weeks.' },
      { title: 'Less maintenance', value: '60%', icon: 'savings', description: 'Managed connectors adapt to API and schema changes automatically.' },
      { title: 'Trusted data', value: '99.9%', icon: 'shield', description: 'Quality gates stop errors at the door, not in the boardroom.' },
      { title: 'Lower total cost', icon: 'chart', description: 'One platform replaces a patchwork of scripts, schedulers and tools.' },
      { title: 'Audit-ready', icon: 'lock', description: 'Every run, change and access is logged for compliance teams.' },
      { title: 'Happier teams', icon: 'users', description: 'Engineers stop firefighting and analysts stop waiting.' },
    ],
    productSheet: {
      title: 'Zenovant Flow Product Sheet',
      description: 'A two-page overview of Zenovant Flow: architecture, key features, deployment options and the business outcomes our customers see.',
      file: '/downloads/zenovant-flow-product-sheet.pdf',
    },
  },
  {
    name: 'Zenovant Insight', category: 'Analytics & AI platform', tagline: 'Ask your data anything.', accent: 'violet',
    summary: 'Natural-language analytics on top of your warehouse: ask a question, get a governed, explainable answer and chart.',
    image: '/images/ai-machine-learning.jpg',
    overview: {
      intro: 'Zenovant Insight lets anyone in your organisation ask questions of your data in plain English and get accurate, governed answers in seconds, with the chart, the explanation and the SQL behind it.\n\nIt sits on top of your existing warehouse and uses the metric definitions your data team has approved, so self-service never means conflicting numbers.',
      highlights: ['Plain-English questions, SQL-accurate answers', 'Uses your certified metrics', 'Explains every answer', 'Works with Snowflake, BigQuery, Databricks and Postgres', 'Shareable live reports', 'Enterprise security and access control'],
    },
    features: [
      { title: 'Natural-language queries', icon: 'search', description: 'Type a question, get a chart and a written explanation in seconds.' },
      { title: 'Governed semantic layer', icon: 'layers', description: 'Answers always use the KPI definitions your data team approved.' },
      { title: 'Explainable AI', icon: 'eye', description: 'See the logic, filters and SQL behind every answer.' },
      { title: 'Smart alerts', icon: 'bolt', description: 'Get notified when a metric moves unexpectedly, with the likely cause.' },
      { title: 'Forecasting', icon: 'chart', description: 'Built-in time-series forecasting on any metric.' },
      { title: 'Data stories', icon: 'sparkles', description: 'Turn findings into live, interactive reports your team can follow.' },
      { title: 'Row-level security', icon: 'lock', description: 'Users only ever see the data they are allowed to see.' },
      { title: 'Collaboration', icon: 'users', description: 'Comment, share and subscribe to questions and reports.' },
      { title: 'Embeddable', icon: 'api', description: 'Embed answers and dashboards in your own apps and portals.' },
    ],
    benefits: [
      { title: 'Fewer ad-hoc requests', value: '80%', icon: 'savings', description: 'Teams answer their own questions safely.' },
      { title: 'To an answer', value: '30s', icon: 'clock', description: 'From question to chart in seconds, not days.' },
      { title: 'Transparent', value: '100%', icon: 'eye', description: 'Every answer shows its logic and source data.' },
      { title: 'One version of the truth', icon: 'target', description: 'Certified metrics end the debate about whose numbers are right.' },
      { title: 'Data culture', icon: 'users', description: 'Everyone can use data, not just analysts.' },
      { title: 'Faster decisions', icon: 'bolt', description: 'Leaders see what changed and why, at a glance.' },
    ],
    productSheet: {
      title: 'Zenovant Insight Product Sheet',
      description: 'A two-page overview of Zenovant Insight: how natural-language analytics works, supported platforms, security model and typical results.',
      file: '/downloads/zenovant-insight-product-sheet.pdf',
    },
  },
]

/* ---------- Insights: white papers, infographics, reports ---------- */
export type DemoInsight = {
  title: string
  type: 'white-paper' | 'infographic' | 'report'
  publishedAt: string
  readTime: string
  summary: string
  products: string[] // product names
  solutions: string[] // solution titles
  points: string[] // used to generate the sample file
}

export const insights: DemoInsight[] = [
  {
    title: 'From Data Silos to a Single Source of Truth', type: 'white-paper', publishedAt: '2026-11-18', readTime: '12 min read',
    summary: 'A practical roadmap for consolidating fragmented data into a governed lakehouse without disrupting the business.',
    products: ['Zenovant Flow'], solutions: ['Data Engineering', 'Cloud Data Platforms'],
    points: ['Why data silos persist', 'The lakehouse reference architecture', 'A phased migration plan', 'Governance from day one', 'Measuring success'],
  },
  {
    title: 'Putting Generative AI to Work, Safely', type: 'white-paper', publishedAt: '2026-10-28', readTime: '10 min read',
    summary: 'How regulated organisations can deploy AI assistants grounded in their own data, with guardrails, audit trails and human oversight.',
    products: ['Zenovant Insight'], solutions: ['AI & Machine Learning', 'Data Governance'],
    points: ['Choosing the right use cases', 'Grounding AI in your own data', 'Guardrails and human review', 'Monitoring and auditability', 'A 90-day adoption plan'],
  },
  {
    title: 'The Modern Data Stack at a Glance', type: 'infographic', publishedAt: '2026-11-05', readTime: '1 page',
    summary: 'One visual map of the modern data platform: ingestion, storage, transformation, governance, analytics and AI.',
    products: ['Zenovant Flow'], solutions: ['Data Engineering'],
    points: ['Ingest', 'Store', 'Transform', 'Govern', 'Analyse', 'Activate'],
  },
  {
    title: '7 Signs Your Analytics Needs a Semantic Layer', type: 'infographic', publishedAt: '2026-09-22', readTime: '1 page',
    summary: 'Conflicting KPIs, slow reports and dashboard sprawl: a quick visual checklist for analytics leaders.',
    products: ['Zenovant Insight'], solutions: ['Analytics & BI'],
    points: ['Meetings start with “whose numbers are right?”', 'The same KPI is calculated five ways', 'Reports take days to build', 'Hundreds of dashboards, few trusted', 'Analysts are a bottleneck', 'Definitions live in spreadsheets', 'Nobody can explain a number’s source'],
  },
  {
    title: 'State of Data Readiness 2026', type: 'report', publishedAt: '2026-12-02', readTime: '24 pages',
    summary: 'How organisations are preparing their data for AI: maturity levels, common blockers and the practices of leaders.',
    products: ['Zenovant Flow', 'Zenovant Insight'], solutions: ['AI & Machine Learning', 'Data Governance'],
    points: ['Executive summary', 'Data maturity model', 'Top blockers to AI adoption', 'What leaders do differently', 'Recommendations'],
  },
  {
    title: 'Cloud Data Platform Cost Benchmark', type: 'report', publishedAt: '2026-08-14', readTime: '18 pages',
    summary: 'Where cloud data budgets really go, and the optimisation practices that cut spend without slowing teams down.',
    products: ['Zenovant Flow'], solutions: ['Cloud Data Platforms'],
    points: ['Methodology', 'Where the money goes', 'Common sources of waste', 'FinOps practices that work', 'Recommendations'],
  },
]

/* ---------- Partners (placeholders: replace with your real partners) ---------- */
export const partners: { name: string; category: 'technology' | 'cloud' | 'data-ai' | 'consulting'; description: string }[] = [
  { name: 'Northbeam Cloud', category: 'cloud', description: 'Cloud infrastructure partner for secure, scalable data platforms.' },
  { name: 'Stratus Edge', category: 'cloud', description: 'Edge and hybrid-cloud hosting for IoT and low-latency workloads.' },
  { name: 'Quartzline Data', category: 'data-ai', description: 'Cloud data warehouse partner for analytics at scale.' },
  { name: 'Helio Analytics', category: 'data-ai', description: 'Visualisation and BI tooling partner.' },
  { name: 'Corvid AI', category: 'data-ai', description: 'Machine learning platform partner for model training and serving.' },
  { name: 'Arcadia Systems', category: 'technology', description: 'Enterprise integration and API management.' },
  { name: 'Bluepeak Security', category: 'technology', description: 'Identity, access and data security partner.' },
  { name: 'Meridian Advisory', category: 'consulting', description: 'Strategy and change-management partner for large transformations.' },
]

export const settings = {
  heroEyebrow: 'Data engineering · AI · Analytics',
  heroTitle: 'Data, made beautifully useful.',
  heroSubtitle:
    'Zenovant Technologies builds the platforms, pipelines and intelligence that turn scattered data into decisions — at any scale.',
  stats: [
    { value: 2.4, suffix: 'B+', label: 'Records processed daily' },
    { value: 99.98, suffix: '%', label: 'Pipeline uptime' },
    { value: 40, suffix: '+', label: 'Data products shipped' },
    { value: 6, suffix: 'x', label: 'Faster time to insight' },
  ],
  email: 'hello@zenovant.com',
  socials: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/' }],
}

export const toSlug = (v: string) =>
  v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const solutionContent = (summary: string) =>
  rt(
    '## Our approach',
    `${summary} We start with a short discovery sprint to understand your sources, users and goals, then deliver in small, measurable increments.`,
    'Every engagement ends with documentation, training and a platform your team can confidently own.',
  )

export const productContent = (summary: string) =>
  rt('## Built for teams', `${summary} Deploy in your own cloud or use our managed service.`)
