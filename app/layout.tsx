import { ViewTransition } from "react";
import Loader from "./loader";

import { Language, T } from "./language";
import localFont from "next/font/local";
import Link from "next/link";
import Image from "next/image";
import Nav from "./nav";
import FooterChannels from "./footer-channels";
import { JsonLd } from "./seo";
import { Button } from "./ui";
import {
  address,
  streetAddress,
  email,
  links,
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
        <JsonLd data={{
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
        }} />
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
                        <T>Become a Member</T>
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
                        src="/art/logo.svg"
                        width={168}
                        height={168}
                        alt="OIKKO home"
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
                      <T>Quick Links</T>
                    </h3>
                    {links.map(([label, url]) => (
                      <Link prefetch={false} key={url} href={url}>
                        <T>{label}</T>
                      </Link>
                    ))}
                    <Link href="/resources/biniyog" prefetch={false}>
                      <T>Biniyog in Bangladesh</T>
                    </Link>
                  </div>
                  <div>
                    <h3>
                      <T>Contact</T>
                    </h3>
                    <T>{address}</T>
                    <a href={phoneHref}>{phone}</a>
                    <a href={"mailto:" + email}>{email}</a>
                  </div>
                  <FooterChannels />
                  <div className="legal-links">
                    <Link href="/privacy-policy"><T>Privacy Policy</T></Link>
                    <Link href="/terms-and-conditions"><T>Terms and Conditions</T></Link>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </Language>
      </body>
    </html>
  );
}
