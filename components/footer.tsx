export function Footer() {
  return (
    <section aria-label="About the Ottawa County Recovery Alliance" className="relative mt-16 overflow-hidden bg-lake-950 px-5 pb-12 pt-20 text-white sm:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-teal-400 via-sun-soft to-sun-bright"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60rem_22rem_at_50%_-10%,rgba(255,122,69,0.28),transparent_70%),radial-gradient(40rem_20rem_at_100%_100%,rgba(20,184,166,0.22),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl text-center">
        <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-sun-soft">Ottawa County, Michigan</p>
        <p className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Ottawa County Recovery Alliance</p>
        <p className="mx-auto mb-10 mt-5 max-w-3xl text-base leading-7 text-teal-50/75">
          The Ottawa County Recovery Alliance is a diverse group of dedicated stakeholders, including healthcare professionals, treatment providers, law enforcement, lawyers, individuals in recovery, and community advocates. Together, we bring our collective expertise and experience to encourage an environment of healing and recovery.
        </p>
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/15 bg-white/5 px-6 py-7 backdrop-blur">
          <p className="mb-2 font-display text-xl font-bold text-white">Interested in joining the coalition?</p>
          <p className="text-base text-teal-50/80">
            Contact Daniel Gardner at <a href="mailto:dgardner@ottawacmh.org" className="font-semibold text-sun-soft underline decoration-sun-soft/40 underline-offset-4 transition hover:text-white">dgardner@ottawacmh.org</a>
          </p>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm font-bold uppercase tracking-[0.08em]">
          <a href="tel:211" className="rounded-full bg-white/8 px-5 py-2.5 text-[#24f2a2] ring-1 ring-white/15 transition hover:bg-white/15">2-1-1 for resources</a>
          <a href="tel:988" className="rounded-full bg-white/8 px-5 py-2.5 text-sun-soft ring-1 ring-white/15 transition hover:bg-white/15">988 for suicide crisis</a>
          <a href="tel:911" className="rounded-full bg-white/8 px-5 py-2.5 text-[#ff6b6b] ring-1 ring-white/15 transition hover:bg-white/15">911 for emergencies</a>
        </div>
      </div>
    </section>
  )
}
