import { Link } from 'react-router-dom'
import { formatPrice, type Template } from '../data/templates'
import { PlatformBadge } from './ui'
import { cx } from '../lib/cx'

export function TemplateCard({ template, eager = false }: { template: Template; eager?: boolean }) {
  const free = template.price === 0
  return (
    <article className="group relative flex flex-col gap-[22px]">
      <div className="relative aspect-[312/350] overflow-hidden rounded-xl bg-surface">
        <img
          src={template.thumb}
          alt={`${template.name} template preview`}
          width={312}
          height={350}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 rounded-xl ring-1 ring-black/5 ring-inset" />
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3 text-ink">
          <h3 className="text-[20px] leading-none font-medium tracking-[-0.2px]">
            <Link to={`/templates/${template.slug}`} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
              {template.name}
            </Link>
          </h3>
          <p className={cx('text-[24px] leading-none font-bold', free && 'text-ink')}>{formatPrice(template.price)}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-[18px] leading-none tracking-[-0.2px] text-ink-soft sm:text-[20px]">{template.category}</p>
          <PlatformBadge platform={template.platform} />
        </div>
      </div>
    </article>
  )
}

export function TemplateGrid({ templates, eagerCount = 0 }: { templates: Template[]; eagerCount?: number }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {templates.map((t, i) => (
        <TemplateCard key={t.slug} template={t} eager={i < eagerCount} />
      ))}
    </div>
  )
}
