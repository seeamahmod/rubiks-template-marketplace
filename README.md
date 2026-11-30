# Rubiks — Template Marketplace

A secure, fully responsive marketplace for Webflow, Framer and Figma website templates, built from a Figma design with **React 19**, **TypeScript**, **Vite** and **Tailwind CSS v4**.

## Pages

| From the Figma design | Added to complete the site |
| --- | --- |
| Home (`/`) | Framer & Figma listings (`/framer`, `/figma`) |
| Webflow listing (`/webflow`) | All templates with search + filters (`/templates`) |
| Template detail (`/templates/:slug`) | Live preview (`/templates/:slug/preview`) |
| | Checkout (`/checkout`), Pricing (`/pricing`) |
| | Contact, Help Center, Submit a Template, Report a Template |
| | License, Refund Policy, Privacy, Terms, 404 |

## Highlights

- Pixel-matched to the design at 1440px, with a 1320px content column at 1366 / 1440 / 1600 / 1920 / 2560 and fluid tablet and phone layouts.
- Icons are [Nucleo](https://nucleoapp.com) core icons (copied into `src/components/icons`), matching the icons swapped into the Figma file.
- Self-hosted Geist variable font, WebP thumbnails, code-split routes and lazy images.
- Accessible: semantic landmarks, skip link, keyboard-friendly menu and accordions, visible focus, reduced-motion support.
- Hardened end to end. See [SECURITY.md](SECURITY.md).

## Scripts

```bash
npm install
npm run dev              # local dev server (forms work via the same /api/contact handler)
npm run build            # header drift check + type check + production build
npm run preview          # serve the build with the production security headers
npm run optimize:images  # regenerate src/assets from assets-src (WebP + SVG sanitising)
npm run sync:headers     # regenerate vercel.json from security-headers.js
npm run audit:prod       # npm audit of runtime dependencies
```

## Forms

All forms post to `api/contact.ts` (a Vercel function). To receive submissions, set `CONTACT_WEBHOOK_URL` to an `https://` relay (Slack, Make, Zapier, Resend…) in your Vercel project. Without it, valid submissions are accepted and discarded.

## License

[MIT](LICENSE) © 2026 Seeam Ahmod
