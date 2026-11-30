// Client-side helpers for every form. Validation mirrors api/contact.ts for fast, friendly
// feedback; the server re-validates everything and is the only source of truth.
import { useEffect, useRef, useState, type FormEvent } from 'react'

export const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i
export const NAME_RE = /^[\p{L}\p{M}' .-]{1,80}$/u
export const HTTPS_URL_RE = /^https:\/\/[^\s<>"']{4,300}$/i

export type Kind = 'contact' | 'newsletter' | 'submit' | 'report' | 'order'
export type Values = Record<string, string>
export type Errors = Record<string, string>
export type Validator = (values: Values) => Errors

export type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

/** POST JSON to our own API. Never follows redirects and never sends cookies. */
async function submitForm(payload: Record<string, unknown>) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    redirect: 'error',
    cache: 'no-store',
    referrerPolicy: 'same-origin',
    body: JSON.stringify(payload),
  })
  let body: { error?: string; errors?: Errors } = {}
  try {
    body = await res.json()
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    const err = new Error(body.error || 'Something went wrong. Please try again or email support@rubiks.com.') as Error & {
      fieldErrors?: Errors
    }
    err.fieldErrors = body.errors
    throw err
  }
}

/**
 * Shared form state: values, validation, honeypot + fill-time tracking, and submission.
 * Reads values from the form element (uncontrolled inputs) so typing never re-renders the page.
 */
export function useSecureForm(kind: Kind, validate: Validator, extra: Values = {}) {
  const startedAt = useRef(0)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [message, setMessage] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const values: Values = { ...extra }
    for (const [key, value] of new FormData(form).entries()) {
      if (typeof value === 'string') values[key] = value.trim()
    }
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus('idle')
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)
      first?.focus()
      return
    }
    setStatus('sending')
    setMessage('')
    try {
      await submitForm({ ...values, kind, elapsedMs: Date.now() - startedAt.current })
      setStatus('sent')
      form.reset()
    } catch (err) {
      const e = err as Error & { fieldErrors?: Errors }
      if (e.fieldErrors) setErrors(e.fieldErrors)
      setMessage(e.message)
      setStatus('error')
    }
  }

  return { status, errors, message, onSubmit }
}

export const required = (v: string | undefined, msg: string) => (!v ? msg : '')

export function collect(checks: Record<string, string>): Errors {
  return Object.fromEntries(Object.entries(checks).filter(([, msg]) => msg))
}
