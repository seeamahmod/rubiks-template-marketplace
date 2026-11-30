import type { ComponentType, SVGProps } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Accordion } from '../components/Accordion'
import { TemplatesSection } from '../components/TemplatesSection'
import {
  BagReturnIcon,
  BasketPlusIcon,
  CalendarIcon,
  ChevronRightIcon,
  CircleCheckIcon,
  CircleQuestionIcon,
  DownloadIcon,
  EnvelopeIcon,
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
import { PLATFORMS, TEMPLATE_FEATURES, TEMPLATES, byPlatform, formatPrice, getTemplate, templateTitle, type Template } from '../data/templates'
import { usePageMeta } from '../lib/usePageMeta'
import NotFound from './NotFound'

type Icon = ComponentType<SVGProps<SVGSVGElement>>

const TAG_ICONS: Record<string, Icon> = { Agency: OfficeIcon, 'Landing page': WindowIcon, Portfolio: LayersIcon }
const PAGE_ICONS: Record<string, Icon> = {
  Home: House4Icon,
  Work: SuitcaseIcon,
  Projects: SuitcaseIcon,
  Portfolio: LayersIcon,
  Lookbook: LayersIcon,
  Gallery: LayersIcon,
  Listings: LayersIcon,
  Shop: BasketPlusIcon,
  Product: TagIcon,
  Pricing: TagIcon,
  Booking: CalendarIcon,
  Schedule: CalendarIcon,
  Property: House4Icon,
  Studio: OfficeIcon,
  Contact: EnvelopeIcon,
  RSVP: EnvelopeIcon,
}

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

const OVERVIEW_ANGLES: Record<string, { pitch: string; extras: string }> = {
  Portfolio: { pitch: 'built to put your work front and centre with bold case studies, quiet typography and plenty of breathing room.', extras: 'filterable project grids, case-study layouts' },
  SaaS: { pitch: 'designed to explain your product fast and turn visitors into sign-ups with clear feature stories and social proof.', extras: 'pricing tables, feature sections, a blog' },
  eCommerce: { pitch: 'an editorial storefront that makes every product feel premium, from the lookbook to the checkout button.', extras: 'product pages, collection grids, a lookbook' },
  Business: { pitch: 'a trustworthy, conversion-focused site that explains what you do and makes it easy to get in touch.', extras: 'service blocks, testimonials, contact forms' },
  Healthcare: { pitch: 'calm, reassuring and accessible, so patients can find a service and book an appointment in a few clicks.', extras: 'team profiles, service menus, booking sections' },
  Events: { pitch: 'a warm, story-led site for sharing your day, the schedule and everything guests need to know.', extras: 'timeline, gallery and RSVP sections' },
  Agency: { pitch: 'a confident studio site with big visuals, project storytelling and a clear path to a new brief.', extras: 'project showcases, a journal, team sections' },
  'Real estate': { pitch: 'a polished property showcase with searchable listings, rich detail pages and agent profiles.', extras: 'listing grids, property detail pages, agent cards' },
}

function overviewFor(t: Template) {
  if (t.overview) return t.overview
  const platform = PLATFORMS[t.platform].label
  const angle = OVERVIEW_ANGLES[t.tags[0]] ?? OVERVIEW_ANGLES.Business
  const pages = t.pages.slice(1).join(', ').replace(/, ([^,]*)$/, ' and $1')
  return [
    `${t.name} is a ${platform} template for ${t.category.toLowerCase()} — ${angle.pitch}`,
    `It ships with ${t.pages.length} pages (Home, ${pages}), ${angle.extras}, responsive layouts from 360px to 2560px and a tidy style system. Swap in your copy and images, adjust a few colors, and you can launch the same day.`,
  ]
}

export default function TemplateDetail() {
  const { slug } = useParams()
  // Keyed by slug so accordion and image state never carry over between templates.
  return <TemplateDetailView key={slug} slug={slug} />
}

function TemplateDetailView({ slug }: { slug: string | undefined }) {
  const t = getTemplate(slug)
  const title = t ? templateTitle(t) : 'Template not found'
  usePageMeta(t ? title : undefined, t ? overviewFor(t)[0] : undefined)
  if (!t) return <NotFound />

  const platform = PLATFORMS[t.platform]
  const free = t.price === 0
  // Same platform first, then the same industry on other platforms.
  const related = [...byPlatform(t.platform), ...TEMPLATES.filter((x) => x.category === t.category)]
    .filter((x, i, all) => x.slug !== t.slug && all.findIndex((y) => y.slug === x.slug) === i)
    .slice(0, 4)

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
      <section className="container-page animate-fade-up py-5" aria-label="Template preview">
        {t.preview ? (
          <div className="flex">
            <Link to={`/templates/${t.slug}/preview`} className="group relative block flex-1 overflow-hidden rounded-xl bg-surface ring-1 ring-black/5">
              <img
                src={t.preview}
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
            <div className="hidden w-[18px] shrink-0 lg:block" aria-hidden="true">
              <div className="mt-2 ml-1 h-[83px] w-2.5 rounded-full bg-ink/15" />
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
            <Link
              to={`/templates/${t.slug}/preview`}
              className="group relative flex items-center justify-center overflow-hidden rounded-[24px] bg-surface p-5 ring-1 ring-black/5 sm:p-10 lg:h-[650px]"
            >
              <div className="w-full max-w-[460px] overflow-hidden rounded-2xl bg-white shadow-float ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-y-1">
                <div className="flex h-9 items-center gap-1.5 border-b border-line px-4" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-ink/15" />
                  <span className="size-2.5 rounded-full bg-ink/15" />
                  <span className="size-2.5 rounded-full bg-ink/15" />
                </div>
                <img
                  src={t.thumb}
                  alt={`${t.name} template homepage`}
                  width={460}
                  height={516}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[312/350] w-full object-cover object-top"
                />
              </div>
              <span className="absolute right-4 bottom-4 rounded-full bg-white/90 px-4 py-2 text-[14px] font-medium shadow-pill backdrop-blur transition group-hover:bg-white">
                Open live preview
              </span>
            </Link>
            <aside className="flex flex-col gap-6 rounded-[24px] bg-surface p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <p className="text-[14px] text-ink-soft">{platform.label} template</p>
                  <h2 className="text-[28px] leading-[1.1] font-semibold tracking-[-1px]">{t.name}</h2>
                  <p className="text-[16px] text-ink-soft">{t.category}</p>
                </div>
                <p className="text-[32px] leading-none font-bold">{formatPrice(t.price)}</p>
              </div>
              <p className="text-[16px] leading-[1.5] text-ink-80">{overviewFor(t)[0]}</p>
              <ul className="flex flex-col gap-3 border-t border-ink/10 pt-5 text-[15px]">
                {[
                  `${t.pages.length} ready-made pages`,
                  'Responsive from 360px to 2560px',
                  free ? 'Free for personal & commercial use' : 'Single-user commercial license',
                  'Free updates & email support',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CircleCheckIcon className="size-5 shrink-0 text-sky" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3">
                <ButtonLink to={`/checkout?template=${t.slug}`} className="w-full">
                  {free ? 'Get it free' : `Purchase for ${formatPrice(t.price)}`}
                </ButtonLink>
                <ButtonLink to={`/templates/${t.slug}/preview`} variant="light" className="w-full shadow-card">
                  Preview now
                </ButtonLink>
              </div>
            </aside>
          </div>
        )}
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
        title={t.platform === 'figma' ? 'More free Figma templates' : `More ${platform.plural}`}
        sub={platform.blurb}
        templates={related}
        cta={{ to: `/${t.platform}`, label: 'see all templates' }}
        className="xl:pt-20"
      />
    </>
  )
}
