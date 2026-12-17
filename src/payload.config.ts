import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { ContactSubmissions } from './collections/ContactSubmissions'
import { Documents } from './collections/Documents'
import { Insights } from './collections/Insights'
import { Partners } from './collections/Partners'
import { Media } from './collections/Media'
import { Products } from './collections/Products'
import { Solutions } from './collections/Solutions'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseUrl = process.env.DATABASE_URL || 'file:./zentrea.db'
const usePostgres = databaseUrl.startsWith('postgres')

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Zenovant Admin' },
    avatar: 'default',
    components: {
      graphics: {
        Logo: '/components/admin/AdminLogo',
        Icon: '/components/admin/AdminLogo#AdminIcon',
      },
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Solutions, Products, Insights, Partners, Media, Documents, ContactSubmissions, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // Local development: SQLite file (zero setup). Production: set DATABASE_URL to a Postgres URL.
  db: usePostgres
    ? postgresAdapter({
        pool: { connectionString: databaseUrl },
        migrationDir: path.resolve(dirname, 'migrations'),
        // Runs pending migrations automatically when the production server starts.
        prodMigrations: migrations,
      })
    : sqliteAdapter({
        client: { url: databaseUrl },
        migrationDir: path.resolve(dirname, 'migrations-sqlite'),
      }),
  sharp,
  plugins: [
    // Uploaded images go to Vercel Blob when a token is present (needed on Vercel's read-only disk).
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true, documents: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})
