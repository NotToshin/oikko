import { ViewTransition } from "react";
import Observer from "./observer";
import Loader from "./loader";

import { Language, LanguageLink, T } from "./language";
import localFont from "next/font/local";
import Link from "./link";
import Image from "next/image";
import Script from "next/script";
import Nav from "./nav";
import { JsonLd } from "./seo";
import { Button, OfficeAddress } from "./ui";
import {
  streetAddress,
  businessProfile,
  email,
  membership,
  phone,
  phoneHref,
  internationalPhone,
  domain,
} from "./site";
import "./globals.css";
import "./motion.css";
import "./effects.css";
import Motion from "./motion";
const containerId = "GTM-P6WSTK8Z";
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--inter",
});
const play = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2",
      style: "italic",
      weight: "400 900",
    },
  ],
  variable: "--play",
});
export default function Layout({ children, bn = false }: { children: React.ReactNode; bn?: boolean }) {
  const whatsapp=process.env.VERIFIED_WHATSAPP_NUMBER;
  const social = [
    ["Facebook",process.env.OIKKO_FACEBOOK,"facebook.com"],
    ["LinkedIn",process.env.OIKKO_LINKEDIN,"linkedin.com"],
    ["YouTube",process.env.OIKKO_YOUTUBE,"youtube.com"],
    ["Instagram",process.env.OIKKO_INSTAGRAM,"instagram.com"],
  ].filter(([,url,domain])=> url && domain && (url.startsWith("https://"+domain+"/")||url.startsWith("https://www."+domain+"/")));
  return (
    <html
      lang={bn ? "bn" : "en"}
      data-scroll-behavior="smooth"
      className={inter.variable + " " + play.variable}
    >
      {/* Extensions can inject body attributes. Descendants still hydrate normally. */}
      <body suppressHydrationWarning>
        <noscript>
          <iframe
            title="Google Tag Manager"
            src={`https://www.googletagmanager.com/ns.html?id=${containerId}`}
            height="0"
            width="0"
            hidden
          />
        </noscript>
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
          `}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${containerId}`}
          strategy="afterInteractive"
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": domain + "/#organization",
                name: "OIKKO",
                alternateName: "ঐক্য",
                url: domain + "/",
                logo: domain + "/art/logo.webp",
                email,
                telephone: internationalPhone,
                sameAs: [businessProfile,...social.map(([,url])=>url)],
                address: {
                  "@type": "PostalAddress",
                  streetAddress,
                  addressLocality: "Dhaka",
                  postalCode: "1216",
                  addressCountry: "BD",
                },
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "Member support",
                  telephone: internationalPhone,
                  email,
                  availableLanguage: ["Bengali", "English"],
                },
              },
              {
                "@type": "WebSite",
                "@id": domain + "/#website",
                name: "OIKKO",
                alternateName: "ঐক্য",
                url: domain + "/",
                inLanguage: ["en", "bn-BD"],
                publisher: { "@id": domain + "/#organization" },
              },
            ],
          }}
        />
        <Language bn={bn}>
          <a className="skip-link" href="#main">{bn ? "মূল বিষয়বস্তুতে যান" : "Skip to content"}</a>
          <Observer />
          <Loader />
          <Nav />
          <Motion />
          <div id="smooth-wrapper">
            <div id="smooth-content">
              <ViewTransition name="page">
                <main id="main" tabIndex={-1}>{children}</main>
              </ViewTransition>
              <aside>
                <div className="wrap">
                  <div>
                    <h2>
                      <T>Your Contribution Can Be Part of</T>{" "}
                      <em>
                        <T>Something Greater.</T>
                      </em>
                    </h2>
                    <p>
                      <T>
                        Proposed monthly contribution: ৳1,000. Capital is at risk and withdrawals are subject to review.
                      </T>
                    </p>
                    <Link className="underline" href="/terms-and-conditions"><T>Terms and Conditions</T></Link>
                    <div className="actions">
                      <Button href={membership}>
                        <T>Ask about membership</T>
                      </Button>
                      <Button href="/contact#inquiry" tone="white">
                        <T>Talk to Our Team</T>
                      </Button>
                    </div>
                  </div>
                  <Image
                    src="/art/banner.webp"
                    width={770}
                    height={477}
                    sizes="(max-width: 740px) 89vw, 50vw"
                    alt="OIKKO member reporting preview"
                  />
                </div>
              </aside>
              <footer>
                <div className="wrap">
                  <div>
                    <Link prefetch={false} href="/">
                      <Image
                        src="/art/logo-header.svg"
                        width={174}
                        height={60}
                        alt="Back to OIKKO home"
                      />
                    </Link>
                    <p>
                      <T>
                        Empowering individuals through collective savings,
                        ethical investment and shared business opportunities to
                        build a stronger economic future together.
                      </T>
                    </p>
                  </div>
                  <div>
                    <h3>
                      <T>Platform</T>
                    </h3>
                    <LanguageLink />
                    <Link href="/how-it-works">
                      <T>Membership steps</T>
                    </Link>
                    <Link href="/investments">
                      <T>Investment model</T>
                    </Link>
                    <Link href="/resources">
                      <T>Investor guides</T>
                    </Link>
                    <Link href="/resources/biniyog">
                      <T>Biniyog in Bangladesh</T>
                    </Link>
                    <Link href={membership}>
                      <T>Ask about membership</T>
                    </Link>
                  </div>
                  <div>
                    <h3>
                      <T>Company</T>
                    </h3>
                    <Link href="/about">
                      <T>About OIKKO</T>
                    </Link>
                    <Link href="/career">
                      <T>Career inquiries</T>
                    </Link>
                    <h3>
                      <T>Legal</T>
                    </h3>
                    <Link href="/privacy-policy">
                      <T>Privacy Policy</T>
                    </Link>
                    <Link href="/terms-and-conditions">
                      <T>Terms and Conditions</T>
                    </Link>
                  </div>
                  <div>
                    <h3>
                      <T>Contact</T>
                    </h3>
                    <address>
                      <OfficeAddress />
                      <a href={businessProfile} className="underline">{bn ? "গুগলে ঐক্য দেখুন" : "View OIKKO on Google"}</a>
                    </address>
                    <a href={phoneHref}>{phone}</a>
                    <a href={"mailto:" + email}>{email}</a>
                    {whatsapp && /^[1-9][0-9]{6,14}$/.test(whatsapp) &&
                      <a href={"https://wa.me/"+whatsapp}>WhatsApp</a>}
                    {social.map(([name,url])=><a key={name} href={url}>{name}</a>)}
                    <Link href="/contact">
                      <T>Send an inquiry</T>
                    </Link>
                  </div>
                  <small>
                    © 2026 OIKKO. <T>All rights reserved.</T>
                  </small>
                </div>
              </footer>
            </div>
          </div>
        </Language>
      </body>
    </html>
  );
}
