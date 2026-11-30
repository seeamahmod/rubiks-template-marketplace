import { useSearchParams } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { Field, FormNotice, Honeypot } from '../components/ui'
import { PLATFORMS, TEMPLATES, getTemplate } from '../data/templates'
import { EMAIL_RE, collect, useSecureForm } from '../lib/forms'
import { usePageMeta } from '../lib/usePageMeta'

const REASONS = [
  ['broken', 'Broken or not working'],
  ['copyright', 'Copyright or trademark issue'],
  ['misleading', 'Misleading listing'],
  ['security', 'Security concern'],
  ['other', 'Something else'],
] as const

export default function ReportTemplate() {
  usePageMeta('Report a Template')
  const [params] = useSearchParams()
  const preset = getTemplate(params.get('template') ?? undefined)?.slug ?? ''
  const { status, errors, message, onSubmit } = useSecureForm('report', (v) =>
    collect({
      email: EMAIL_RE.test(v.email ?? '') ? '' : 'Please enter a valid email address.',
      template: getTemplate(v.template) ? '' : 'Please choose a template.',
      reason: REASONS.some(([id]) => id === v.reason) ? '' : 'Please choose a reason.',
      message: (v.message ?? '').length >= 10 ? '' : 'Please describe the issue (10+ characters).',
    }),
  )

  return (
    <>
      <PageIntro pill="Trust & Safety" title="Report a template" sub="Spotted a bug, a copyright problem or something unsafe? Tell us and we’ll investigate within 48 hours." />
      <section className="section pt-0! xl:pt-0!">
        <form onSubmit={onSubmit} noValidate className="container-page card relative flex max-w-[760px]! flex-col gap-5 p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field as="select" label="Template" name="template" required error={errors.template} defaultValue={preset}>
              <option value="" disabled>
                Choose a template
              </option>
              {TEMPLATES.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name} ({PLATFORMS[t.platform].label})
                </option>
              ))}
            </Field>
            <Field as="select" label="Reason" name="reason" required error={errors.reason} defaultValue="">
              <option value="" disabled>
                Choose a reason
              </option>
              {REASONS.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </Field>
          </div>
          <Field label="Your email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} required error={errors.email} />
          <Field as="textarea" label="What’s wrong?" name="message" maxLength={2000} required rows={6} error={errors.message} />
          <Honeypot />
          <FormNotice status={status} message={message} sent="Thank you. Our Trust & Safety team will review this report within 48 hours." />
          <button type="submit" className="btn btn-dark self-start" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send report'}
          </button>
        </form>
      </section>
    </>
  )
}
