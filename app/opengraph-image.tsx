import { OG_SIZE, renderOgCard } from '@/lib/og-card'

export const alt = 'Ottawa County Recovery Resource and Education Hub'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return renderOgCard({
    eyebrow: 'Ottawa County, Michigan',
    title: 'Recovery Resource and Education Hub',
    subtitle: 'Mental health, recovery, housing, food, harm reduction, and overdose prevention, all in one place.',
  })
}
