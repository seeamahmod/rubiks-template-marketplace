import type { ComponentType, SVGProps } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Accordion } from '../components/Accordion'
import { TemplatesSection } from '../components/TemplatesSection'
import {
  BagReturnIcon,
  BasketPlusIcon,
  CalendarIcon,
  ChevronRightIcon,
  CircleQuestionIcon,
  DownloadIcon,
  EyeIcon,
  FlagIcon,
  House4Icon,
  LayersIcon,
  NoteIcon,
  OfficeIcon,
  SuitcaseIcon,
  TagIcon,
  WindowIcon,
} from '../components/icons'
import { ButtonLink } from '../components/ui'
import { PLATFORMS, TEMPLATE_FEATURES, byPlatform, formatPrice, getTemplate, templateTitle, type Template } from '../data/templates'
import { usePageMeta } from '../lib/usePageMeta'
import NotFound from './NotFound'

type Icon = ComponentType<SVGProps<SVGSVGElement>>

const TAG_ICONS: Record<string, Icon> = { Agency: OfficeIcon, 'Landing page': WindowIcon, Portfolio: LayersIcon }
const PAGE_ICONS: Record<string, Icon> = { Home: House4Icon, Work: SuitcaseIcon, Portfolio: LayersIcon, About: NoteIcon }

function SideCard({ title, items }: { title: string; items: Array<{ label: string; Icon: Icon; to?: string }> }) {
  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-surface px-5 py-6">
      <h2 className="text-[24px] leading-none font-medium tracking-[-0.24px]">{title}</h2>
      <ul className="flex flex-col gap-6">
        {items.map(({ label, Icon, to }) => {
          const inner = (
            <>
              <Icon className="size-4 shrink-0 text-navy" />
              {label}
            </>
          )
          return (
            <li key={label} className="text-[14px] leading-none tracking-[-0.21px] capitalize">
              {to ? (
                <Link to={to} className="inline-flex items-center gap-1 hover:underline hover:underline-offset-4">
                  {inner}
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1">{inner}</span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function overviewFor(t: Template) {
  if (t.overview) return t.overview
  const platform = PLATFORMS[t.platform].label
  return [
    `${t.name} is a ${platform} template crafted for ${t.category.toLowerCase()} brands that want a polished, conversion-focused website without starting from a blank canvas. Every section is designed with generous spacing, clear hierarchy and modern typography so your content does the talking.`,
    `Built for founders, marketers, designers and studios, ${t.name} ships with responsive layouts, reusable components and a tidy style system. Swap in your copy and images, adjust a few colors, and you can launch the same day.`,
  ]
}

export default function TemplateDetail() {
  const { slug } = useParams()
  const t = getTemplate(slug)
  const title = t ? templateTitle(t) : 'Template not found'
  usePageMeta(t ? title : undefined, t ? overviewFor(t)[0] : undefined)
  if (!t) return <NotFound />

  const platform = PLATFORMS[t.platform]
  const free = t.price === 0
  const related = byPlatform('figma').filter((x) => x.slug !== t.slug).slice(0, 4)

  return (
    <>
      {/* Header */}
      <section className="container-page flex flex-col gap-6 py-5">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-[16px] leading-[1.5] tracking-[-0.18px] sm:text-[18px]">
            <li>
              <Link to={`/${t.platform}`} className="hover:underline hover:underline-offset-4">
                {platform.label}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRightIcon className="size-5 text-ink" />
            </li>
            <li aria-current="page">{t.name}</li>
          </ol>
        </nav>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <h1 className="text-[22px] leading-[1.15] font-semibold tracking-[-1px] capitalize sm:text-[24px] sm:tracking-[-1.5px]">{title}</h1>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={`/templates/${t.slug}/preview`} size="sm">
              Preview now
            </ButtonLink>
            <ButtonLink to={`/checkout?template=${t.slug}`} variant="muted" size="sm" className="pr-7 pl-6">
              {free ? <DownloadIcon className="size-4" /> : <BasketPlusIcon className="size-4" />}
              {free ? 'Get it free' : `Purchase for ${formatPrice(t.price)}`}
            </ButtonLink>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {[
            { Icon: CalendarIcon, label: t.updated },
            { Icon: EyeIcon, label: t.views },
            { Icon: WindowIcon, label: `${t.pages.length} pages` },
          ].map(({ Icon, label }) => (
            <li key={label} className="flex items-center gap-1 rounded-full bg-surface py-3.5 pr-6 pl-5 text-[14px] leading-none font-medium tracking-[-0.21px] capitalize">
              <Icon className="size-4 text-navy" />
              {label}
            </li>
          ))}
        </ul>
      </section>

      {/* Preview */}
      <section className="container-page py-5" aria-label="Template preview">
        <div className="flex gap-0 lg:gap-0">
          <Link
            to={`/templates/${t.slug}/preview`}
            className="group relative block flex-1 overflow-hidden rounded-xl bg-surface ring-1 ring-black/5"
          >
            <img
              src={t.preview ?? t.thumb}
              alt={`${t.name} template homepage`}
              width={1302}
              height={650}
              fetchPriority="high"
              decoding="async"
              className="aspect-[1302/650] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.01]"
            />
            <span className="absolute right-4 bottom-4 rounded-full bg-white/90 px-4 py-2 text-[14px] font-medium opacity-0 shadow-pill backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
              Open live preview
            </span>
          </Link>
          <div className="ml-0 hidden w-[18px] shrink-0 lg:block" aria-hidden="true">
            <div className="mt-2 ml-1 h-[83px] w-2.5 rounded-full bg-ink/15" />
          </div>
        </div>
      </section>

      {/* Overview + sidebar */}
      <section className="container-page flex flex-col gap-12 py-16 lg:flex-row lg:py-20">
        <div className="flex min-w-0 flex-col gap-12 lg:w-[961px]">
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] leading-[1.15] font-semibold tracking-[-1.5px]">Overview</h2>
            {overviewFor(t).map((p) => (
              <p key={p.slice(0, 24)} className="text-body-md text-ink-80">
                {p}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] leading-[1.15] font-semibold tracking-[-1.5px]">Features</h2>
            <Accordion size="md" items={TEMPLATE_FEATURES} />
          </div>
        </div>
        <aside className="flex flex-col gap-4 lg:w-[311px] lg:shrink-0">
          <SideCard title="Categories" items={t.tags.map((tag) => ({ label: tag, Icon: TAG_ICONS[tag] ?? TagIcon, to: `/templates?q=${encodeURIComponent(tag)}` }))} />
          <SideCard title="Pages" items={t.pages.map((p) => ({ label: p, Icon: PAGE_ICONS[p] ?? NoteIcon }))} />
          <SideCard
            title="Support"
            items={[
              { label: 'About Templates', Icon: CircleQuestionIcon, to: '/help#templates' },
              { label: 'Refund Policy', Icon: BagReturnIcon, to: '/refund-policy' },
              { label: 'Report Template', Icon: FlagIcon, to: `/report?template=${t.slug}` },
            ]}
          />
        </aside>
      </section>

      <TemplatesSection
        title="Free Figma templates"
        sub="Launch-ready designs crafted for agencies, SaaS brands, and modern creators."
        templates={related}
        cta={{ to: '/figma', label: 'see all templates' }}
        className="xl:pt-20"
      />
    </>
  )
}
