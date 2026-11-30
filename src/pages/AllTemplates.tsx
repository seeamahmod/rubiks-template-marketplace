import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { TemplateGrid } from '../components/TemplateCard'
import { MagnifierIcon } from '../components/icons'
import { Button, ButtonLink } from '../components/ui'
import { cx } from '../lib/cx'
import { PLATFORMS, TEMPLATES, type Platform } from '../data/templates'
import { usePageMeta } from '../lib/usePageMeta'

const FILTERS: Array<{ id: 'all' | Platform; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'webflow', label: 'Webflow' },
  { id: 'framer', label: 'Framer' },
  { id: 'figma', label: 'Figma' },
]
const PRICES = [
  { id: 'any', label: 'Any price' },
  { id: 'free', label: 'Free' },
  { id: 'paid', label: 'Premium' },
] as const

// URL params are user-controlled: only allow-listed values are ever used.
const pick = <T extends string>(value: string | null, allowed: readonly T[], fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback

export default function AllTemplates() {
  usePageMeta('All Templates', 'Browse every Webflow, Framer and Figma template on Rubiks.')
  const [params, setParams] = useSearchParams()
  const platform = pick(params.get('platform'), ['all', 'webflow', 'framer', 'figma'] as const, 'all')
  const price = pick(params.get('price'), ['any', 'free', 'paid'] as const, 'any')
  const query = (params.get('q') ?? '').slice(0, 60)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return TEMPLATES.filter(
      (t) =>
        (platform === 'all' || t.platform === platform) &&
        (price === 'any' || (price === 'free' ? t.price === 0 : t.price > 0)) &&
        (!q || `${t.name} ${t.category} ${t.tags.join(' ')} ${PLATFORMS[t.platform].label}`.toLowerCase().includes(q)),
    )
  }, [platform, price, query])

  const update = (key: string, value: string, fallback: string) => {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <PageIntro pill="Marketplace" title="Every template, one place" sub="Webflow, Framer and Figma templates for agencies, SaaS brands, creators and small businesses." />

      <section className="section pt-0! xl:pt-0!">
        <div className="container-page flex flex-col gap-10">
          <div className="flex flex-col gap-4 rounded-3xl bg-surface p-3 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative flex flex-1 items-center lg:max-w-[420px]">
              <span className="sr-only">Search templates</span>
              <MagnifierIcon className="pointer-events-none absolute left-4 size-5 text-ink-soft" />
              <input
                type="search"
                value={query}
                maxLength={60}
                onChange={(e) => update('q', e.target.value, '')}
                placeholder="Search by name, industry or style"
                className="field pl-12"
                autoComplete="off"
                spellCheck={false}
              />
            </label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Platform">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={platform === f.id}
                  onClick={() => update('platform', f.id, 'all')}
                  className={cx(
                    'rounded-[10px] px-5 py-3 text-[15px] leading-none font-medium transition',
                    platform === f.id ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-line',
                  )}
                >
                  {f.label}
                </button>
              ))}
              <span className="mx-1 hidden w-px self-stretch bg-ink/10 sm:block" aria-hidden="true" />
              {PRICES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={price === p.id}
                  onClick={() => update('price', p.id, 'any')}
                  className={cx(
                    'rounded-[10px] px-5 py-3 text-[15px] leading-none font-medium transition',
                    price === p.id ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-line',
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[15px] text-ink-soft" aria-live="polite">
            {results.length} {results.length === 1 ? 'template' : 'templates'}
            {query && (
              <>
                {' '}
                for “<span className="text-ink">{query}</span>”
              </>
            )}
          </p>

          {results.length ? (
            <TemplateGrid templates={results} eagerCount={4} />
          ) : (
            <div className="flex flex-col items-center gap-5 rounded-3xl bg-surface px-6 py-16 text-center">
              <p className="text-[22px] font-semibold">No templates match those filters</p>
              <p className="text-ink-soft">Try a different keyword, or browse everything.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button onClick={() => setParams(new URLSearchParams(), { replace: true })} size="sm">
                  Clear filters
                </Button>
                <ButtonLink to="/submit" variant="light" size="sm">
                  Submit a template
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
