import { TESTIMONIALS } from '../data/site'
import { BadgeCheckIcon, StarIcon } from './icons'
import { SectionHeading } from './ui'

// The design shows the three reviews twice (two rows of three).
const ROWS = [...TESTIMONIALS, ...TESTIMONIALS]

export function TestimonialsSection() {
  return (
    <section className="section" aria-label="Customer reviews">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          pill="Customer Success"
          title="Hear from our valuable customers"
          sub="Discover how leading Indian businesses are transforming with RUBIKS"
          className="max-w-[622px]"
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-[24px] lg:gap-y-8">
          {ROWS.map((t, i) => (
            <li key={`${t.name}-${i}`} className={i >= 3 ? 'max-md:hidden' : undefined}>
              <figure className="card flex h-full flex-col gap-6 p-6 lg:min-h-[299px]">
                <figcaption className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <img src={t.avatar} alt="" width={46} height={46} loading="lazy" decoding="async" className="size-[46px] rounded-full" />
                    <div className="flex flex-col gap-[5px]">
                      <p className="flex items-center gap-[3px] text-[16px] leading-[1.5] tracking-[-0.16px] text-[#0c0b0b]">
                        {t.name}
                        <BadgeCheckIcon className="size-4 text-verified" aria-label="Verified buyer" role="img" aria-hidden={undefined} />
                      </p>
                      <p className="text-[12px] leading-none text-[#747474]">{t.when}</p>
                    </div>
                  </div>
                  <div className="flex gap-[3px] text-star" role="img" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }, (_, s) => (
                      <StarIcon key={s} className="size-4" />
                    ))}
                  </div>
                </figcaption>
                <blockquote className="text-[17px] leading-[1.5] tracking-[-0.18px] text-[rgb(36_36_36/0.75)] sm:text-[18px]">
                  {t.quote}
                </blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
