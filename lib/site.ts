export const SITE_NAME = 'Ottawa County Recovery Resource and Education Hub'
export const SITE_SHORT_NAME = 'Ottawa County Recovery Hub'
export const SITE_DESCRIPTION =
  'One-stop guide for recovery resources in Ottawa County, MI. Find mental health, substance recovery, housing, food, employment, harm reduction and overdose prevention services, plus education on emerging substances.'

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, '')
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (production) return `https://${production}`
  const preview = process.env.VERCEL_URL
  if (preview) return `https://${preview}`
  return 'http://localhost:3000'
}

export function absoluteUrl(path: string): string {
  return `${getSiteUrl()}${path === '/' ? '' : path}`
}
