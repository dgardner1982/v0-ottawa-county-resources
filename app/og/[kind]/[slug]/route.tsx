import { notFound } from 'next/navigation'
import { renderOgCard } from '@/lib/og-card'
import { SITE_PAGES, findSitePage } from '@/lib/pages'
import { STREET_NAME_PAGES, SUBSTANCES, findStreetNamePage, findSubstance } from '@/lib/substances'
import { streetNamesTitle, substanceTitle } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return [
    ...SUBSTANCES.map((entry) => ({ kind: 'drug', slug: entry.slug })),
    ...STREET_NAME_PAGES.map((entry) => ({ kind: 'street-names', slug: entry.slug })),
    ...SITE_PAGES.map((page) => ({ kind: 'page', slug: page.key })),
  ]
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string; slug: string }> },
) {
  const { kind, slug } = await params

  if (kind === 'drug') {
    const entry = findSubstance(slug)
    if (!entry) notFound()
    return renderOgCard({
      eyebrow: 'Substance education',
      title: entry.name,
      subtitle: substanceTitle(entry.name).replace(entry.name, '').trim() + ' for Ottawa County, MI',
    })
  }

  if (kind === 'street-names') {
    const entry = findStreetNamePage(slug)
    if (!entry) notFound()
    return renderOgCard({
      eyebrow: 'Street names and slang',
      title: entry.name,
      subtitle: streetNamesTitle(entry.name),
    })
  }

  if (kind === 'page') {
    const page = findSitePage(slug)
    if (!page) notFound()
    return renderOgCard({
      eyebrow: 'Ottawa County Recovery Hub',
      title: page.title,
      subtitle: page.description.length > 120 ? `${page.description.slice(0, 117)}...` : page.description,
    })
  }

  notFound()
}
