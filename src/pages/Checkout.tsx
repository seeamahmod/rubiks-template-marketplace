import { Link, useSearchParams } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { CircleCheckIcon, LockIcon, ShieldIcon } from '../components/icons'
import { Field, FormNotice, Honeypot, PlatformBadge } from '../components/ui'
import { PLANS } from '../data/site'
import { PLATFORMS, formatPrice, getTemplate, templateTitle } from '../data/templates'
import { EMAIL_RE, NAME_RE, collect, useSecureForm } from '../lib/forms'
import { usePageMeta } from '../lib/usePageMeta'

export default function Checkout() {
  usePageMeta('Checkout')
  const [params] = useSearchParams()
  // Only allow-listed plan ids and known template slugs are honoured.
  const template = getTemplate(params.get('template') ?? undefined)
  const plan = template ? undefined : PLANS.find((p) => p.id === params.get('plan'))
  const free = template?.price === 0

  const { status, errors, message, onSubmit } = useSecureForm(
    'order',
    (v) =>
      collect({
        name: NAME_RE.test(v.name ?? '') ? '' : 'Please enter your name.',
        email: EMAIL_RE.test(v.email ?? '') ? '' : 'Please enter a valid email address.',
      }),
    { template: template?.slug ?? '', plan: plan?.id ?? 'single' },
  )

  if (!template && !plan) {
    return (
      <PageIntro pill="Checkout" title="Choose something to buy first" sub="Pick a template or a plan, then come back here to finish your order.">
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/templates" className="btn btn-dark btn-sm">
            Browse templates
          </Link>
          <Link to="/pricing" className="btn btn-light btn-sm">
            See plans
          </Link>
        </div>
      </PageIntro>
    )
  }

  const itemName = template ? templateTitle(template) : `${plan!.name} — all templates`
  const price = template ? formatPrice(template.price) : plan!.price
  const sent = free
    ? 'Done! Check your inbox for your secure download link.'
    : 'Thanks! We’ve emailed you a secure payment link from our payment provider. Your files unlock as soon as payment clears.'

  return (
    <>
      <PageIntro pill="Secure checkout" title={free ? 'Get your free template' : 'Complete your order'} sub="No account needed. We only ask for what we need to deliver your files." />
      <section className="section pt-0! xl:pt-0!">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_440px]">
          <form onSubmit={onSubmit} noValidate className="card relative flex flex-col gap-6 p-6 sm:p-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.3px]">Your details</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" name="name" autoComplete="name" maxLength={80} required error={errors.name} />
              <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} required error={errors.email} />
            </div>
            <Honeypot />
            <div className="flex gap-3 rounded-2xl bg-surface p-4 text-[15px] leading-[1.5] text-ink-80">
              <LockIcon className="mt-0.5 size-5 shrink-0" />
              <p>
                {free
                  ? 'We’ll email a one-time download link to this address.'
                  : 'We never collect card details on this page. You’ll receive a payment link from our PCI-DSS compliant processor, and we will never ask for card numbers by email.'}
              </p>
            </div>
            <FormNotice status={status} message={message} sent={sent} />
            <button type="submit" className="btn btn-dark w-full sm:w-auto sm:self-start" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : free ? 'Email me the files' : `Request payment link · ${price}`}
            </button>
            <p className="text-[13px] text-ink-soft">
              By continuing you agree to our <Link to="/terms" className="underline underline-offset-2">Terms</Link>,{' '}
              <Link to="/license" className="underline underline-offset-2">License</Link> and{' '}
              <Link to="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
            </p>
          </form>

          <aside className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-[32px] bg-surface p-1">
              {template && (
                <img src={template.thumb} alt="" className="aspect-[16/10] w-full rounded-[28px] object-cover object-top" />
              )}
              <div className="flex flex-col gap-4 p-6">
                <p className="text-[14px] text-ink-soft">{template ? PLATFORMS[template.platform].label : 'Membership'}</p>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-[20px] leading-[1.3] font-semibold">{itemName}</h2>
                  <p className="text-[24px] leading-none font-bold">{price}</p>
                </div>
                {template && <PlatformBadge platform={template.platform} />}
                <ul className="flex flex-col gap-3 border-t border-ink/10 pt-4 text-[15px]">
                  {(plan?.perks ?? ['Single user license', 'Free updates for this template', 'Email support']).map((perk) => (
                    <li key={perk} className="flex items-center gap-2 capitalize">
                      <CircleCheckIcon className="size-5 shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="flex items-center gap-2 px-2 text-[14px] text-ink-soft">
              <ShieldIcon className="size-5" /> 14-day refund on unused templates.{' '}
              <Link to="/refund-policy" className="underline underline-offset-2">
                Policy
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
