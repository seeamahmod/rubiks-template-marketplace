import { FAQ } from '../data/site'
import { Accordion } from './Accordion'
import { SectionHeading } from './ui'
import { cx } from '../lib/cx'

export function FaqSection({ className }: { className?: string }) {
  return (
    <section className={cx('section', className)} aria-label="Frequently asked questions">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          pill="FAQ"
          title="Your Frequently Asked Questions"
          sub="Get answers to common questions about RUBIKS and our products"
          className="max-w-[622px]"
        />
        <div className="mx-auto w-full max-w-[1094px]">
          <Accordion items={FAQ.map((f) => ({ title: f.q, body: f.a }))} />
        </div>
      </div>
    </section>
  )
}
