import { PageIntro } from '../components/PageIntro'
import { ClockIcon, EnvelopeIcon, MapPinIcon, PhoneIcon } from '../components/icons'
import { Field, FormNotice, Honeypot } from '../components/ui'
import { SITE } from '../data/site'
import { EMAIL_RE, NAME_RE, collect, useSecureForm } from '../lib/forms'
import { usePageMeta } from '../lib/usePageMeta'

const TOPICS = [
  ['general', 'General question'],
  ['support', 'Template support'],
  ['licensing', 'Licensing'],
  ['billing', 'Billing & refunds'],
  ['partnership', 'Partnership'],
] as const

export default function Contact() {
  usePageMeta('Contact Us', 'Talk to the Rubiks team about templates, licensing, billing or partnerships.')
  const { status, errors, message, onSubmit } = useSecureForm('contact', (v) =>
    collect({
      name: NAME_RE.test(v.name ?? '') ? '' : 'Please enter your name.',
      email: EMAIL_RE.test(v.email ?? '') ? '' : 'Please enter a valid email address.',
      topic: TOPICS.some(([id]) => id === v.topic) ? '' : 'Please choose a topic.',
      message: (v.message ?? '').length >= 10 ? '' : 'Please tell us a little more (10+ characters).',
    }),
  )

  const info = [
    { Icon: PhoneIcon, label: 'Call us', value: SITE.phone, href: SITE.phoneHref },
    { Icon: EnvelopeIcon, label: 'Email', value: SITE.email, href: SITE.emailHref },
    { Icon: MapPinIcon, label: 'Office', value: SITE.location },
    { Icon: ClockIcon, label: 'Response time', value: 'Within 1 business day' },
  ]

  return (
    <>
      <PageIntro pill="Contact" title="We’re here whenever you need us" sub="Questions about a template, a license or an order? Send us a message and a real person will get back to you." />
      <section className="section pt-0! xl:pt-0!">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_420px]">
          <form onSubmit={onSubmit} noValidate className="card relative flex flex-col gap-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" autoComplete="name" maxLength={80} required error={errors.name} />
              <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} required error={errors.email} />
            </div>
            <Field as="select" label="Topic" name="topic" required error={errors.topic} defaultValue="">
              <option value="" disabled>
                Choose a topic
              </option>
              {TOPICS.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </Field>
            <Field as="textarea" label="Message" name="message" maxLength={2000} required rows={6} error={errors.message} placeholder="How can we help?" />
            <Honeypot />
            <FormNotice status={status} message={message} sent="Thanks! Your message is on its way. We reply within one business day." />
            <button type="submit" className="btn btn-dark self-start" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>

          <aside className="flex flex-col gap-4 rounded-[32px] bg-surface p-6 sm:p-8">
            <h2 className="text-[24px] font-medium tracking-[-0.24px]">Reach out directly</h2>
            <ul className="flex flex-col gap-3">
              {info.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-surface">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] text-ink-soft">{label}</p>
                    {href ? (
                      <a href={href} className="block truncate text-[16px] font-medium hover:underline hover:underline-offset-4">
                        {value}
                      </a>
                    ) : (
                      <p className="text-[16px] font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
