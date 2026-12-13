# Release checks on 14 December 2026

The local Node 24 production build passed TypeScript, ESLint and the seven-page metadata checks. Run the commands in README.md to reproduce. The responsive Chromium run covered 70 combinations of routes and widths, invalid form submissions, and the unconfigured SMTP response. No real email was sent. Confirm inbox delivery and the membership host from the live installation.

The [audit](docs/audit/OIKKO-SEO.pdf) contains the Lighthouse results and limitations. The scores are local lab observations. Run PageSpeed Insights after deployment.

## Historical testing on 13 December 2026


Local Windows run with Node 24.14, Next.js 16.5.1 and headless Chrome.

| Check | Result |
| --- | --- |
| npm run lint, npm run build including TypeScript | Passed |
| /, /about, /investments, /resources, /career, /contact | HTTP 200 for all six |
| 1440, 1280, 1024, 768, 375, 320 pixels | 36 route and width combinations passed document width, image decoding and font checks |
| Inter and Playfair Display | Loaded in production and on development Home |
| Desktop and mobile menu, home logo, How It Works anchors, mission toggle, values anchor, FAQ, next sector, contact and first Apply prefill | Passed |
| Internal route inventory, sitemap and robots | Passed |
| Required fields, malformed submission, valid request without SMTP | Browser blocked empty form, API returned 400 and 503 respectively. Visible delivery error confirmed |
| Page exceptions and unexpected console errors | None observed. Expected inquiry HTTP errors excluded |
| Membership destination | DNS lookup failed for members.bdoikko.com. Apex resolved |

## Visual review

Compared Chrome captures of all six pages against the supplied desktop SVG exports and reviewed 375px layouts. Fixed horizontal carousel overflow, narrow sector copy, shared phone contrast and hero spacing. Desktop Home hero matches the 1014px export height. Overall page heights still vary by up to 85px at 1440px due to text wrapping and section spacing. Mobile behavior is inferred. The Figma selection exposed a single text layer before quota prevented live frame review. No pixel-perfect certification.

## Before release

Confirm hosting plan, membership DNS and TLS, SMTP delivery and approved inbox. No production messages sent. Verify public phone, email, copy, investment figures and vacancies from the designs with OIKKO. Additional FAQ answers and vision wording are draft copy based on the exports. The leadership, article art and full articles remain placeholders. No social destinations supplied. Other browsers, physical devices, screen reader testing and live Hostinger deployment were outside this local run.

Reproduce with the commands in README.md. Browser checks live in qa.mjs.
## How It Works follow-up

Added /how-it-works from docs/How It works.svg. Production build, targeted lint and all 42 route/width combinations passed. Chrome verified the homepage and footer links, active navigation, sitemap entry and all six step buttons. Reviewed the desktop and mobile renders and corrected the withdrawal label and timeline alignment. Only the third step was expanded in the export. Other step descriptions summarize the supplied page copy. The account CTA uses the existing external membership URL. External availability was not retested.
