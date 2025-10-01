import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Inter, JetBrains_Mono } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Future-Ready Web | Trend Dev',
  description: 'High-converting, performance-first websites using Next.js, Motion, and modern UX.',
  openGraph: { title: 'Future-Ready Web | Trend Dev', type: 'website' },
  keywords: ['web development', 'Next.js', 'React', 'performance', 'UX design', 'conversion optimization'],
  authors: [{ name: 'Trend Dev' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
