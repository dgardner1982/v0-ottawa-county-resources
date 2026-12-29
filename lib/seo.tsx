import type { Metadata } from 'next'
import { SITE_NAME, SITE_SHORT_NAME, absoluteUrl } from '@/lib/site'
import { findStreetNamePage, findSubstance } from '@/lib/substances'
import { findSitePageByPath } from '@/lib/pages'

type OgKind = 'drug' | 'street-names' | 'page'

function ogImagePath(kind: OgKind, slug: string) {
  return `/og/${kind}/${slug}`
}

function buildMetadata(options: {
  title: string
  description: string
  path: string
  ogKind: OgKind
  ogSlug: string
}): Metadata {
  const { title, description, path, ogKind, ogSlug } = options
  const image = {
    url: ogImagePath(ogKind, ogSlug),
    width: 1200,
    height: 630,
    alt: `${title} | ${SITE_SHORT_NAME}`,
  }
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: `${title} | ${SITE_SHORT_NAME}`,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_SHORT_NAME}`,
      description,
      images: [image.url],
    },
  }
}

export function sitePageMetadata(path: string): Metadata {
  const page = findSitePageByPath(path)
  if (!page) throw new Error(`No SITE_PAGES entry for ${path}`)
  return buildMetadata({
    title: page.title,
    description: page.description,
    path: page.path,
    ogKind: 'page',
    ogSlug: page.key,
  })
}

export function substanceTitle(name: string) {
  return `${name} Education and Harm Reduction`
}

export function substanceDescription(name: string) {
  return `Plain-language information about ${name}: effects, risks, overdose and safety information, and where to find help in Ottawa County, Michigan.`
}

export function substanceMetadata(slug: string): Metadata {
  const entry = findSubstance(slug)
  if (!entry) throw new Error(`Unknown substance: ${slug}`)
  return buildMetadata({
    title: substanceTitle(entry.name),
    description: substanceDescription(entry.name),
    path: `/drug/${slug}`,
    ogKind: 'drug',
    ogSlug: slug,
  })
}

export function streetNamesTitle(name: string) {
  return `${name} Street Names and Slang`
}

export function streetNamesDescription(name: string) {
  return `Common street names and slang for ${name}, so parents, educators, and community members can recognize what they are hearing.`
}

export function streetNamesMetadata(slug: string): Metadata {
  const entry = findStreetNamePage(slug)
  if (!entry) throw new Error(`Unknown street names page: ${slug}`)
  return buildMetadata({
    title: streetNamesTitle(entry.name),
    description: streetNamesDescription(entry.name),
    path: `/street-names/${slug}`,
    ogKind: 'street-names',
    ogSlug: slug,
  })
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function SitePageJsonLd({
  path,
  name,
  description,
  type = 'WebPage',
}: {
  path: string
  name?: string
  description?: string
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage'
}) {
  const page = findSitePageByPath(path)
  const title = name ?? page?.title
  const summary = description ?? page?.description
  if (!title || !summary) return null

  const segments = path.split('/').filter(Boolean)
  const trail = [{ name: 'Home', path: '/' }]
  segments.forEach((_, index) => {
    const partial = `/${segments.slice(0, index + 1).join('/')}`
    const label = partial === path ? title : findSitePageByPath(partial)?.title
    if (label) trail.push({ name: label, path: partial })
  })

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': type,
            '@id': `${absoluteUrl(path)}#webpage`,
            url: absoluteUrl(path),
            name: title,
            description: summary,
            inLanguage: 'en-US',
            isPartOf: { '@id': `${absoluteUrl('/')}#website` },
            about: { '@type': 'AdministrativeArea', name: 'Ottawa County, Michigan' },
          },
          breadcrumbs(trail),
        ],
      }}
    />
  )
}

type EventEntry = {
  slug: string
  data: {
    title: string
    date: string
    endDate?: string
    location?: string
    address?: string
    website?: string
  }
}

export function EventsJsonLd({ events }: { events: EventEntry[] }) {
  const items = events
    .filter(({ data }) => data.location || data.address)
    .map(({ slug, data }) => ({
      '@type': 'Event',
      '@id': `${absoluteUrl('/calendar')}#${slug}`,
      name: data.title,
      startDate: data.date,
      ...(data.endDate ? { endDate: data.endDate } : {}),
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: data.location ?? data.address,
        address: data.address ?? data.location,
      },
      ...(data.website && /^https?:\/\//.test(data.website) ? { url: data.website } : {}),
    }))
  if (items.length === 0) return null
  return <JsonLd data={{ '@context': 'https://schema.org', '@graph': items }} />
}

export function EducationPageJsonLd({
  kind,
  slug,
}: {
  kind: 'drug' | 'street-names'
  slug: string
}) {
  const entry = kind === 'drug' ? findSubstance(slug) : findStreetNamePage(slug)
  if (!entry) return null
  const path = `/${kind}/${slug}`
  const name = kind === 'drug' ? substanceTitle(entry.name) : streetNamesTitle(entry.name)
  const description =
    kind === 'drug' ? substanceDescription(entry.name) : streetNamesDescription(entry.name)

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': kind === 'drug' ? ['WebPage', 'MedicalWebPage'] : 'WebPage',
            '@id': `${absoluteUrl(path)}#webpage`,
            url: absoluteUrl(path),
            name,
            description,
            inLanguage: 'en-US',
            isPartOf: { '@id': `${absoluteUrl('/')}#website` },
            about: { '@type': 'Thing', name: entry.name },
          },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Education', path: '/education' },
            { name: entry.name, path },
          ]),
        ],
      }}
    />
  )
}
