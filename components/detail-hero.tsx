import Link from 'next/link'
import type { ReactNode } from 'react'

type DetailHeroProps = {
  eyebrow: string
  title: ReactNode
  description: string
  children?: ReactNode
  aside?: ReactNode
  backHref?: string
  backLabel?: string
}

export function DetailHero({ eyebrow, title, description, children, aside, backHref = '/', backLabel = 'Back to all resources' }: DetailHeroProps) {
  return (
    <header className="relative isolate overflow-hidden bg-lake-950 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_26rem_at_85%_0%,rgba(255,122,69,0.30),transparent_70%),radial-gradient(44rem_24rem_at_0%_100%,rgba(20,184,166,0.28),transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1.5 bg-gradient-to-r from-teal-400 via-sun-soft to-sun-bright" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <Link
          href={backHref}
          className="mb-10 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span aria-hidden="true">←</span> {backLabel}
        </Link>
        <div className={aside ? 'grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]' : ''}>
          <div>
            <p className="mb-5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-sun-soft">
              <span aria-hidden="true" className="h-px w-8 bg-sun-soft" />
              {eyebrow}
            </p>
            <h1 className="max-w-3xl text-balance font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-teal-50/80 sm:text-xl">{description}</p>
            {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
          </div>
          {aside}
        </div>
      </div>
    </header>
  )
}
