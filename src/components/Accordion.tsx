import { useId, useState } from 'react'
import { MinusIcon, PlusIcon } from './icons'
import { cx } from '../lib/cx'

type Item = { title: string; body: string }

/** Disclosure list: one panel open at a time, keyboard and screen-reader friendly. */
export function Accordion({ items, size = 'lg', defaultOpen = 0 }: { items: Item[]; size?: 'lg' | 'md'; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const base = useId()
  const lg = size === 'lg'

  return (
    <ul className={cx('flex flex-col', lg ? 'gap-6' : 'gap-4')}>
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${base}-b${i}`
        const panelId = `${base}-p${i}`
        return (
          <li key={item.title} className="card overflow-hidden">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cx(
                  'flex w-full items-start justify-between gap-6 text-left font-semibold text-ink',
                  lg ? 'p-6 text-[20px] leading-[1.35] tracking-[-0.32px] sm:p-8 sm:text-[24px]' : 'p-6 text-[18px] leading-[1.35] tracking-[-0.24px]',
                )}
              >
                {item.title}
                {isOpen ? (
                  <MinusIcon className={cx('mt-0.5 shrink-0 text-navy', lg ? 'size-6' : 'size-[18px]')} />
                ) : (
                  <PlusIcon className={cx('mt-0.5 shrink-0 text-navy', lg ? 'size-6' : 'size-[18px]')} />
                )}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={cx(
                'grid transition-[grid-template-rows,margin] duration-300 ease-out',
                isOpen ? '-mt-3 grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
              inert={!isOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={cx(
                    'text-ink-soft',
                    lg ? 'px-6 pb-6 text-[16px] leading-[1.5] tracking-[-0.18px] sm:px-8 sm:pb-8 sm:text-[18px]' : 'px-6 pb-6 text-[16px] leading-[1.5] text-ink-80 sm:text-[18px]',
                  )}
                >
                  {item.body}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
