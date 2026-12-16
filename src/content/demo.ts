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

export const products: ({ name: string; category: string; tagline: string; accent: string; summary: string; features: Item[] } & Story)[] = [
  {
    name: 'Zenovant Flow', category: 'Data pipeline platform', tagline: 'Every source. One flow.', accent: 'blue',
    summary: 'A visual, code-friendly pipeline builder with 200+ connectors, built-in quality checks and real-time monitoring.',
    challenge: {
      intro: 'Data teams spend most of their time maintaining brittle integrations instead of delivering insight.',
      points: [
        { title: 'Endless custom scripts', description: 'Every new source means another integration to build and babysit.' },
        { title: 'Bad data slips through', description: 'Errors are discovered downstream, after reports are already wrong.' },
        { title: 'No visibility', description: 'When a load fails, nobody knows what broke or what it affects.' },
      ],
    },
    approach: {
      intro: 'Zenovant Flow gives you one place to connect, transform, test and monitor every pipeline.',
      steps: [
        { title: 'Connect in minutes', description: 'Choose from 200+ ready connectors, or add your own with a simple SDK.' },
        { title: 'Transform visually or in SQL', description: 'Drag-and-drop for analysts, full code for engineers — same pipeline.' },
        { title: 'Guard quality', description: 'Built-in checks quarantine bad records before they reach your warehouse.' },
        { title: 'Monitor everything', description: 'Live lineage, alerts and run history in one view.' },
      ],
    },
    benefits: [
      { value: '10x', title: 'Faster integrations', description: 'New sources go live in hours instead of weeks.' },
      { value: '60%', title: 'Less maintenance', description: 'Managed connectors adapt to API and schema changes.' },
      { value: '99.9%', title: 'Data you can trust', description: 'Quality gates stop errors at the door.' },
    ],
    features: [
      { title: '200+ connectors', description: 'Databases, SaaS apps, files and event streams.' },
      { title: 'Quality gates', description: 'Bad data is caught and quarantined automatically.' },
      { title: 'Live lineage', description: 'See exactly how data moves through your stack.' },
    ],
  },
  {
    name: 'Zenovant Insight', category: 'Analytics & AI', tagline: 'Ask your data anything.', accent: 'violet',
    summary: 'Natural-language analytics on top of your warehouse — ask a question, get a governed, explainable answer and chart.',
    challenge: {
      intro: 'Business teams wait days for simple answers, because every question has to go through an overloaded data team.',
      points: [
        { title: 'Analyst bottleneck', description: 'Ad-hoc requests pile up and strategic work gets delayed.' },
        { title: 'Complex tools', description: 'Traditional BI tools need training most people never get.' },
        { title: 'Untrusted answers', description: 'Self-made spreadsheets lead to conflicting numbers.' },
      ],
    },
    approach: {
      intro: 'Zenovant Insight lets anyone ask questions in plain English — and answers with your approved metrics.',
      steps: [
        { title: 'Connect your warehouse', description: 'Works with Snowflake, BigQuery, Databricks, Postgres and more.' },
        { title: 'Use governed metrics', description: 'Answers always use the KPI definitions your data team approved.' },
        { title: 'Ask & explore', description: 'Type a question, get a chart, an explanation and the SQL behind it.' },
        { title: 'Share stories', description: 'Turn findings into live reports your team can follow.' },
      ],
    },
    benefits: [
      { value: '80%', title: 'Fewer ad-hoc requests', description: 'Teams answer their own questions safely.' },
      { value: '30s', title: 'To an answer', description: 'From question to chart in seconds, not days.' },
      { value: '100%', title: 'Transparent', description: 'Every answer shows its logic and source data.' },
    ],
    features: [
      { title: 'Natural-language queries', description: 'Plain-English questions, SQL-accurate answers.' },
      { title: 'Governed metrics', description: 'Answers always use your approved definitions.' },
      { title: 'Shareable stories', description: 'Turn findings into live, interactive reports.' },
    ],
  },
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
