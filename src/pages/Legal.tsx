import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { usePageMeta } from '../lib/usePageMeta'

function LegalPage({ title, pill, updated, intro, children }: { title: string; pill: string; updated: string; intro: string; children: ReactNode }) {
  usePageMeta(title, intro)
  return (
    <>
      <PageIntro pill={pill} title={title} sub={intro}>
        <p className="text-[14px] text-ink-soft">Last updated {updated}</p>
      </PageIntro>
      <section className="section pt-0! xl:pt-0!">
        <article className="container-page prose-legal max-w-[820px]!">{children}</article>
      </section>
    </>
  )
}

export function LicensePage() {
  return (
    <LegalPage title="License" pill="Legal" updated="November 30, 2026" intro="What you can and can’t do with a Rubiks template.">
      <h2>Single-user license</h2>
      <p>Every purchase grants one person or organisation a non-exclusive, worldwide, perpetual license to use the template to create one end product for yourself or one client.</p>
      <h2>You may</h2>
      <ul>
        <li>Modify, adapt and combine the template with your own content.</li>
        <li>Use it for commercial projects, including client work (one license per project).</li>
        <li>Publish the resulting website on any domain you control.</li>
      </ul>
      <h2>You may not</h2>
      <ul>
        <li>Resell, sublicense, share or redistribute the template files, even modified.</li>
        <li>Offer the template, or a derivative, in another marketplace or template library.</li>
        <li>Claim the original design as your own work.</li>
      </ul>
      <h2>Free templates</h2>
      <p>Free Figma templates follow the same license. Attribution is appreciated but not required.</p>
      <h2>Memberships</h2>
      <p>The yearly and lifetime plans grant the single-user license for every template downloaded while your membership is active. Sites you launched remain licensed if your membership ends.</p>
    </LegalPage>
  )
}

export function RefundPage() {
  return (
    <LegalPage title="Refund Policy" pill="Support" updated="November 30, 2026" intro="Fair, simple refunds if a template doesn’t work out.">
      <h2>14-day refunds</h2>
      <p>If a paid template is faulty, not as described, or you simply haven’t used it, request a refund within 14 days of purchase and we’ll return the full amount to your original payment method.</p>
      <h2>When we can’t refund</h2>
      <ul>
        <li>The template has been published on a live domain.</li>
        <li>More than 14 days have passed since purchase.</li>
        <li>Free templates, which cost nothing to try.</li>
      </ul>
      <h2>How to request one</h2>
      <p>
        Use our <Link to="/contact" className="underline underline-offset-2">contact form</Link> with the topic “Billing & refunds” and the email you purchased with. Refunds are processed within 5 business days.
      </p>
    </LegalPage>
  )
}

export function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" pill="Legal" updated="November 30, 2026" intro="We collect as little as possible and never sell your data.">
      <h2>What we collect</h2>
      <ul>
        <li>Details you send us through forms: your name, email and message.</li>
        <li>Order details needed to deliver templates and issue receipts.</li>
      </ul>
      <h2>What we don’t do</h2>
      <ul>
        <li>No advertising trackers, cookies or third-party analytics on this site.</li>
        <li>No card numbers are ever collected or stored by Rubiks; payments are handled by a PCI-DSS compliant processor.</li>
        <li>We never sell or rent personal data.</li>
      </ul>
      <h2>Security</h2>
      <p>The site is served only over HTTPS with HSTS, a strict Content Security Policy and isolation headers. Form submissions are validated, size-limited and rate-limited on the server, and are never logged.</p>
      <h2>Your rights</h2>
      <p>
        You can ask us to access, correct or delete your data at any time via the <Link to="/contact" className="underline underline-offset-2">contact page</Link>. Newsletter emails include a one-click unsubscribe link.
      </p>
    </LegalPage>
  )
}

export function TermsPage() {
  return (
    <LegalPage title="Terms of Service" pill="Legal" updated="November 30, 2026" intro="The rules for using the Rubiks marketplace.">
      <h2>Using Rubiks</h2>
      <p>By browsing, subscribing or buying from Rubiks you agree to these terms, our <Link to="/license" className="underline underline-offset-2">License</Link> and our <Link to="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.</p>
      <h2>Purchases</h2>
      <p>Prices are shown in USD and include all marketplace fees. Taxes may be added at checkout depending on your location. Templates are delivered digitally to the email you provide.</p>
      <h2>Creators</h2>
      <p>Creators confirm they own or have licensed every asset in a submitted template and grant Rubiks the right to list, preview and sell it.</p>
      <h2>Acceptable use</h2>
      <p>Don’t attempt to disrupt the site, probe it for vulnerabilities without permission, scrape it at scale, or use templates to build unlawful or deceptive websites.</p>
      <h2>Liability</h2>
      <p>Templates are provided “as is”. To the extent permitted by law, Rubiks’ liability is limited to the amount you paid for the template in question.</p>
    </LegalPage>
  )
}
