# Deploying bdoikko.com

## Identify the environment

The Hostinger account and plan were unavailable during implementation. Check the active subscription in hPanel and confirm it offers a Node.js Web App for this domain or a VPS. [Hostinger’s Web App instructions](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) describe current plan support and available import methods. Verify the target before changing the live domain.

## Managed web or cloud hosting

1. Create a Web App on a temporary domain for staging. Import a private repository or upload a source ZIP with package.json and package-lock.json at the project root. Include app, public, tsconfig.json, next.config.ts and eslint.config.mjs. Exclude .env files, node_modules, .next, docs and QA screenshots.
2. Select Next.js and Node 24 if available. Install with `npm ci` including development dependencies during build. Run `npm run build` and start with `npm start`. Next reads the host-provided PORT. Leave port assignment to the platform. Retain the Next runtime and writable image cache.
3. Add server environment variables in the application settings and redeploy. Verify the build log includes /api/inquiry as a dynamic route. Test staging before connecting the domain.

## VPS alternative

Use an unprivileged service account with Node 24 and a writable project directory. Install and build as above. Run `npm start -- -H 127.0.0.1 -p 3000` as a persistent service with its working directory set to the release, NODE_ENV=production and private environment file outside the web root. Enable restart on failure and at boot. Reverse proxy bdoikko.com through Caddy or nginx to 127.0.0.1:3000, forwarding Host, client IP and protocol. Enable a renewing TLS certificate and HTTP to HTTPS redirect. Only expose the public proxy ports for web traffic.

If the current environment can only serve files or PHP, use a Node-capable deployment or VPS. Static export would remove the inquiry handler and require a separate image strategy.

## Email

Set SMTP_HOST to the provider server, SMTP_PORT to 465 for implicit TLS or 587 for STARTTLS, SMTP_USER and SMTP_PASSWORD to mailbox credentials, SMTP_FROM to an authorized sender and INQUIRY_TO to the confirmed destination. No NEXT_PUBLIC_ variables. Configure sender authentication with the provider. Verify outbound SMTP access. Apply a request rate limit and body size limit to POST /api/inquiry at the hosting edge before public launch.

A 400 indicates invalid fields, 503 missing configuration, 502 a mail transport failure and 204 SMTP acceptance. Test with a controlled inbox after configuration and check reply-to, spam placement and receipt. Never put real credentials in source control or ZIP uploads.

## Cutover and rollback

- Save the current deployment and DNS records first. Confirm the public details, open roles, investment wording, leadership and article content. Stage any revisions before launch.
- Connect bdoikko.com using the exact DNS targets from hPanel or the VPS. Preserve mail records and other subdomains. Configure www to redirect to the apex if used. Confirm TLS issuance, HTTPS redirects and certificate renewal.
- Configure members.bdoikko.com separately with the membership application's actual host target and TLS. It did not resolve during testing. Do not point it at this corporate app.
- Verify the seven routes, /robots.txt, /sitemap.xml, image optimization, inquiry delivery and membership link over HTTPS. If checks fail, roll back to the saved release and restore any changed DNS records as needed.
