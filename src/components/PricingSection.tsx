import figmaLogo from '../assets/svg/figma.svg'
import framerLogo from '../assets/svg/framer.svg'
import webflowLogo from '../assets/svg/webflow-plan.svg'
import { PLAN_INCLUDES, PLANS, type Plan } from '../data/site'
import { CircleCheckIcon } from './icons'
import { ButtonLink, SectionHeading } from './ui'
import { cx } from '../lib/cx'

const platformIcon = {
  webflow: <img src={webflowLogo} width={60} height={60} alt="" className="size-[52px] shrink-0 sm:size-[60px]" />,
  figma: (
    <span className="grid size-[52px] shrink-0 place-items-center rounded-[9px] bg-white sm:size-[60px]">
      <img src={figmaLogo} width={40} height={40} alt="" className="size-[34px] sm:size-[39.6px]" />
    </span>
  ),
  framer: (
    <span className="grid size-[52px] shrink-0 place-items-center rounded-[9px] bg-white sm:size-[60px]">
      <img src={framerLogo} width={40} height={40} alt="" className="size-[34px] sm:size-[39.6px]" />
    </span>
  ),
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[32px] bg-surface p-1">
      <header className="flex flex-col gap-2 p-6 text-ink">
        <h3 className="text-[24px] leading-none font-medium tracking-[-1.08px] capitalize">{plan.name}</h3>
        <p className="text-[14px] leading-[1.5] tracking-[-0.21px] first-letter:uppercase">{plan.blurb}</p>
      </header>
      <div className="flex flex-1 flex-col gap-6 rounded-3xl bg-white p-3 shadow-soft sm:p-4">
        <div className="flex flex-col gap-6 rounded-[18px] bg-surface p-6">
          <p className="tracking-[-1.8px] text-ink capitalize">
            <span className="text-[40px] leading-[1.2] font-medium">{plan.price}</span>
            <span className="text-[24px] leading-[1.2] font-medium">{plan.period}</span>
          </p>
          <ButtonLink to={`/checkout?plan=${plan.id}`} className="w-full rounded-full border-0 bg-ink bg-none shadow-none hover:bg-ink-2">
            {plan.cta}
          </ButtonLink>
        </div>
        <div className="flex flex-col gap-6 p-2 sm:p-4">
          <ul className="flex flex-col gap-6">
            {PLAN_INCLUDES.map((item) => (
              <li key={item.title} className="flex items-center gap-2 rounded-xl bg-surface p-3">
                {platformIcon[item.platform]}
                <div className="flex flex-col gap-[7px] leading-none text-ink capitalize">
                  <p className="text-[16px] tracking-[-0.27px] sm:text-[18px]">{item.title}</p>
                  <p className="text-[14px] tracking-[-0.21px] opacity-75">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-6">
            {plan.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2 text-[16px] leading-[1.2] tracking-[-0.27px] text-ink capitalize sm:text-[18px]">
                <CircleCheckIcon className="size-5 shrink-0" />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export function PricingSection({ className, as = 'h2' }: { className?: string; as?: 'h1' | 'h2' }) {
  return (
    <section className={cx('section', className)} aria-label="Pricing">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading as={as} pill="Pricing" title="Get the best pricing plan as you desire" className="max-w-[560px]" />
        <div className="grid gap-[26px] lg:grid-cols-2">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  )
}
