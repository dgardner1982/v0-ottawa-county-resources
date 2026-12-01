import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { CalendarDays, Home } from 'lucide-react'
import { Geist, Geist_Mono } from 'next/font/google'
import { AnalyticsWrapper } from './analytics'
import { NavigationHistoryManager } from '@/components/navigation-history-manager'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Ottawa County Recovery Resource and Education Hub | Community Directory',
  description: 'One-stop guide for recovery resources in Ottawa County MI. Find mental health, substance recovery, housing, food, employment, harm reduction and overdose prevention services. Includes education on emerging substances.',
  generator: 'v0.app',
  keywords: ['recovery', 'resources', 'Ottawa County', 'mental health', 'substance recovery', 'housing', 'food assistance', 'harm reduction', 'overdose prevention'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#183748',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        <nav aria-label="Primary navigation" className="site-navigation">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="Go to Ottawa County Recovery Alliance homepage">
              <span className="site-brand-mark">
                <Home aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="site-brand-name">Ottawa County Recovery Alliance</span>
                <span className="site-brand-tagline">Find your next step</span>
              </span>
            </Link>
            <Link href="/calendar" className="site-calendar-link" aria-label="Open Ottawa County Recovery Events Calendar">
              <CalendarDays aria-hidden="true" className="h-4 w-4" />
              <span>Events calendar</span>
            </Link>
          </div>
        </nav>
        <NavigationHistoryManager />
        {children}
        <footer className="site-disclaimer">
          <Link href="/medical-disclaimer" className="site-disclaimer-link">
            Medical Disclaimer
          </Link>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Educational and harm-reduction information only. Consult a qualified healthcare professional for personal medical guidance.
          </p>
        </footer>
        <AnalyticsWrapper />
      </body>
    </html>
  )
}
