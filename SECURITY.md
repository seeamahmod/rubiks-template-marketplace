# Security

## Reporting a vulnerability

Please open a private [security advisory](../../security/advisories/new) on this repository rather than a public issue.

## What this project does to stay secure

| Layer | Measure |
| --- | --- |
| **Transport** | HSTS (2 years, `includeSubDomains`, `preload`) and `upgrade-insecure-requests`. |
| **Content Security Policy** | `default-src 'self'`; no inline or `eval` scripts, no inline styles, no third-party origins; `object-src`, `frame-src`, `worker-src 'none'`; `base-uri` and `form-action 'self'`; `frame-ancestors 'none'`; Trusted Types enforced (`require-trusted-types-for 'script'`, `trusted-types 'none'`). Fonts, images and icons are self-hosted, so the policy needs no exceptions. |
| **Isolation** | `Cross-Origin-Opener-Policy`, `Cross-Origin-Embedder-Policy: require-corp`, `Cross-Origin-Resource-Policy`, `Origin-Agent-Cluster`. |
| **Clickjacking / sniffing** | `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`. |
| **Privacy** | `Referrer-Policy: strict-origin-when-cross-origin`, a restrictive `Permissions-Policy`, no analytics, trackers or cookies. |
| **Rendering** | React escapes all output and the codebase has no `dangerouslySetInnerHTML`. URL parameters (`?platform=`, `?price=`, `?plan=`, `?template=`) are matched against allow-lists; search text is length-capped and rendered as text only. |
| **SVG assets** | Design exports are sanitised at build time (`scripts/optimize-images.mjs`): scripts, event handlers, `foreignObject`, external `href`s and inline `style` attributes are stripped. |
| **Forms** | Client and server validation, length limits, a honeypot field and a minimum fill time. `fetch` uses `credentials: 'omit'`, `redirect: 'error'` and `cache: 'no-store'`. No card data is ever collected; checkout sends a payment link from a PCI-DSS processor. |
| **API (`/api/contact`)** | POST-only, JSON-only, 8 KB body cap, same-origin `Origin` + `Sec-Fetch-Site` checks, per-IP rate limit, per-form allow-listed schema, control-character stripping, generic error messages, `Cache-Control: no-store`, `X-Robots-Tag: noindex`. Optional webhook relay must be `https://`, has a 5 s timeout and refuses redirects. It never logs or echoes personal data. |
| **Supply chain** | Minimal dependencies, `npm audit --omit=dev` is clean, lockfile committed, no production source maps, icons copied into the repo instead of a runtime package. |

Headers are defined once in [`security-headers.js`](security-headers.js). `vercel.json` is generated from it (`npm run sync:headers`) and the build fails if the two drift (`npm run check:headers`).
