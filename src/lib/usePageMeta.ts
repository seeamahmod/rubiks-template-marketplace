import { useEffect } from 'react'

const SUFFIX = 'Rubiks — Premium Website Templates'

/** Sets the document title and meta description for the current route. */
export function usePageMeta(title: string | undefined, description?: string) {
  useEffect(() => {
    document.title = title ? `Rubiks | ${title}` : SUFFIX
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
