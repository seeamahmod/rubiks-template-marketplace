import { PageIntro } from '../components/PageIntro'
import { CircleCheckIcon } from '../components/icons'
import { Field, FormNotice, Honeypot } from '../components/ui'
import { EMAIL_RE, HTTPS_URL_RE, NAME_RE, collect, useSecureForm } from '../lib/forms'
import { usePageMeta } from '../lib/usePageMeta'

const GUIDELINES = [
  'Original work you own the rights to, including fonts and images (or properly licensed).',
  'Responsive from 360px phones up to 2560px displays.',
  'Clean, named layers or classes and a reusable style system.',
  'Accessible: semantic structure, alt text, visible focus states and good contrast.',
  'A live https:// preview link we can review.',
]

export default function SubmitTemplate() {
  usePageMeta('Submit a Template', 'Sell your Webflow, Framer or Figma template on Rubiks.')
  const { status, errors, message, onSubmit } = useSecureForm('submit', (v) =>
    collect({
      name: NAME_RE.test(v.name ?? '') ? '' : 'Please enter your name.',
      email: EMAIL_RE.test(v.email ?? '') ? '' : 'Please enter a valid email address.',
      templateName: (v.templateName ?? '').length >= 2 ? '' : 'Please enter the template name.',
      platform: ['webflow', 'framer', 'figma', 'other'].includes(v.platform ?? '') ? '' : 'Please choose a platform.',
      previewUrl: HTTPS_URL_RE.test(v.previewUrl ?? '') ? '' : 'Please enter a secure https:// link.',
    }),
  )

  return (
    <>
      <PageIntro pill="Creators" title="Sell your templates on Rubiks" sub="Reach thousands of builders. Keep 80% of every sale, get paid monthly, and let us handle licensing, support and refunds." />
      <section className="section pt-0! xl:pt-0!">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_420px]">
          <form onSubmit={onSubmit} noValidate className="card relative flex flex-col gap-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" autoComplete="name" maxLength={80} required error={errors.name} />
              <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} required error={errors.email} />
              <Field label="Template name" name="templateName" maxLength={80} required error={errors.templateName} />
              <Field as="select" label="Platform" name="platform" required error={errors.platform} defaultValue="">
                <option value="" disabled>
                  Choose a platform
                </option>
                <option value="webflow">Webflow</option>
                <option value="framer">Framer</option>
                <option value="figma">Figma</option>
                <option value="other">Other</option>
              </Field>
            </div>
            <Field label="Live preview link" name="previewUrl" type="url" inputMode="url" placeholder="https://" maxLength={300} required error={errors.previewUrl} />
            <Field as="textarea" label="Anything else we should know? (optional)" name="message" maxLength={2000} rows={5} error={errors.message} />
            <Honeypot />
            <FormNotice status={status} message={message} sent="Thanks! Our review team will look at your template and reply within 5 business days." />
            <button type="submit" className="btn btn-dark self-start" disabled={status === 'sending'}>
              {status === 'sending' ? 'Submitting…' : 'Submit for review'}
            </button>
          </form>
          <aside className="flex flex-col gap-5 rounded-[32px] bg-surface p-6 sm:p-8">
            <h2 className="text-[24px] font-medium tracking-[-0.24px]">Review guidelines</h2>
            <ul className="flex flex-col gap-4">
              {GUIDELINES.map((g) => (
                <li key={g} className="flex gap-2 text-[16px] leading-[1.5] text-ink-80">
                  <CircleCheckIcon className="mt-0.5 size-5 shrink-0 text-sky" />
                  {g}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
