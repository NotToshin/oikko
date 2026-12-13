import { T } from "./language";
import { Introduction } from "./motion";
import { Hero, Heading, FAQ, Button, Model } from "./ui";
import Image from "next/image";
import { meta } from "./site";
export const metadata = meta(
  "/",
  "Collective Savings in Bangladesh",
  "Discover how OIKKO brings individual savings together to support productive businesses in Bangladesh.",
);
export default function Home() {
  return (
    <>
      <Hero
        home
        title="Building Greater Opportunities"
        accent="Collective Savings"
      >
        <T>
          OIKKO is a member-based initiative focused on organizing individual
          savings into collective capital to support productive business
          enterprises and long-term economic growth.
        </T>
      </Hero>
      <section className="wrap introduction">
        <span className="tag">
          <span className="intro-label">
            <T>Introduction</T>
          </span>
        </span>
        <Introduction>
          <T>
            OIKKO is a member-based investment platform that brings people,
            collective savings, and business opportunities together.
          </T>{" "}
          <span className="intro-muted">
            <T>
              Through organized participation, transparent financial practices,
              and responsible business principles, we aim to turn individual
              contributions into greater possibilities for everyone.
            </T>
          </span>
        </Introduction>
        <div className="tiles intro">
          <article>
            <div>
              <h2>
                <T>50+</T>
              </h2>
              <p>
                <T>
                  Already onboard, growing together through collective
                  opportunities.
                </T>
              </p>
            </div>
          </article>
          <article>
            <p>
              <T>Our Commitment</T>
            </p>
            <h3>
              <T>Built on Trust</T>
            </h3>
            <Image src="/art/trust.webp" width={185} height={57} alt="" />
            <strong>
              <T>
                “Collective growth begins with transparency, responsible
                business, and trust among members.”
              </T>
            </strong>
          </article>
          <article>
            <Image src="/art/logo.svg" width={144} height={144} alt="OIKKO" />
            <h3>
              <T>Trust &amp; Fairness</T>
            </h3>
            <p>
              <T>
                Our business philosophy emphasizes responsible, interest-free
                arrangements.
              </T>
            </p>
            <Button tone="green" href="/contact">
              <T>Contact Us</T>
            </Button>
          </article>
        </div>
      </section>
      <section className="wrap center" id="how-it-works">
        <Heading
          label="How It Works"
          desc="See how individual savings are pooled and allocated to planned business activities."
        >
          <T>From Small Savings to</T>
          <br />
          <em>
            <T>Collective Opportunities.</T>
          </em>
        </Heading>
        <Model />
      </section>
      <section className="wrap pair">
        <Heading
          label="Transparency & Accountability"
          desc="Stay informed about your financial participation through organized digital tracking and transparent reporting. OIKKO aims to provide members with clear access to monthly contributions, total investments, business project status and actual profit-and-loss reports, supporting accountability through responsible financial management and audit reporting."
        >
          <T>Your Investment. Your Information.</T>
          <br />
          <em>
            <T>Complete Clarity.</T>
          </em>
        </Heading>
        <div className="report-chart">
          <Image
            src="/art/chart.webp"
            width={710}
            height={435}
            alt="Monthly investment and project reporting preview"
          />
          {/* Masks follow the original chart grid, below the overlapping report. */}
          {[53, 48.5, 45, 39, 62, 63].map((top, i) => (
            <i
              key={i}
              aria-hidden="true"
              style={{ left: 11.6 + i * 10.74 + "%", top: top + "%" }}
            />
          ))}
        </div>
      </section>
      <section className="wrap pair">
        <div className="devices" data-illustration>
          <Image
            src="/art/member-overview.webp"
            width={1440}
            height={1222}
            alt="OIKKO member dashboard on desktop and mobile"
            unoptimized
          />
        </div>
        <div>
          <Heading label="Beyond Investment">
            <T>More Than Investors.</T>
            <br />
            <em>
              <T>Partners in Growth.</T>
            </em>
          </Heading>
          <ul>
            {[
              "A target network of 5,000 potential customers.",
              "Access to shared business and investment opportunities.",
              "Greater collective purchasing and distribution power.",
              "Opportunities to become an entrepreneur or business partner.",
              "A long-term ecosystem built on ethical business principles.",
            ].map((t) => (
              <li key={t}>
                <T>{t}</T>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FAQ />
    </>
  );
}
