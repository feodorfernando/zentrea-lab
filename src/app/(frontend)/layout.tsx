import { GeistMono } from 'geist/font/mono'
import { Inter, Raleway } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import Providers from '@/components/Providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const raleway = Raleway({ subsets: ['latin'], variable: '--font-raleway', weight: ['600', '700', '800'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'),
  title: { default: 'Zenovant Technologies — Data, made beautifully useful', template: '%s · Zenovant Technologies' },
  description:
    'Zenovant Technologies builds data platforms, pipelines, analytics and AI that turn scattered data into decisions.',
  openGraph: { siteName: 'Zenovant Technologies', type: 'website' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000031' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${raleway.variable} ${GeistMono.variable}`}>
      <body>
        <Providers>
          <Nav />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
