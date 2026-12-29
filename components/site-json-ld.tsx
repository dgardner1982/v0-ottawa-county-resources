import { JsonLd } from '@/lib/seo'
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from '@/lib/site'

export function SiteJsonLd() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${absoluteUrl('/')}#website`,
            url: absoluteUrl('/'),
            name: SITE_NAME,
            description: SITE_DESCRIPTION,
            inLanguage: 'en-US',
            publisher: { '@id': `${absoluteUrl('/')}#organization` },
          },
          {
            '@type': 'Organization',
            '@id': `${absoluteUrl('/')}#organization`,
            name: SITE_NAME,
            url: absoluteUrl('/'),
            areaServed: {
              '@type': 'AdministrativeArea',
              name: 'Ottawa County, Michigan',
            },
          },
        ],
      }}
    />
  )
}
