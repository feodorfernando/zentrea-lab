import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Home hero',
          fields: [
            { name: 'heroEyebrow', type: 'text', defaultValue: 'Data engineering · AI · Analytics' },
            { name: 'heroTitle', type: 'text', defaultValue: 'Data, made beautifully useful.' },
            {
              name: 'heroSubtitle',
              type: 'textarea',
              defaultValue:
                'Zenovant Technologies builds the platforms, pipelines and intelligence that turn scattered data into decisions — at any scale.',
            },
          ],
        },
        {
          label: 'Stats',
          fields: [
            {
              name: 'stats',
              type: 'array',
              maxRows: 4,
              fields: [
                { name: 'value', type: 'number', required: true },
                { name: 'suffix', type: 'text', admin: { description: 'e.g. "B+", "%", "ms"' } },
                { name: 'label', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            { name: 'email', type: 'email', defaultValue: 'hello@zenovant.com' },
            { name: 'phone', type: 'text' },
            { name: 'address', type: 'textarea' },
            {
              name: 'socials',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
      ],
    },
  ],
}
