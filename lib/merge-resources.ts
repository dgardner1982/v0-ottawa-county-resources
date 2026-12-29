import type { Resource } from '@/lib/resources'

const STREET_SUFFIXES = /\b(street|st|avenue|ave|drive|dr|road|rd|boulevard|blvd|lane|ln|court|ct)\b/g

function normalizeName(name: string) {
  return name.toLowerCase().replace(/\s+/g, ' ').trim()
}

function normalizeText(text: string) {
  return text.toLowerCase().replace(/\s+/g, ' ').trim()
}

function normalizeAddressPart(part: string) {
  return part
    .replace(/<[^>]*>/g, '')
    .toLowerCase()
    .replace(/\b(mi|michigan)\b/g, ' ')
    .replace(/\b\d{5}(-\d{4})?\b/g, ' ')
    .replace(/[.,#]/g, ' ')
    .replace(STREET_SUFFIXES, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function phoneKey(part: string) {
  const digits = part.replace(/\D/g, '')
  return digits.length >= 7 ? digits : normalizeText(part)
}

function uniqueParts(values: string[], splitter: RegExp, keyOf: (part: string) => string) {
  const seen = new Set<string>()
  const parts: string[] = []
  for (const value of values) {
    for (const part of value.split(splitter).map((piece) => piece.trim()).filter(Boolean)) {
      const key = keyOf(part)
      if (seen.has(key)) continue
      seen.add(key)
      parts.push(part)
    }
  }
  return parts
}

function firstDefined<K extends keyof Resource>(entries: Resource[], key: K): Resource[K] | undefined {
  return entries.map((entry) => entry[key]).find((value) => value !== undefined && value !== '')
}

function mergeGroup(group: Resource[]): Resource {
  if (group.length === 1) {
    return { ...group[0], categories: [group[0].category] }
  }

  const entries = [...group].sort((a, b) => a.category.localeCompare(b.category))
  const categories = Array.from(new Set(entries.map((entry) => entry.category).filter(Boolean)))
  const primary = entries[0]

  const infoSections: { categories: string[]; info: string }[] = []
  for (const entry of entries) {
    const info = entry.info.trim()
    if (!info) continue
    const existing = infoSections.find((section) => normalizeText(section.info) === normalizeText(info))
    const sameCategory = infoSections.find(
      (section) => section.categories.length === 1 && section.categories[0] === entry.category,
    )
    if (existing) {
      if (!existing.categories.includes(entry.category)) existing.categories.push(entry.category)
    } else if (sameCategory) {
      sameCategory.info = `${sameCategory.info} ${info}`
    } else {
      infoSections.push({ categories: [entry.category], info })
    }
  }

  const addresses = uniqueParts(
    entries.map((entry) => entry.address),
    /;\s+|\s+\|\s+/,
    normalizeAddressPart,
  )
  const phones = uniqueParts(
    entries.map((entry) => entry.phone),
    /\s*;\s*|\s+\|\s+|\s+\/\s+/,
    phoneKey,
  )
  const hours = uniqueParts(
    entries.map((entry) => entry.hours ?? ''),
    /\n/,
    normalizeText,
  )

  const merged: Resource = {
    ...primary,
    category: primary.category,
    categories,
    info: infoSections.map((section) => section.info).join(' '),
    address: addresses.join(' | '),
    phone: phones.join('; '),
    website: firstDefined(entries, 'website'),
    secondaryWebsite: firstDefined(entries, 'secondaryWebsite'),
    link: firstDefined(entries, 'link'),
    hours: hours.length ? hours.join('; ') : undefined,
    officeAddress: firstDefined(entries, 'officeAddress'),
    officeHours: firstDefined(entries, 'officeHours'),
    officePhone: firstDefined(entries, 'officePhone'),
    officeWebsite: firstDefined(entries, 'officeWebsite'),
    officeDescription: firstDefined(entries, 'officeDescription'),
    locations: firstDefined(entries, 'locations'),
  }

  if (infoSections.length > 1) merged.infoSections = infoSections
  return merged
}

export function mergeResources(resources: Resource[]): Resource[] {
  const groups = new Map<string, Resource[]>()
  for (const resource of resources) {
    const key = normalizeName(resource.name)
    const group = groups.get(key)
    if (group) group.push(resource)
    else groups.set(key, [resource])
  }
  return Array.from(groups.values(), mergeGroup)
}
