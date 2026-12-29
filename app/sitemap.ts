import type { MetadataRoute } from 'next'
import { SITE_PAGES } from '@/lib/pages'
import { STREET_NAME_PAGES, SUBSTANCES } from '@/lib/substances'
import { absoluteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    ...SITE_PAGES.map((page) => ({
      url: absoluteUrl(page.path),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...SUBSTANCES.map((entry) => ({
      url: absoluteUrl(`/drug/${entry.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...STREET_NAME_PAGES.map((entry) => ({
      url: absoluteUrl(`/street-names/${entry.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ]
}
