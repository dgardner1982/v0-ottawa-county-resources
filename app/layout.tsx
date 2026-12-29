import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { CalendarDays, Home } from 'lucide-react'
import { Geist, Geist_Mono, Bricolage_Grotesque } from 'next/font/google'
import { AnalyticsWrapper } from './analytics'
import { NavigationHistoryManager } from '@/components/navigation-history-manager'
import { AccessibilityControls } from '@/components/accessibility-controls'
import { LanguageTranslator } from '@/components/language-translator'
import { SiteGuideChat } from '@/components/site-guide-chat'
import { SiteJsonLd } from '@/components/site-json-ld'
import { SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME, getSiteUrl } from '@/lib/site'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['500', '600', '700', '800'],
})

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Ottawa County Recovery Resource and Education Hub | Community Directory',
    template: `%s | ${SITE_SHORT_NAME}`,
  },
  description: SITE_DESCRIPTION,
  generator: 'v0.app',
  keywords: ['recovery', 'resources', 'Ottawa County', 'mental health', 'substance recovery', 'housing', 'food assistance', 'harm reduction', 'overdose prevention'],
  alternates: { canonical: '/' },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: '/',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} ${bricolage.variable} font-sans antialiased`}>
        <a href="#main-content" className="sr-only z-[100] rounded-md bg-white px-4 py-3 font-bold text-slate-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
        <nav aria-label="Primary navigation" className="sticky top-0 z-[60] border-b border-slate-900/5 bg-white/80 px-4 py-3 shadow-[0_8px_30px_-18px_rgba(6,32,44,0.35)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <Link href="/" className="group flex min-w-0 items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 via-teal-700 to-lake-900 text-white shadow-lg shadow-teal-900/25 ring-1 ring-white/30 transition duration-300 group-hover:-translate-y-0.5 group-hover:rotate-3 group-hover:shadow-orange-500/30">
                <Home aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="sr-only min-w-0 sm:not-sr-only sm:block">
                <span className="block truncate font-display text-base font-bold tracking-tight text-lake-950">Ottawa County Recovery Alliance</span>
                <span className="block text-xs font-semibold text-sun-deep">Find your next step</span>
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <Link href="/overdose-data" className="hidden min-h-11 items-center rounded-full border border-teal-800/20 px-4 text-sm font-bold text-teal-900 transition hover:bg-teal-50 sm:inline-flex">Overdose data</Link>
              <Link href="/calendar" className="btn-sun" aria-label="Open Ottawa County Recovery Events Calendar">
                <CalendarDays aria-hidden="true" className="h-4 w-4" />
                <span>Events</span>
              </Link>
            </div>
          </div>
        </nav>
        <LanguageTranslator />
        <NavigationHistoryManager />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <footer className="border-t border-slate-800/70 bg-slate-950 px-5 py-8 text-center text-slate-300 sm:px-8">
          <Link href="/medical-disclaimer" className="font-semibold italic text-[#ff5454] underline decoration-cyan-400 underline-offset-4 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
            Medical Disclaimer
          </Link>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Educational and harm-reduction information only. Consult a qualified healthcare professional for personal medical guidance.
          </p>
        </footer>
        <AccessibilityControls />
        <SiteGuideChat />
        <AnalyticsWrapper />
        <SiteJsonLd />
      </body>
    </html>
  )
}
