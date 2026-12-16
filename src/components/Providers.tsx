'use client'

import { ThemeProvider } from 'next-themes'
import SmoothScroll from './SmoothScroll'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
      <SmoothScroll />
      {children}
    </ThemeProvider>
  )
}
