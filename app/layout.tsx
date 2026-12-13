import localFont from "next/font/local";
import Link from "next/link";
import Image from "next/image";
import Nav from "./nav";
import { Button } from "./ui";
import { address, email, links, membership, phone } from "./site";
import "./globals.css";
import "./motion.css";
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
    {
      path: "../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2",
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
      <body>
        <Motion />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <Nav />
            <main>{children}</main>
            <aside>
              <div className="wrap">
                <div>
                  <h2>
                    Your Contribution Can Be Part of <em>Something Greater.</em>
                  </h2>
                  <p>
                    Become part of a community that believes in organized
                    savings, collective strength, and productive business
                    opportunities.
                  </p>
                  <div className="actions">
                    <Button href={membership}>Become a Member</Button>
                    <Button href="/contact#inquiry" tone="white">
                      Talk to Our Team
                    </Button>
                  </div>
                </div>
                <Image
                  src="/art/banner.webp"
                  width={770}
                  height={477}
                  alt="OIKKO member reporting preview"
                />
              </div>
            </aside>
            <footer>
              <div className="wrap">
                <div>
                  <Link href="/">
                    <Image
                      src="/art/logo.svg"
                      width={168}
                      height={168}
                      alt="OIKKO home"
                    />
                  </Link>
                  <p>
                    Empowering individuals through collective savings, ethical
                    investment and shared business opportunities to build a
                    stronger economic future together.
                  </p>
                </div>
                <div>
                  <h3>Quick Links</h3>
                  {links.map(([label, url]) => (
                    <Link key={url} href={url}>
                      {label}
                    </Link>
                  ))}
                </div>
                <div>
                  <h3>Contact</h3>
                  {address}
                  <a href={"tel:" + phone.replace(/[^+0-9]/g, "")}>{phone}</a>
                  <a href={"mailto:" + email}>{email}</a>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
