// Vercel serverless function: POST /api/contact
// One hardened intake for every form on the site (contact, newsletter, template submission,
// template report, purchase request). It never echoes user input back, never logs personal
// data, and rejects anything that is not a small, same-origin JSON request.
//
// Delivery: set CONTACT_WEBHOOK_URL (an https:// relay such as Slack, Make, Zapier or Resend) in
// the Vercel project env to forward validated submissions. Without it, valid submissions are
// accepted and discarded, so the site never fails open.
import type { IncomingMessage, ServerResponse } from 'node:http'

type Req = IncomingMessage & { body?: unknown }
type Fields = Record<string, string>

const MAX_BODY_BYTES = 8 * 1024
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const MIN_FILL_MS = 2500
const hits = new Map<string, { start: number; count: number }>() // best effort, per warm instance

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i
const NAME_RE = /^[\p{L}\p{M}' .-]{1,80}$/u
const SLUG_RE = /^[a-z0-9-]{1,60}$/
const URL_RE = /^https:\/\/[^\s<>"']{4,300}$/i

const TOPICS = new Set(['general', 'support', 'licensing', 'partnership', 'billing'])
const PLATFORMS = new Set(['webflow', 'framer', 'figma', 'other'])
const REASONS = new Set(['broken', 'copyright', 'misleading', 'security', 'other'])
const PLANS = new Set(['single', 'yearly', 'lifetime'])

type Rule = { max: number; required?: boolean; test?: (v: string) => boolean; message: string }
const SCHEMAS: Record<string, Record<string, Rule>> = {
  newsletter: {
    email: { max: 254, required: true, test: (v) => EMAIL_RE.test(v), message: 'Enter a valid email address.' },
  },
  contact: {
    name: { max: 80, required: true, test: (v) => NAME_RE.test(v), message: 'Enter your name.' },
    email: { max: 254, required: true, test: (v) => EMAIL_RE.test(v), message: 'Enter a valid email address.' },
    topic: { max: 20, required: true, test: (v) => TOPICS.has(v), message: 'Choose a topic.' },
    message: { max: 2000, required: true, test: (v) => v.length >= 10, message: 'Tell us a little more (10+ characters).' },
  },
  submit: {
    name: { max: 80, required: true, test: (v) => NAME_RE.test(v), message: 'Enter your name.' },
    email: { max: 254, required: true, test: (v) => EMAIL_RE.test(v), message: 'Enter a valid email address.' },
    templateName: { max: 80, required: true, test: (v) => v.length >= 2, message: 'Enter the template name.' },
    platform: { max: 20, required: true, test: (v) => PLATFORMS.has(v), message: 'Choose a platform.' },
    previewUrl: { max: 300, required: true, test: (v) => URL_RE.test(v), message: 'Enter a secure https:// preview link.' },
    message: { max: 2000, message: 'Keep it under 2000 characters.' },
  },
  report: {
    email: { max: 254, required: true, test: (v) => EMAIL_RE.test(v), message: 'Enter a valid email address.' },
    template: { max: 60, required: true, test: (v) => SLUG_RE.test(v), message: 'Choose a template.' },
    reason: { max: 20, required: true, test: (v) => REASONS.has(v), message: 'Choose a reason.' },
    message: { max: 2000, required: true, test: (v) => v.length >= 10, message: 'Describe the issue (10+ characters).' },
  },
  order: {
    name: { max: 80, required: true, test: (v) => NAME_RE.test(v), message: 'Enter your name.' },
    email: { max: 254, required: true, test: (v) => EMAIL_RE.test(v), message: 'Enter a valid email address.' },
    template: { max: 60, test: (v) => v === '' || SLUG_RE.test(v), message: 'Unknown template.' },
    plan: { max: 20, required: true, test: (v) => PLANS.has(v), message: 'Unknown plan.' },
  },
}

function clean(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  // strip control characters (keep newlines/tabs for long text) and trim
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max)
}

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(ip, { start: now, count: 1 })
    if (hits.size > 5000) hits.clear() // bound memory on a long-lived instance
    return false
  }
  entry.count += 1
  return entry.count > MAX_PER_WINDOW
}

function header(req: Req, name: string): string {
  const v = req.headers[name]
  return Array.isArray(v) ? v[0] ?? '' : v ?? ''
}

function sameOrigin(req: Req): boolean {
  const host = header(req, 'x-forwarded-host') || header(req, 'host')
  const origin = header(req, 'origin')
  if (!origin || !host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

async function readJson(req: Req): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') return req.body as Record<string, unknown>
  let size = 0
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    size += (chunk as Buffer).length
    if (size > MAX_BODY_BYTES) throw Object.assign(new Error('too large'), { status: 413 })
    chunks.push(chunk as Buffer)
  }
  const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('bad json')
  return parsed as Record<string, unknown>
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.end(JSON.stringify(body))
}

export default async function handler(req: Req, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return send(res, 405, { ok: false, error: 'Method not allowed' })
  }
  if (!header(req, 'content-type').toLowerCase().startsWith('application/json')) {
    return send(res, 415, { ok: false, error: 'Unsupported media type' })
  }
  if (Number(header(req, 'content-length') || 0) > MAX_BODY_BYTES) {
    return send(res, 413, { ok: false, error: 'Payload too large' })
  }
  if (!sameOrigin(req)) return send(res, 403, { ok: false, error: 'Forbidden' })
  if (header(req, 'sec-fetch-site') && header(req, 'sec-fetch-site') !== 'same-origin') {
    return send(res, 403, { ok: false, error: 'Forbidden' })
  }

  const ip = header(req, 'x-forwarded-for').split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown'
  if (rateLimited(ip)) return send(res, 429, { ok: false, error: 'Too many requests. Please try again later.' })

  let raw: Record<string, unknown>
  try {
    raw = await readJson(req)
  } catch (err) {
    return send(res, (err as { status?: number }).status || 400, { ok: false, error: 'Invalid request' })
  }

  // Honeypot + minimum fill time: bots fill hidden fields and submit instantly. Pretend success.
  if (clean(raw.company, 100) !== '') return send(res, 202, { ok: true })
  const elapsed = Number(raw.elapsedMs)
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return send(res, 202, { ok: true })

  const kind = typeof raw.kind === 'string' && Object.hasOwn(SCHEMAS, raw.kind) ? raw.kind : null
  if (!kind) return send(res, 400, { ok: false, error: 'Invalid request' })

  const schema = SCHEMAS[kind]
  const data: Fields = {}
  const errors: Fields = {}
  for (const [field, rule] of Object.entries(schema)) {
    const value = clean(raw[field], rule.max)
    data[field] = value
    if (!value && !rule.required) continue
    if (!value || (rule.test && !rule.test(value))) errors[field] = rule.message
  }
  if (Object.keys(errors).length) return send(res, 422, { ok: false, errors })

  const webhook = process.env.CONTACT_WEBHOOK_URL
  if (webhook && webhook.startsWith('https://')) {
    try {
      const r = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, ...data, receivedAt: new Date().toISOString() }),
        redirect: 'error',
        signal: AbortSignal.timeout(5000),
      })
      if (!r.ok) throw new Error('relay failed')
    } catch {
      return send(res, 502, { ok: false, error: 'We could not send your message. Please email support@rubiks.com.' })
    }
  }

  return send(res, 202, { ok: true })
}
