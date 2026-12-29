import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }

const colors = {
  background: '#06202c',
  accent: '#f59e0b',
  eyebrow: '#5eead4',
  title: '#ffffff',
  subtitle: '#cbd5e1',
  footer: '#94a3b8',
}

export function renderOgCard({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle: string
}) {
  const titleSize = title.length > 48 ? 64 : title.length > 28 ? 80 : 96

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: colors.background,
          padding: '72px 80px',
          borderLeft: `20px solid ${colors.accent}`,
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: colors.eyebrow,
          }}
        >
          {eyebrow}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              display: 'flex',
              fontSize: titleSize,
              fontWeight: 800,
              lineHeight: 1.05,
              color: colors.title,
            }}
          >
            {title}
          </div>
          <div style={{ display: 'flex', fontSize: 34, lineHeight: 1.35, color: colors.subtitle }}>
            {subtitle}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: colors.footer }}>
          Need help now? Call or text 2-1-1 for local resources. In crisis, call or text 988.
        </div>
      </div>
    ),
    OG_SIZE,
  )
}
