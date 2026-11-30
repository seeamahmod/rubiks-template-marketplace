import { Link, useParams } from 'react-router-dom'
import windowDots from '../assets/svg/window-dots.svg'
import { ArrowLeftIcon, BasketPlusIcon, DownloadIcon } from '../components/icons'
import { ButtonLink } from '../components/ui'
import { formatPrice, getTemplate, templateTitle } from '../data/templates'
import { usePageMeta } from '../lib/usePageMeta'
import NotFound from './NotFound'

export default function TemplatePreview() {
  const { slug } = useParams()
  const t = getTemplate(slug)
  usePageMeta(t ? `${t.name} preview` : undefined)
  if (!t) return <NotFound />
  const free = t.price === 0

  return (
    <section className="container-page flex flex-col gap-6 pt-4 pb-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to={`/templates/${t.slug}`} className="inline-flex items-center gap-2 self-start rounded-lg py-1 text-[16px] font-medium hover:underline hover:underline-offset-4">
          <ArrowLeftIcon className="size-5" />
          Back to details
        </Link>
        <ButtonLink to={`/checkout?template=${t.slug}`} size="sm">
          {free ? <DownloadIcon className="size-4" /> : <BasketPlusIcon className="size-4" />}
          {free ? 'Get it free' : `Purchase for ${formatPrice(t.price)}`}
        </ButtonLink>
      </div>
      <h1 className="sr-only">{templateTitle(t)} — live preview</h1>
      <div className="overflow-hidden rounded-[20px] bg-white shadow-float ring-1 ring-black/5">
        <div className="flex h-12 items-center gap-4 bg-ink px-5">
          <img src={windowDots} width={44} height={12} alt="" className="opacity-60" />
          <p className="flex-1 truncate rounded-md bg-white/10 px-3 py-1 text-center text-[13px] text-white/70">
            {t.slug.replace(/-(webflow|framer|figma)$/, '')}.rubiks.site
          </p>
        </div>
        <div className="max-h-[78vh] overflow-y-auto bg-surface">
          <img src={t.preview ?? t.thumb} alt={`${t.name} full page preview`} className="mx-auto w-full max-w-[1302px]" />
        </div>
      </div>
    </section>
  )
}
