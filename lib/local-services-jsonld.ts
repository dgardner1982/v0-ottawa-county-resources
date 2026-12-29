import type { Resource } from '@/lib/resources'

const PHONE_PATTERN = /\(?(\d{3})\)?[\s.-]*(\d{3})[\s.-]*(\d{4})/
const ADDRESS_PATTERN = /^(.+?),\s*([A-Za-z][A-Za-z .'-]*?)(?:,\s*(?:MI|Michigan))?(?:\s+(\d{5}))?\s*$/

const TYPE_BY_CATEGORY: Record<string, string> = {
  Dental: 'Dentist',
  Legal: 'LegalService',
  'Government Services': 'GovernmentOffice',
}

function toTelephone(raw: string): string | undefined {
  const trimmed = raw.trim()
  if (trimmed === '988') return '988'
  const match = PHONE_PATTERN.exec(trimmed)
  if (!match) return undefined
  return `+1-${match[1]}-${match[2]}-${match[3]}`
}

function toPostalAddress(raw: string) {
  const trimmed = raw.trim()
  if (!trimmed || /national|multiple|virtual|online/i.test(trimmed)) return undefined
  const match = ADDRESS_PATTERN.exec(trimmed)
  if (!match || !/\d/.test(match[1])) return undefined
  return {
    '@type': 'PostalAddress',
    streetAddress: match[1].trim(),
    addressLocality: match[2].trim(),
    addressRegion: 'MI',
    ...(match[3] ? { postalCode: match[3] } : {}),
    addressCountry: 'US',
  }
}

function toWebsite(resource: Resource): string | undefined {
  const url = resource.website ?? resource.link
  return url && /^https?:\/\//.test(url) ? url : undefined
}

export function buildLocalServicesGraph(resources: Resource[]) {
  const seen = new Set<string>()
  const entities = []

  for (const resource of resources) {
    const telephone = toTelephone(resource.phone)
    const address = toPostalAddress(resource.address)
    if (!telephone && !address) continue
    if (seen.has(resource.name)) continue
    seen.add(resource.name)

    entities.push({
      '@type': address ? (TYPE_BY_CATEGORY[resource.category] ?? 'LocalBusiness') : 'Organization',
      name: resource.name,
      description: resource.info,
      ...(address ? { address } : {}),
      ...(telephone ? { telephone } : {}),
      ...(toWebsite(resource) ? { url: toWebsite(resource) } : {}),
      areaServed: { '@type': 'AdministrativeArea', name: 'Ottawa County, Michigan' },
    })
  }

  return entities
}
