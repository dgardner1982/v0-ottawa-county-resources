import { parseContactEntries } from '@/lib/contact-format'

const linkClass = 'flex min-h-8 items-center font-bold text-teal-700 hover:underline'

export function ContactLines({ value }: { value: string }) {
  const entries = parseContactEntries(value)

  return (
    <div className="flex min-w-0 flex-col">
      {entries.map((entry) => {
        if (entry.kind === 'text') {
          return (
            <span key={entry.text} className="flex min-h-8 items-center font-semibold text-slate-700">
              {entry.text}
            </span>
          )
        }

        if (entry.kind === 'email') {
          return (
            <a key={entry.text} href={entry.href} className={`${linkClass} break-all`}>
              {entry.text}
            </a>
          )
        }

        return (
          <a
            key={entry.text}
            href={entry.href}
            className={`${linkClass} break-words`}
            title={entry.kind === 'sms' ? 'Click to text' : 'Click to call'}
          >
            {entry.text}
          </a>
        )
      })}
    </div>
  )
}
