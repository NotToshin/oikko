import { ViewTransition } from "react";
import Loader from "./loader";

import { Language, T } from "./language";
import localFont from "next/font/local";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import Nav from "./nav";
import { StoreBadges, SocialIcons } from "./footer-channels";
import { JsonLd } from "./seo";
import { Button, OfficeAddress } from "./ui";
import {
  streetAddress,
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
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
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
        <Language>
          <Loader />
          <Nav />
          <Motion />
          <div id="smooth-wrapper">
            <div id="smooth-content">
              <ViewTransition name="page">
                <main>{children}</main>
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
                        Become part of a community that believes in organized
                        savings, collective strength, and productive business
                        opportunities.
                      </T>
                    </p>
                    <div className="actions">
                      <Button href={membership}>
                        <T>Start your application</T>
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
                    <StoreBadges />
                  </div>
                  <div>
                    <h3>
                      <T>Platform</T>
                    </h3>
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
                    <a href={membership}>
                      <T>Join OIKKO</T>
                    </a>
                  </div>
                  <div>
                    <h3>
                      <T>Company</T>
                    </h3>
                    <Link href="/about">
                      <T>About OIKKO</T>
                    </Link>
                    <Link href="/career">
                      <T>Job openings</T>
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
                    </address>
                    <a href={phoneHref}>{phone}</a>
                    <a href={"mailto:" + email}>{email}</a>
                    <Link href="/contact">
                      <T>Send an inquiry</T>
                    </Link>
                    <SocialIcons />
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
