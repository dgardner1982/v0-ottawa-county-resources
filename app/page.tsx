import { HomePage } from '@/components/home-page'
import { JsonLd } from '@/lib/seo'
import { buildLocalServicesGraph } from '@/lib/local-services-jsonld'
import { getDirectoryContent } from '@/lib/cms-directory'

export default async function Page() {
  const { resources, locations } = await getDirectoryContent()
  return (
    <>
      <HomePage resources={resources} locations={locations} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': buildLocalServicesGraph(resources),
        }}
      />
    </>
  )
}
