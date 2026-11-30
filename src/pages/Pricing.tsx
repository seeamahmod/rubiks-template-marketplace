import { FaqSection } from '../components/FaqSection'
import { PricingSection } from '../components/PricingSection'
import { usePageMeta } from '../lib/usePageMeta'

export default function Pricing() {
  usePageMeta('Pricing', 'One plan, every template. Choose yearly access or pay once for lifetime updates.')
  return (
    <>
      <PricingSection as="h1" className="xl:pt-20" />
      <FaqSection />
    </>
  )
}
