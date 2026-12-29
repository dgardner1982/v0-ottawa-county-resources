import { cms } from '@/lib/cms'
import { MCDC_LOCATIONS as fallbackLocations, RESOURCES as fallbackResources, type Location, type Resource } from '@/lib/resources'

export async function getDirectoryContent() {
  const entries = (await cms.getEntries('resources')).filter((entry) => entry.data.status === 'published')
  if (!entries.length) return { resources: fallbackResources, locations: fallbackLocations }

  const records = entries.map((entry) => entry.data)
  return {
    resources: records.filter((entry) => entry.kind === 'resource') as Resource[],
    locations: records.filter((entry) => entry.kind === 'mcdc-location').map((entry) => ({
      city: entry.name,
      phone: entry.phone,
      address: entry.address,
    })) as Location[],
  }
}
