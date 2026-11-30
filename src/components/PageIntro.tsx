import type { ReactNode } from 'react'
import { Pill } from './ui'
import { cx } from '../lib/cx'

/** Header band for pages that are not in the Figma file, styled to match the home hero. */
export function PageIntro({ pill, title, sub, children, className }: { pill?: string; title: ReactNode; sub?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={cx('relative overflow-hidden', className)}>
      <div
        className="pointer-events-none absolute inset-x-0 -top-[110px] -z-10 h-[520px] bg-[radial-gradient(60%_80%_at_85%_0%,rgb(102_208_253/0.22),transparent_70%),radial-gradient(45%_70%_at_10%_40%,rgb(152_224_134/0.16),transparent_70%)] lg:-top-[110px]"
        aria-hidden="true"
      />
      <div className="container-page flex flex-col items-center gap-6 pt-12 pb-12 text-center sm:pt-16 lg:pt-20 lg:pb-16">
        {pill && <Pill>{pill}</Pill>}
        <h1 className="text-headline max-w-[820px] text-balance lg:text-[56px] lg:tracking-[-2px]">{title}</h1>
        {sub && <p className="text-body-md max-w-[640px] text-ink-soft">{sub}</p>}
        {children}
      </div>
    </section>
  )
}
