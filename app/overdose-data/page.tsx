import type { Metadata } from 'next'
import { CrisisStrip } from '@/components/crisis-strip'
import { DetailHero } from '@/components/detail-hero'
import { Footer } from '@/components/footer'
import { OverdoseDataDashboard } from '@/components/overdose-data-dashboard'
import { SitePageJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Ottawa County Overdose Data',
  description: 'Explore overdose death counts and rates reported by Ottawa County, with clear source notes and data limitations.',
}

export default function OverdoseDataPage() {
  return (
    <>
      <CrisisStrip />
      <DetailHero eyebrow="Public health data" title="Overdose data, in context" description="A local snapshot grounded in the Ottawa County Department of Public Health 2025 report. Every number represents a person and a community affected." />
      <main id="overdose-data"><OverdoseDataDashboard /></main>
      <Footer />
      <SitePageJsonLd
        path="/overdose-data"
        name="Ottawa County Overdose Data"
        description="Explore overdose death counts and rates reported by Ottawa County, with clear source notes and data limitations."
      />
    </>
  )
}
