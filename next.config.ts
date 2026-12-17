import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/** STATIC_SITE=1 → plain static files in ./out (GitHub Pages). Otherwise the full site + admin. */
const isStatic = process.env.STATIC_SITE === '1'
const basePath = process.env.BASE_PATH || ''

const nextConfig: NextConfig = {
  ...(isStatic && {
    output: 'export',
    trailingSlash: true,
    basePath,
    assetPrefix: basePath || undefined,
  }),
  env: { STATIC_SITE: isStatic ? '1' : '', NEXT_PUBLIC_BASE_PATH: isStatic ? basePath : '' },
  images: {
    unoptimized: isStatic,
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/images/**' }, { pathname: '/insights/**' }],
    // Uploads stored on Vercel Blob (when BLOB_READ_WRITE_TOKEN is set)
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: { root: path.resolve(dirname) },
}

export default isStatic ? nextConfig : withPayload(nextConfig, { devBundleServerPackages: false })
