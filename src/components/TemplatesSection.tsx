import type { ReactNode } from 'react'
import type { Template } from '../data/templates'
import { TemplateGrid } from './TemplateCard'
import { ButtonLink } from './ui'
import { cx } from '../lib/cx'

export function ListingHeader({
  title,
  sub,
  cta,
  as: Tag = 'h2',
}: {
  title: ReactNode
  sub: ReactNode
  cta?: { to: string; label: string }
  as?: 'h1' | 'h2'
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <div className="flex max-w-[534px] flex-col gap-5">
        <Tag className="text-headline">{title}</Tag>
        <p className="text-body-md text-ink-soft">{sub}</p>
      </div>
      {cta && (
        <ButtonLink to={cta.to} className="shrink-0">
          {cta.label}
        </ButtonLink>
      )}
    </div>
  )
}

export function TemplatesSection({
  title,
  sub,
  templates,
  cta,
  className,
  as,
  eagerCount,
}: {
  title: ReactNode
  sub: ReactNode
  templates: Template[]
  cta?: { to: string; label: string }
  className?: string
  as?: 'h1' | 'h2'
  eagerCount?: number
}) {
  return (
    <section className={cx('section', className)}>
      <div className="container-page flex flex-col gap-12">
        <ListingHeader title={title} sub={sub} cta={cta} as={as} />
        <TemplateGrid templates={templates} eagerCount={eagerCount} />
      </div>
    </section>
  )
}
