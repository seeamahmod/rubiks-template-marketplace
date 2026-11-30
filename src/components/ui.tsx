import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import badgeFigma from '../assets/svg/badge-figma.svg'
import badgeWebflowFigma from '../assets/svg/badge-webflow-figma.svg'
import framerLogo from '../assets/svg/framer.svg'
import windowDots from '../assets/svg/window-dots.svg'
import type { Platform } from '../data/templates'
import { cx } from '../lib/cx'


/** Rubiks mark + wordmark. The mark is inline so it inherits `currentColor`. */
export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-[3px] text-ink', className)}>
      <svg viewBox="0 0 40 38" className={cx('h-[38px] w-10', markClassName)} aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M18.0443 23.5901C19.6344 22.2857 21.9803 22.517 23.2849 24.1069L28.482 30.4411L24.8906 33.3877L20.5205 28.0614L14.899 32.6737L11.7101 28.7871L18.0443 23.5901Z" />
        <path fill="currentColor" d="M22.1695 14.4099C20.5795 15.7144 18.2335 15.483 16.9289 13.8931L11.7319 7.5589L15.3173 4.61723L19.6873 9.94355L25.3149 5.32632L28.5037 9.21291L22.1695 14.4099Z" />
        <path fill="currentColor" d="M14.4099 16.3897C15.7144 17.9797 15.483 20.3256 13.8931 21.6302L7.5589 26.8273L4.72439 23.3725L10.0507 19.0024L5.32632 13.2443L9.21291 10.0554L14.4099 16.3897Z" />
        <path fill="currentColor" d="M25.2659 21.2379C23.9614 19.6479 24.1928 17.3019 25.7827 15.9973L32.1169 10.8003L35.346 14.736L30.0196 19.1061L34.3495 24.3833L30.4629 27.5721L25.2659 21.2379Z" />
      </svg>
      <span className="text-[29.25px] leading-none font-bold tracking-[-0.3px]">Rubiks</span>
    </span>
  )
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('pill', className)}>{children}</span>
}

type Variant = 'dark' | 'light' | 'muted'
const variantClass: Record<Variant, string> = { dark: 'btn-dark', light: 'btn-light', muted: 'btn-muted' }

export function ButtonLink({
  variant = 'dark',
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: 'sm' }) {
  return <Link {...props} className={cx('btn', size === 'sm' && 'btn-sm', variantClass[variant], className)} />
}

export function Button({
  variant = 'dark',
  size,
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & { variant?: Variant; size?: 'sm' }) {
  return <button type={type} {...props} className={cx('btn', size === 'sm' && 'btn-sm', variantClass[variant], className)} />
}

export function SectionHeading({
  pill,
  title,
  sub,
  className,
  as: Tag = 'h2',
}: {
  pill?: string
  title: ReactNode
  sub?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cx('mx-auto flex max-w-[660px] flex-col items-center gap-6 text-center', className)}>
      {pill && <Pill>{pill}</Pill>}
      <Tag className="text-headline text-balance">{title}</Tag>
      {sub && <p className="text-body-md text-ink-soft">{sub}</p>}
    </div>
  )
}

/** The small platform marks shown under every template card. */
export function PlatformBadge({ platform }: { platform: Platform }) {
  if (platform === 'webflow')
    return <img src={badgeWebflowFigma} width={50} height={22} alt="Webflow + Figma" className="h-[22px] w-[50px]" />
  if (platform === 'framer')
    return (
      <span className="flex items-center gap-2" aria-label="Framer + Figma" role="img">
        <img src={framerLogo} width={18} height={18} alt="" className="size-[18px]" />
        <img src={badgeFigma} width={18} height={22} alt="" className="h-[22px] w-[18px]" />
      </span>
    )
  return <img src={badgeFigma} width={18} height={22} alt="Figma" className="h-[22px] w-[18px]" />
}

/** Skeleton browser window used in the "Drag and drop" and features illustrations. */
export function BrowserMock({ className }: { className?: string }) {
  return (
    <div className={cx('overflow-hidden rounded-[24px] bg-white shadow-float', className)} aria-hidden="true">
      <div className="flex h-[55px] items-center bg-line px-[21px]">
        <img src={windowDots} width={44} height={12} alt="" />
      </div>
      <div className="space-y-3 p-[27px] pt-[19px]">
        <div className="h-[13px] w-[52%] rounded-lg bg-skeleton" />
        <div className="h-[13px] w-[29%] rounded-lg bg-skeleton" />
        <div className="grid grid-cols-3 gap-3 pt-4">
          <div className="h-[79px] rounded-xl bg-skeleton" />
          <div className="h-[79px] rounded-xl bg-skeleton" />
          <div className="h-[79px] rounded-xl bg-skeleton" />
        </div>
        <div className="h-[140px] rounded-xl bg-skeleton" />
      </div>
    </div>
  )
}

/** Visually hidden trap field. Real users never see or fill it; bots usually do. */
export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label>
        Company
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

export function Field({
  label,
  name,
  error,
  as = 'input',
  children,
  ...rest
}: {
  label: string
  name: string
  error?: string
  as?: 'input' | 'textarea' | 'select'
  children?: ReactNode
} & Omit<ComponentProps<'input'>, 'name'> &
  Pick<ComponentProps<'textarea'>, 'rows'>) {
  const id = `f-${name}`
  const shared = {
    id,
    name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-err` : undefined,
    className: cx('field', as === 'textarea' && 'min-h-36 resize-y', as === 'select' && 'appearance-none'),
  }
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea {...shared} rows={rest.rows ?? 5} maxLength={rest.maxLength} required={rest.required} placeholder={rest.placeholder} />
      ) : as === 'select' ? (
        <select {...shared} required={rest.required} defaultValue={(rest.defaultValue as string) ?? ''}>
          {children}
        </select>
      ) : (
        <input {...rest} {...shared} />
      )}
      {error && (
        <p id={`${id}-err`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function FormNotice({ status, message, sent }: { status: string; message: string; sent: string }) {
  if (status === 'sent')
    return (
      <p role="status" className="rounded-xl bg-mint/25 px-4 py-3 text-[15px] text-ink">
        {sent}
      </p>
    )
  if (status === 'error' && message)
    return (
      <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-[15px] text-danger">
        {message}
      </p>
    )
  return null
}
