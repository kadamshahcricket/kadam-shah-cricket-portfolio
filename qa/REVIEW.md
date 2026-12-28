# Kadam Shah V2 release review

[Protected preview](https://kadam-shah-cricket-portfolio-7j703jjbo-kadam-shah.vercel.app) · [Deployment record](https://vercel.com/kadam-shah/kadam-shah-cricket-portfolio/9ydeKAcDk8gPHeSZq84G5sY9t33H)

**Awaiting release approval.** Only preview environments were deployed. The production domain remains unchanged. Vercel authentication is required.

## Route matrix

Each row combines direct authenticated preview responses with local checks of the production build. P/A/B/S are mobile Lighthouse performance, accessibility, best practices and SEO. LCP is in seconds. The HTML reports contain the individual audits.

| Route | Preview HTTP | Metadata, canonical, schema | Indexing (build / preview) | Headers | P/A/B/S | LCP | CLS | Widths and themes | axe violations | Keyboard | Links | Images | Console errors |
|---|---|---|---|---|---|---:|---:|---|---:|---|---|---|---:|
| / | 200 | Pass | Allowed / noindex | 6/6 | 99/100/100/100 | 2.03 | 0 | Pass | 0 | Pass | Checked | Pass | 0 |
| /about | 200 | Pass | Allowed / noindex | 6/6 | 100/100/100/100 | 1.20 | 0 | Pass | 0 | Pass | Checked | Pass | 0 |
| /playing-career | 200 | Pass | Allowed / noindex | 6/6 | 100/100/100/100 | 0.90 | 0 | Pass | 0 | Pass | Checked | Pass | 0 |
| /achievements | 200 | Pass | Allowed / noindex | 6/6 | 100/100/100/100 | 1.81 | 0 | Pass | 0 | Pass | Checked | Pass | 0 |
| /coaching | 200 | Pass | Allowed / noindex | 6/6 | 100/100/100/100 | 0.90 | 0 | Pass | 0 | Pass | Checked | Pass | 0 |
| /cricket-industry | 200 | Pass | Allowed / noindex | 6/6 | 100/100/100/100 | 0.95 | 0 | Pass | 0 | Pass | Checked | Pass | 0 |
| /it-experience | 200 | Pass | Allowed / noindex | 6/6 | 100/100/100/100 | 0.90 | 0 | Pass | 0 | Pass | Checked | Pass | 0 |
| /contact | 200 | Pass | Allowed / noindex | 6/6 | 100/100/100/100 | 0.90 | 0 | Pass | 0 | Pass | Checked | Pass | 0 |

- All eight static HTML pages built and refreshed successfully. Each has one H1, a unique title and description, a production canonical, a dedicated 1200 × 630 JPEG and Person data. Home and About include ProfilePage. The seven inner pages have breadcrumbs. The sitemap and robots file returned 200. An invalid preview path returned 404.
- Local tests covered 320, 390, 768, 1024 and 1440 CSS pixels, light and dark, using Chromium, Google Chrome and Microsoft Edge. No horizontal overflow, image decode failures or console errors were observed. Automated axe scans covered the desktop layout in both themes. Keyboard checks covered focus visibility, skip to main, mobile Escape and back to top across routes. The gallery supports previous, next, arrow keys, Escape and focus return. Reduced motion and theme persistence were tested.
- All internal anchor destinations were checked against the static build. External links were checked for safe new tabs and HTTP responses. YouTube, Instagram, Facebook profile and pages, Sportsgood and KhelXI were reachable or redirected. LinkedIn redirects and blocks automated follow-up with HTTP 999. The owner confirmed the profile. WhatsApp returned a redirect and the exact number and message were asserted. No message, call or email was sent. Mail delivery and third-party account ownership were not tested.
- Lighthouse 13.9.1 ran against the local production output with simulated mobile conditions, not the sign-in page. No real-user INP or other field measurements are available. Automated results do not establish WCAG conformance. Check reading order, zoom and announcements with VoiceOver or NVDA before release. Firefox failed to start within 60 seconds. WebKit exited during launch. Safari is unavailable on Windows. These engines remain unverified.
- Build, lint, 47 unit tests and 25 Playwright regressions passed. Reproduce with npm run build, node scripts/check-build.js, npm run lint, npm test and npm run test:e2e with TEST_BUILD set to 1. The QA server binds to loopback port 4275.

## Security and operations

The final preview returned the configured CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy and X-Frame-Options on all routes over HTTPS. It also returned X-Robots-Tag noindex and a preview robots meta tag. Anonymous access redirected to Vercel authentication. Vercel CLI created an automation bypass for verification. Its removal was verified after the checks. No form or backend was introduced. npm audit reported zero known vulnerabilities at test time. Local Vercel credentials and environment files are excluded from Git and deployment inputs.

## Search Console checklist after separate approval

1. Verify ownership of the production property and confirm the chosen canonical hostname.
2. Inspect each final production response for 200, the correct canonical and no robots or HTTP noindex. Confirm the invalid URL returns 404.
3. Submit [sitemap.xml](https://kadamshah.vercel.app/sitemap.xml). Run live URL Inspection for each route and compare rendered content with the original HTML.
4. Validate profile and breadcrumb data in [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/). Test social card fetches.
5. Monitor indexing, duplicate canonicals and field Core Web Vitals as real traffic accumulates. No indexing requests have been submitted.

Guidance used includes [Google profile pages](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [Schema.org](https://schema.org/ProfilePage), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [OWASP headers](https://owasp.org/www-project-secure-headers/), [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json) and [Web Vitals](https://web.dev/articles/vitals).
