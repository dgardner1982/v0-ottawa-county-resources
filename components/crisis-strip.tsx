export function CrisisStrip() {
  return (
    <aside aria-label="Urgent support" className="border-b border-white/10 bg-lake-950 px-4 py-2.5 text-white">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs font-semibold sm:text-sm">
        <li>
          Local resources:{' '}
          <a href="tel:211" className="font-extrabold text-[#24f2a2] underline underline-offset-4 hover:text-white">
            Call 2-1-1
          </a>
        </li>
        <li>
          Suicide crisis:{' '}
          <a href="tel:988" className="font-extrabold text-sun-soft underline underline-offset-4 hover:text-white">
            Call 9-8-8
          </a>
        </li>
        <li>
          Emergency:{' '}
          <a href="tel:911" className="font-extrabold text-[#ff8a80] underline underline-offset-4 hover:text-white">
            Call 9-1-1
          </a>
        </li>
      </ul>
    </aside>
  )
}
