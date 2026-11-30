import type { ComponentType, SVGProps } from 'react'
import { Link } from 'react-router-dom'
import { Accordion } from '../components/Accordion'
import { PageIntro } from '../components/PageIntro'
import { BagReturnIcon, CircleQuestionIcon, DownloadIcon, EnvelopeIcon, FlagIcon, LockIcon } from '../components/icons'
import { ButtonLink } from '../components/ui'
import { FAQ } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'

const TOPICS: Array<{ Icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; body: string; to: string }> = [
  { Icon: DownloadIcon, title: 'Getting your files', body: 'Where downloads live and how to import them.', to: '#templates' },
  { Icon: LockIcon, title: 'Licensing', body: 'What you can build with a single-user license.', to: '/license' },
  { Icon: BagReturnIcon, title: 'Refunds', body: 'Our 14-day policy for unused templates.', to: '/refund-policy' },
  { Icon: FlagIcon, title: 'Report a problem', body: 'Bugs, copyright or security issues.', to: '/report' },
  { Icon: CircleQuestionIcon, title: 'Sell with us', body: 'Submit your own template for review.', to: '/submit' },
  { Icon: EnvelopeIcon, title: 'Contact support', body: 'A real person replies within a day.', to: '/contact' },
]

const TEMPLATE_FAQ = [
  {
    title: 'How do I get my template after buying?',
    body: 'After payment clears you receive an email with a one-time download link (Figma) or a duplicate/remix link (Webflow, Framer). Links are tied to your email and expire after 7 days, but you can request a new one at any time.',
  },
  {
    title: 'Do I need a paid Webflow or Framer plan?',
    body: 'You can customise any template on a free plan. To publish on a custom domain you will need the platform’s site plan, which is billed by Webflow or Framer directly.',
  },
  {
    title: 'Can I use one template for several clients?',
    body: 'A single-user license covers one end product. For agency or multi-client use, buy one license per project or choose the yearly plan.',
  },
  {
    title: 'Are updates included?',
    body: 'Yes. Bug fixes and compatibility updates are free for the life of the template. Yearly members also get every new template released during their membership.',
  },
]

export default function Help() {
  usePageMeta('Help Center', 'Answers about downloads, licensing, refunds and selling templates on Rubiks.')
  return (
    <>
      <PageIntro pill="Help Center" title="How can we help?" sub="Quick answers about downloading, customising and licensing your templates." />
      <section className="section pt-0! xl:pt-0!">
        <div className="container-page flex flex-col gap-20">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map(({ Icon, title, body, to }) => (
              <li key={title}>
                {to.startsWith('#') ? (
                  <a href={to} className="card flex h-full items-start gap-4 p-6 transition hover:-translate-y-0.5">
                    <TopicInner Icon={Icon} title={title} body={body} />
                  </a>
                ) : (
                  <Link to={to} className="card flex h-full items-start gap-4 p-6 transition hover:-translate-y-0.5">
                    <TopicInner Icon={Icon} title={title} body={body} />
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div id="templates" className="grid scroll-mt-28 gap-10 lg:grid-cols-[360px_1fr]">
            <div className="flex flex-col gap-4">
              <h2 className="text-headline">About templates</h2>
              <p className="text-body-md text-ink-soft">Everything you need to know before and after you buy.</p>
              <ButtonLink to="/contact" variant="light" className="self-start shadow-card">
                Still stuck? Contact us
              </ButtonLink>
            </div>
            <Accordion size="md" items={TEMPLATE_FAQ} />
          </div>

          <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
            <div className="flex flex-col gap-4">
              <h2 className="text-headline">About RUBIKS</h2>
              <p className="text-body-md text-ink-soft">The company, the platform and how we keep it secure.</p>
            </div>
            <Accordion size="md" defaultOpen={null} items={FAQ.map((f) => ({ title: f.q, body: f.a }))} />
          </div>
        </div>
      </section>
    </>
  )
}

function TopicInner({ Icon, title, body }: { Icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; body: string }) {
  return (
    <>
      <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-surface">
        <Icon className="size-6" />
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-[18px] font-semibold tracking-[-0.24px]">{title}</span>
        <span className="text-[15px] text-ink-soft">{body}</span>
      </span>
    </>
  )
}
