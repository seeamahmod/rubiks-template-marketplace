import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV } from '../data/site'
import { MenuIcon, XmarkIcon } from './icons'
import { ButtonLink, Logo } from './ui'
import { cx } from '../lib/cx'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  // The menu belongs to the page it was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((typeof next === 'function' ? next(open) : next) ? pathname : null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cx(
        'sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300',
        scrolled || open ? 'bg-white/85 shadow-[0_1px_0_rgb(0_0_0/0.05)] backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <nav aria-label="Main" className="container-page relative flex h-[76px] items-center justify-between lg:h-[110px]">
        <Link to="/" aria-label="Rubiks home" className="rounded-md">
          <Logo className="scale-90 origin-left lg:scale-100" />
        </Link>

        <ul className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center lg:flex">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/' || item.to === '/templates'}
                className={({ isActive }) =>
                  cx(
                    'block rounded-[10px] px-6 py-[14px] text-[16px] leading-none font-medium tracking-[-0.24px] capitalize transition-colors',
                    isActive ? 'bg-ink text-white drop-shadow-[0_9px_9.2px_rgb(0_0_0/0.15)]' : 'text-ink hover:bg-ink/5',
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ButtonLink to="/contact" className="hidden sm:inline-flex max-lg:h-12 max-lg:px-7 max-lg:text-[16px]">
            Contact Us
          </ButtonLink>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-xl text-ink hover:bg-ink/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <XmarkIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cx(
          'grid overflow-hidden transition-[grid-template-rows] duration-300 lg:hidden',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
        inert={!open}
      >
        <div className="min-h-0">
          <ul className="container-page flex flex-col gap-1 pt-1 pb-5">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/' || item.to === '/templates'}
                  className={({ isActive }) =>
                    cx(
                      'block rounded-xl px-4 py-3.5 text-[17px] font-medium',
                      isActive ? 'bg-ink text-white' : 'text-ink hover:bg-ink/5',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <ButtonLink to="/contact" className="w-full">
                Contact Us
              </ButtonLink>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
