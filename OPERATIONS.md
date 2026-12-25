# Site operations

## Releases and rollback

Hostinger watches main. Use a pull request and run the Site checks workflow before merging. Record the current production SHA, Node version, environment variable names and last successful deployment in the private release log. Do not store credentials in Git. Smoke-test /, /bn, /contact?topic=membership#inquiry, a language round-trip and /sitemap.xml after deployment. Use an approved synthetic message to check delivery, reply routing and spam placement.

The last release verified before the bilingual changes is 66e13e6da088808e9190d903e6713dce0415ec7f. Preserve it as a recovery point. To undo a bad merge, create a repair branch from current main, run git revert -m 1 MERGE_SHA for the specific merge, test, then merge that repair through a pull request. For a single squash commit use git revert SHA. Do not rewrite main. Check Hostinger deployment status and repeat the smoke test against the restored version. Restore environment variables separately from their approved secure store if they changed. Purge stale HTML in hPanel if a fresh request and a normal request show different releases.

The weekly Source backup workflow archives main and verifies a restore into a new directory. Download the artifact to independent storage before the 30-day retention period ends. Verify SHA256SUMS and clone with git clone -b main oikko.bundle recovered. Compare HEAD to the recorded SHA and test before reconnecting hosting. Only source and committed artwork are covered. Separately back up host settings, DNS records, mail and the membership service under owner control.

## Monitoring and mail

Public site availability runs at minutes 07, 22, 37 and 52 UTC using GitHub Actions after it reaches main. Scheduled runs may be delayed. Subscribe to failed runs in GitHub. Set OPS_WEBHOOK_URL in GitHub Actions secrets for a failure message, and separately on the Hostinger server for browser, server and SMTP errors. Use an HTTPS endpoint accepting a JSON text field. Only event codes and timestamps leave the runtime. Verify with a controlled failure in staging. Logs record SMTP refusal, configuration errors and runtime incidents even without the webhook. Acceptance does not detect downstream bounces. Configure the mail provider to monitor the sender mailbox and forward delivery failures to its owner.

The inquiry API limits submitted bytes to 20,000. Per Node process it allows 120 attempts per minute, 60 sends per ten minutes, and five per email or phone every ten minutes. Restarting clears these counters. Configure edge limits across replicas. Set TRUSTED_IP_HEADER only when the reverse proxy overwrites the named header with a single trusted IP and direct access is blocked. This adds a 15-attempt limit per IP per ten minutes. Monitor aggregate 429s and tune for shared networks. Keep SMTP configuration as documented in HOSTINGER_DEPLOYMENT.md.

## Google and public information

Set GOOGLE_SITE_VERIFICATION to the HTML token from the Search Console URL-prefix property and rebuild. Check the homepage source and complete Verify in Google. A domain property instead uses the owner-provided DNS record. Submit https://bdoikko.com/sitemap.xml and inspect both language versions. Public Google profile links use the original OIKKO share URL. Confirm the destination, hours and address in the owner account.

The existing GTM-P6WSTK8Z container references G-4228GDQ0VW. The app sends membership_inquiry_accepted directly through the installed Google tag after the API returns HTTP 204 for membership. Do not add another event tag in GTM for the same action. Mark membership_inquiry_accepted as a key event in GA4 Admin and verify one accepted inquiry in DebugView. The site_language parameter contains en or bn. Do not enable form field collection or count errors, spam, clicks or portal registration as accepted inquiries.

Use GitHub's editor on app/publications.json for bilingual news, projects, policies, governance and leadership. Follow the example with ISO date, English and Bangla title/summary pairs and a supporting link. Only add owner-approved entries. Empty sections stay hidden. Keep private evidence outside this public repo. Set VERIFIED_WHATSAPP_NUMBER to verified international digits only. Optional OIKKO_FACEBOOK, OIKKO_INSTAGRAM, OIKKO_YOUTUBE and OIKKO_LINKEDIN take official HTTPS profile URLs. Rebuild after changes. Regenerate public/membership.pdf with node brochure.mjs on a machine with Chrome and Bangla fonts and check both pages.

## Local verification

Use Node 24 and Chrome. Run npm ci, npm run lint, npm run build and npm start -- -H 127.0.0.1 -p 45082. With no SMTP credentials in that server, set QA_NO_SMTP=1 in the test terminal. Run node seo-qa.mjs, node inquiry-qa.mjs, node growth-qa.mjs, node qa.mjs and node spam-qa.mjs. Restart the local server before repeating the rate-limit suite. Run node uptime.mjs with QA_URL set to http://127.0.0.1:45082 for local checks. The default target is production.
