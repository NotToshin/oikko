# Release checks for bdoikko.com

Run npm ci with Node 24, npm run lint and npm run build. Start the local production build as described in README.md. Run node inquiry-qa.mjs, node seo-qa.mjs and node qa.mjs. Set QA_NO_SMTP=1 only against a local instance without SMTP credentials to check the failure state.

## Before advertising enrollment

- Operations should confirm the real portal host, DNS on two networks, TLS and the first registration screen. Monitor the portal separately from the public site. Until then keep the membership inquiry destination in app/site.ts. Check the inbox and public phone before promoting the fallback.
- Support should confirm INQUIRY_TO and use an approved synthetic inquiry to verify receipt, reply address, spam placement and response time. A 204 only means SMTP acceptance. Keep a named inbox owner and approve a response window before publishing it.
- When registration is available, update link labels, dashboard copy, privacy text, FAQs, translations and inquiry-qa.mjs together. Test all ten pages, including the header, banner, footer and dashboard. Revert to inquiries if the portal is unavailable.
- Leadership should verify member counts with a date, profiles, project status, governance, review responsibilities and written membership terms. Publish verified social and app URLs only with active links. HR should supply current vacancies, duties, requirements and deadlines. Record real reviewers and dates for each guide.
- Confirm retention criteria, deletion ownership, active tags, consent settings and the hosting limits in HOSTINGER_DEPLOYMENT.md. Keep form data out of analytics.

## Within 90 days

- Check keyboard, screen reader, zoom, contrast, reduced motion and physical devices in English and Bangla. Verify the language preference after navigating and reloading.
- Compare indexed pages and search traffic with the sitemap. If dedicated Bangla search pages are approved, provide translated content at stable URLs and add reciprocal language links and canonicals.
- Record mobile LCP, INP and CLS for Home, How It Works and Contact. Compare first and repeat visits before changing media delivery. Review inquiry acceptance, confirmed delivery and completed registrations separately by language and device, using aggregate data only.
