# OIKKO (ঐক্য)

Seven public pages for bdoikko.com. See [design and asset map](DESIGN.md), [deployment](HOSTINGER_DEPLOYMENT.md) and [test report](TESTING.md).

## Local use

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000. The repository already includes the optimized art in public/art. The large original docs exports are reference material only.

- app/layout.tsx, nav.tsx and ui.tsx provide shared navigation, banner, footer, model, FAQ and page headings.
- app/site.ts holds contact details from the design, the membership destination, routes and SEO settings. Confirm public details before launch.
- app/globals.css contains Tailwind and responsive styles. Inter and Playfair Display are licensed local Fontsource variable files bundled by next/font/local for reproducible offline builds. Keep their OFL license files with redistributed fonts.
- app/contact/form.tsx posts JSON to app/api/inquiry/route.ts. Copy .env.example to .env.local and configure all six values for delivery. Restart after edits. No database or submission storage. The recipient is controlled on the server. SMTP acceptance does not confirm inbox delivery.
- Career links prefill an inquiry. Membership opens the separate application. Leadership and articles use placeholders pending approved content. Social links are omitted until URLs are supplied.

## Verification

Run `npm run lint`, `npm run build`, then `npm start -- -H 127.0.0.1 -p 45082`. In another terminal run `node qa.mjs` with Chrome installed. QA_URL overrides the default base. Screenshots are stored under .next. The script exercises invalid requests. Set QA_NO_SMTP=1 only on an unconfigured local server to exercise the 503 response with synthetic data.

Next.js 16 App Router, React, TypeScript, Tailwind CSS, Lucide React and Nodemailer. The site needs Node for email and image processing.
