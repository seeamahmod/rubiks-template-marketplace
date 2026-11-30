import { Link } from 'react-router-dom'
import wordmark from '../assets/svg/rubiks-wordmark.svg'
import { FOOTER_LINKS, LEGAL_LINKS, SITE } from '../data/site'
import { EMAIL_RE, collect, useSecureForm } from '../lib/forms'
import { EnvelopeIcon, PhoneIcon } from './icons'
import { Honeypot, Logo } from './ui'
import { cx } from '../lib/cx'

function NewsletterCard() {
  const { status, errors, message, onSubmit } = useSecureForm('newsletter', (v) =>
    collect({ email: EMAIL_RE.test(v.email ?? '') ? '' : 'Please enter a valid email address.' }),
  )
  const error = errors.email || (status === 'error' ? message : '')

  return (
    <div className="flex flex-col gap-8 rounded-3xl bg-surface p-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex max-w-[532px] flex-col gap-[18px]">
        <h2 className="text-[26px] leading-[1.2] font-medium tracking-[-0.48px] sm:text-[32px]">Get Notified of New Templates</h2>
        <p className="text-[16px] leading-[1.5] text-ink-soft">
          Subscribe to get notified when new templates are released. Get access to discounts and more!
        </p>
      </div>
      <form onSubmit={onSubmit} noValidate className="relative flex w-full flex-col gap-3.5 lg:w-auto">
        <label htmlFor="newsletter-email" className="text-[20px] leading-none font-medium tracking-[-0.3px]">
          Enter your email
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="newsletter-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            required
            placeholder="Your email address"
            aria-invalid={error ? true : undefined}
            aria-describedby="newsletter-note"
            className="field border-white/5 sm:w-[348px]"
          />
          <button type="submit" className="btn btn-dark h-14 rounded-lg px-7 text-[16px] shadow-none" disabled={status === 'sending'}>
            {status === 'sending' ? 'Subscribing…' : 'Subscribe'}
          </button>
        </div>
        <Honeypot />
        <p id="newsletter-note" className={cx('text-[12px] leading-[1.25]', error ? 'text-danger' : 'text-ink-soft')} role={error ? 'alert' : undefined}>
          {status === 'sent' ? (
            <span className="text-ink">You’re on the list. Watch your inbox for new drops.</span>
          ) : (
            error || (
              <>
                By subscribing, you agree to our{' '}
                <Link to="/terms" className="underline underline-offset-2 hover:text-ink">
                  terms of service
                </Link>
                .
              </>
            )
          )}
        </p>
      </form>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-16 lg:pt-20">
      <div className="container-page flex flex-col gap-14">
        <NewsletterCard />

        <div className="flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="flex max-w-[385px] flex-col gap-5">
              <Link to="/" aria-label="Rubiks home" className="self-start rounded-md">
                <Logo />
              </Link>
              <p className="text-[16px] leading-[1.5] text-ink-soft">{SITE.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-x-[50px] gap-y-10 md:w-[449px]">
              <nav aria-label="Marketplace" className="flex w-[157px] flex-col gap-5">
                <h2 className="text-[24px] leading-none font-medium tracking-[-0.24px]">Marketplace</h2>
                <ul className="flex flex-col gap-4 text-[16px] leading-[1.5] text-ink-soft">
                  {FOOTER_LINKS.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="transition-colors hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="flex flex-1 flex-col gap-5">
                <h2 className="text-[24px] leading-none font-medium tracking-[-0.24px]">Reach Out</h2>
                <ul className="flex flex-col gap-4 text-[16px] leading-[1.5] text-ink-soft">
                  <li>
                    <a href={SITE.phoneHref} className="flex items-center gap-1 transition-colors hover:text-ink">
                      <PhoneIcon className="size-[18px] shrink-0" />
                      {SITE.phone}
                    </a>
                  </li>
                  <li>
                    <a href={SITE.emailHref} className="flex items-center gap-1 transition-colors hover:text-ink">
                      <EnvelopeIcon className="size-[18px] shrink-0" />
                      {SITE.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <hr className="border-ink/10" />

          <div className="flex flex-col gap-3 text-[16px] leading-[1.5] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Rubiks, Inc. All rights reserved.</p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {LEGAL_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>{SITE.location}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 aspect-[1392/254] w-[96.7%] max-w-[1840px] overflow-hidden lg:mt-[22px]" aria-hidden="true">
        <img src={wordmark} alt="" width={1392} height={318} className="w-full select-none" loading="lazy" decoding="async" />
      </div>
    </footer>
  )
}
