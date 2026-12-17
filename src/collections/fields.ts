import type { Field } from 'payload'

const toSlug = (v: string) =>
  v
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

/** URL slug, auto-generated from the title if left blank. */
export const slugField = (from = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique: true,
  admin: { position: 'sidebar', description: 'URL part. Leave blank to generate from the title.' },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.length) return toSlug(value)
        const src = data?.[from]
        return typeof src === 'string' ? toSlug(src) : value
      },
    ],
  },
})

export const orderField: Field = {
  name: 'order',
  type: 'number',
  defaultValue: 0,
  admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
}

export const featuredField: Field = {
  name: 'featured',
  type: 'checkbox',
  defaultValue: false,
  admin: { position: 'sidebar', description: 'Show on the home page.' },
}

export const accentField: Field = {
  name: 'accent',
  type: 'select',
  defaultValue: 'blue',
  admin: { position: 'sidebar', description: 'Colour used for the gradient when no image is set.' },
  options: [
    // Stored values kept from the first version; all render as shades of blue.
    { label: 'Blue', value: 'blue' },
    { label: 'Indigo blue', value: 'violet' },
    { label: 'Ocean blue', value: 'teal' },
    { label: 'Sky blue', value: 'amber' },
    { label: 'Navy blue', value: 'rose' },
  ],
}

/** Icons available for feature and benefit cards (drawn in src/components/Icon.tsx). */
export const iconNames = [
  'automation', 'shield', 'chart', 'api', 'workflow', 'users', 'search', 'bolt',
  'cloud', 'database', 'lock', 'sparkles', 'eye', 'clock', 'globe', 'layers', 'target', 'savings',
] as const

export const iconField: Field = {
  name: 'icon',
  type: 'select',
  defaultValue: 'sparkles',
  options: iconNames.map((v) => ({ label: v[0].toUpperCase() + v.slice(1), value: v })),
}

export const featuresField: Field = {
  name: 'features',
  type: 'array',
  labels: { singular: 'Feature', plural: 'Features' },
  fields: [
    { type: 'row', fields: [{ name: 'title', type: 'text', required: true }, iconField] },
    { name: 'description', type: 'textarea' },
  ],
}

export const benefitsField: Field = {
  name: 'benefits',
  type: 'array',
  labels: { singular: 'Benefit', plural: 'Benefits' },
  maxRows: 9,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'value', type: 'text', admin: { description: 'Optional headline number, e.g. "60%", "3x", "24/7". Numbers count up on screen.' } },
        iconField,
      ],
    },
    { name: 'description', type: 'textarea' },
  ],
}

export const seoField: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  fields: [
    { name: 'metaTitle', type: 'text' },
    { name: 'metaDescription', type: 'textarea' },
  ],
}

/**
 * The story told on every product and solution page:
 * The Challenge → The Solution → The Benefits (then "Explore our platform and solutions" is automatic).
 */
export const storyFields: Field = {
  type: 'tabs',
  tabs: [
    {
      label: 'The Challenge',
      name: 'challenge',
      description: 'The problem your customer faces, in their words.',
      fields: [
        { name: 'intro', type: 'textarea', admin: { description: 'One or two sentences. Shown large, lighting up as visitors scroll.' } },
        {
          name: 'points',
          type: 'array',
          labels: { singular: 'Pain point', plural: 'Pain points' },
          maxRows: 6,
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea' },
          ],
        },
      ],
    },
    {
      label: 'The Solution',
      name: 'approach',
      description: 'How we solve it: shown as numbered steps.',
      fields: [
        { name: 'intro', type: 'textarea' },
        {
          name: 'steps',
          type: 'array',
          labels: { singular: 'Step', plural: 'Steps' },
          maxRows: 6,
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea' },
          ],
        },
      ],
    },
    { label: 'The Benefits', fields: [benefitsField] },
  ],
}

/**
 * Product page content, in page order:
 * Solution Overview → Solution Features → The Benefits → Product Sheet
 * (Insights linked to the product and "Explore" are added automatically).
 */
export const productTabs: Field = {
  type: 'tabs',
  tabs: [
    {
      label: 'Solution Overview',
      name: 'overview',
      fields: [
        { name: 'intro', type: 'textarea', admin: { description: 'What the product is and who it is for. Separate paragraphs with a blank line.' } },
        {
          name: 'highlights',
          type: 'array',
          labels: { singular: 'Highlight', plural: 'Highlights' },
          maxRows: 8,
          admin: { description: 'Short bullet points shown beside the overview.' },
          fields: [{ name: 'text', type: 'text', required: true }],
        },
      ],
    },
    { label: 'Solution Features', fields: [featuresField] },
    { label: 'The Benefits', fields: [benefitsField] },
    {
      label: 'Product Sheet',
      name: 'productSheet',
      fields: [
        { name: 'title', type: 'text', defaultValue: 'Product Sheet' },
        { name: 'description', type: 'textarea' },
        { name: 'file', type: 'upload', relationTo: 'documents', admin: { description: 'The PDF visitors download.' } },
      ],
    },
  ],
}
