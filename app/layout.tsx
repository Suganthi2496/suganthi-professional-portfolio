import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Suganthi - Full Stack Developer & AI Specialist',
  description: 'Professional portfolio of Suganthi, a full-stack developer specializing in modern web technologies, AI/ML solutions, and freelance development services.',
  keywords: 'full stack developer, AI developer, machine learning, web development, freelancer, React, Next.js, Python, TypeScript',
  authors: [{ name: 'Suganthi' }],
  creator: 'Suganthi',
  publisher: 'Suganthi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://suganthi-portfolio.vercel.app',
    title: 'Suganthi - Full Stack Developer & AI Specialist',
    description: 'Professional portfolio showcasing full-stack development expertise and AI/ML solutions.',
    siteName: 'Suganthi Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suganthi - Full Stack Developer & AI Specialist',
    description: 'Professional portfolio showcasing full-stack development expertise and AI/ML solutions.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900">
            <Navigation />
            <main className="relative">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
