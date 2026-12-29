import { HomePage } from '@/components/home-page'
import { JsonLd } from '@/lib/seo'
import { buildLocalServicesGraph } from '@/lib/local-services-jsonld'
import { RESOURCES } from '@/lib/resources'

export default function Page() {
  return (
    <>
      <HomePage />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': buildLocalServicesGraph(RESOURCES),
        }}
      />
    </>
  )
}
