import { Outlet, ScrollRestoration, isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { ButtonLink } from './ui'

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export function Layout() {
  return (
    <Shell>
      <Outlet />
      <ScrollRestoration />
    </Shell>
  )
}

/** Shown when a route throws or a lazy chunk fails to load. Never renders raw error details. */
export function RouteError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404
  const staleChunk = error instanceof Error && /dynamically imported module|Failed to fetch/i.test(error.message)
  return (
    <Shell>
      <section className="section">
        <div className="container-page flex max-w-[640px] flex-col items-center gap-6 text-center">
          <h1 className="text-headline">{notFound ? 'Page not found' : 'Something went wrong'}</h1>
          <p className="text-body-md text-ink-soft">
            {staleChunk
              ? 'A newer version of the site is available. Reload to continue.'
              : 'Please try again. If the problem continues, contact support@rubiks.com.'}
          </p>
          <div className="flex gap-3">
            <ButtonLink to="/" reloadDocument={staleChunk}>
              Back to home
            </ButtonLink>
          </div>
        </div>
      </section>
    </Shell>
  )
}
