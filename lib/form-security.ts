import { NextResponse } from 'next/server'

export const HONEYPOT_FIELD = 'company_website'
export const STARTED_AT_FIELD = 'form_started_at'

const MAX_BODY_BYTES = 20_000
const MIN_FILL_MS = 3_000
const MAX_FILL_MS = 24 * 60 * 60 * 1000

type RateLimit = { limit: number; windowMs: number }

const memoryBuckets = new Map<string, number[]>()

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown'
}

// Blocks cross-site browser posts (CSRF). Browsers set Sec-Fetch-Site themselves and proxies
// (including the v0 preview) leave it intact, unlike Host, which can be rewritten.
function isSameOrigin(request: Request): boolean {
  const fetchSite = request.headers.get('sec-fetch-site')
  if (fetchSite === 'same-origin') return true
  if (fetchSite === 'cross-site' || fetchSite === 'same-site') return false

  const source = request.headers.get('origin') ?? request.headers.get('referer')
  // Browsers always send Origin on POST, so a request without either is a non-browser
  // client, which cannot be used for CSRF; rate limiting and spam checks still apply.
  if (!source) return true

  const hosts = new Set<string>()
  for (const value of [request.headers.get('host'), request.headers.get('x-forwarded-host')]) {
    value?.split(',').forEach((host) => hosts.add(host.trim()))
  }
  try {
    hosts.add(new URL(request.url).host)
    return hosts.has(new URL(source).host)
  } catch {
    return false
  }
}

async function upstashHit(key: string, windowMs: number): Promise<number | null> {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null

  try {
    const response = await fetch(`${url}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([
        ['INCR', key],
        ['PEXPIRE', key, windowMs, 'NX'],
      ]),
      cache: 'no-store',
    })
    if (!response.ok) return null
    const [incr] = (await response.json()) as Array<{ result?: number }>
    return typeof incr?.result === 'number' ? incr.result : null
  } catch {
    return null
  }
}

function memoryHit(key: string, windowMs: number): number {
  const now = Date.now()
  const recent = (memoryBuckets.get(key) ?? []).filter((time) => now - time < windowMs)
  recent.push(now)
  memoryBuckets.set(key, recent)

  if (memoryBuckets.size > 5_000) {
    for (const [bucketKey, times] of memoryBuckets) {
      if (times.every((time) => now - time >= windowMs)) memoryBuckets.delete(bucketKey)
    }
  }
  return recent.length
}

// Uses a shared Redis store when KV_REST_API_* / UPSTASH_REDIS_REST_* env vars exist,
// otherwise falls back to a per-instance in-memory window.
async function isRateLimited(scope: string, request: Request, { limit, windowMs }: RateLimit) {
  const key = `ratelimit:${scope}:${clientIp(request)}`
  const count = (await upstashHit(key, windowMs)) ?? memoryHit(key, windowMs)
  return count > limit
}

export function singleLine(value: string): string {
  return value.replace(/[\r\n\u2028\u2029]+/g, ' ').trim()
}

export type GuardResult =
  | { ok: true; body: Record<string, unknown> }
  | { ok: false; response: NextResponse }

export async function guardFormSubmission(
  request: Request,
  scope: string,
  rateLimit: RateLimit = { limit: 5, windowMs: 10 * 60 * 1000 },
): Promise<GuardResult> {
  const fail = (error: string, status: number, headers?: Record<string, string>) => ({
    ok: false as const,
    response: NextResponse.json({ error }, { status, headers }),
  })

  if (!isSameOrigin(request)) return fail('Request not allowed.', 403)
  if (!request.headers.get('content-type')?.includes('application/json')) return fail('Unsupported content type.', 415)

  if (await isRateLimited(scope, request, rateLimit)) {
    return fail('Too many submissions. Please wait a few minutes and try again.', 429, {
      'Retry-After': String(Math.ceil(rateLimit.windowMs / 1000)),
    })
  }

  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) return fail('Submission is too large.', 413)

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return fail('Invalid request.', 400)
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return fail('Invalid request.', 400)
  const fields = body as Record<string, unknown>

  const honeypot = fields[HONEYPOT_FIELD]
  if (typeof honeypot === 'string' && honeypot.trim() !== '') {
    // Pretend success so bots get no signal that they were detected.
    return { ok: false, response: NextResponse.json({ success: true }) }
  }

  const startedAt = Number(fields[STARTED_AT_FIELD])
  const elapsed = Date.now() - startedAt
  if (!Number.isFinite(startedAt) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return fail('Please take a moment to complete the form and try again.', 400)
  }

  return { ok: true, body: fields }
}
