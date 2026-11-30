import { FaqSection } from '../components/FaqSection'
import { PricingSection } from '../components/PricingSection'
import { TemplatesSection } from '../components/TemplatesSection'
import { PLATFORMS, byPlatform, type Platform } from '../data/templates'
import { usePageMeta } from '../lib/usePageMeta'

function CategoryPage({ platform }: { platform: Platform }) {
  const info = PLATFORMS[platform]
  usePageMeta(info.plural, `${info.plural} — ${info.blurb}`)
  return (
    <>
      <TemplatesSection
        as="h1"
        title={info.plural}
        sub={info.blurb}
        templates={byPlatform(platform)}
        cta={{ to: '/templates', label: 'see all templates' }}
        className="xl:pt-20"
        eagerCount={4}
      />
      <PricingSection />
      <FaqSection />
    </>
  )
}

export const WebflowPage = () => <CategoryPage platform="webflow" />
export const FramerPage = () => <CategoryPage platform="framer" />
export const FigmaPage = () => <CategoryPage platform="figma" />
