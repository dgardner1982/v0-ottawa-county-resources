export type ContactEntry =
  | { kind: 'phone'; text: string; href: string; number: string }
  | { kind: 'sms'; text: string; href: string; number: string }
  | { kind: 'email'; text: string; href: string }
  | { kind: 'text'; text: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const LABEL_PATTERN = /^([A-Za-z][A-Za-z &/-]{0,30}):\s*(.+)$/
const SMS_PATTERN = /^text\s+(\S+)\s+to\s+(\d{4,6})\b/i
const EXTENSION_PATTERN = /\s*(?:ext\.?|x)\s*(\d+)\s*$/i
const CONTACT_SEPARATOR = /\s*;\s*|\s+\|\s+|\s+\/\s+/
const ADDRESS_SEPARATOR = /;\s+|\s+\|\s+/

function toEntry(text: string): ContactEntry {
  const label = LABEL_PATTERN.exec(text)
  const body = (label ? label[2] : text).trim()

  if (EMAIL_PATTERN.test(body)) {
    return { kind: 'email', text, href: `mailto:${body}` }
  }

  const sms = SMS_PATTERN.exec(body)
  if (sms) {
    return {
      kind: 'sms',
      text,
      number: sms[2],
      href: `sms:${sms[2]}?&body=${encodeURIComponent(sms[1])}`,
    }
  }

  const extension = EXTENSION_PATTERN.exec(body)
  const withoutExtension = extension ? body.slice(0, extension.index) : body
  const base = withoutExtension.replace(/\s+\([^)]*\)\s*$/, '').trim()
  const digitCount = base.replace(/\D/g, '').length

  if (digitCount >= 7 || base === '988') {
    const dialable = base.replace(/[^0-9A-Za-z+]/g, '')
    return {
      kind: 'phone',
      text,
      number: extension ? `${base} ext. ${extension[1]}` : base,
      href: `tel:${dialable}${extension ? `,${extension[1]}` : ''}`,
    }
  }

  return { kind: 'text', text }
}

export function parseContactEntries(raw: string): ContactEntry[] {
  return raw
    .split(CONTACT_SEPARATOR)
    .map((part) => part.trim())
    .filter(Boolean)
    .map(toEntry)
}

export function getPrimaryContact(raw: string): Extract<ContactEntry, { kind: 'phone' | 'sms' }> | undefined {
  return parseContactEntries(raw).find(
    (entry): entry is Extract<ContactEntry, { kind: 'phone' | 'sms' }> =>
      entry.kind === 'phone' || entry.kind === 'sms',
  )
}

export function splitAddressParts(raw: string): string[] {
  return raw
    .split(ADDRESS_SEPARATOR)
    .map((part) => part.trim())
    .filter(Boolean)
}

export function toMapsQuery(addressPart: string): string {
  return addressPart
    .replace(/<[^>]*>/g, '')
    .replace(/^[^\d:]{1,40}:\s*(?=\d)/, '')
    .replace(/\s*\([^)]*\)\s*$/, '')
    .trim()
}
