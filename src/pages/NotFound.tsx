import { PageIntro } from '../components/PageIntro'
import { ButtonLink } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <PageIntro pill="404" title="This page took a day off" sub="The link may be broken or the page may have moved. Let’s get you back to the templates.">
      <div className="flex flex-wrap justify-center gap-3 pb-10">
        <ButtonLink to="/">Back to home</ButtonLink>
        <ButtonLink to="/templates" variant="light" className="shadow-card">
          Browse templates
        </ButtonLink>
      </div>
    </PageIntro>
  )
}
