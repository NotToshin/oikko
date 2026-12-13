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
        OIKKO is a member-based initiative focused on organizing individual
        savings into collective capital to support productive business
        enterprises and long-term economic growth.
      </Hero>
      <section className="wrap introduction">
        <span className="tag">
          <span className="intro-label">Introduction</span>
        </span>
        <h2>
          OIKKO is a member-based investment platform that brings people,
          collective savings, and business opportunities together.{" "}
          <span className="intro-muted">
            Through organized participation, transparent financial practices,
            and responsible business principles, we aim to turn individual
            contributions into greater possibilities for everyone.
          </span>
        </h2>
        <div className="tiles intro">
          <article>
            <div>
              <h2>50+</h2>
              <p>
                Already onboard, growing together through collective
                opportunities.
              </p>
            </div>
          </article>
          <article>
            <p>Our Commitment</p>
            <h3>Built on Trust</h3>
            <Image src="/art/trust.webp" width={185} height={57} alt="" />
            <strong>
              “Collective growth begins with transparency, responsible business,
              and trust among members.”
            </strong>
          </article>
          <article>
            <Image src="/art/logo.svg" width={144} height={144} alt="OIKKO" />
            <h3>Trust &amp; Fairness</h3>
            <p>
              Our business philosophy emphasizes responsible, interest-free
              arrangements.
            </p>
            <Button tone="green" href="/contact">
              Contact Us
            </Button>
          </article>
        </div>
      </section>
      <section className="wrap center" id="how-it-works">
        <Heading
          label="How It Works"
          desc="Discover how OIKKO’s five-stage model connects individual savings with planned business activities."
        >
          From Small Savings to
          <br />
          <em>Collective Opportunities.</em>
        </Heading>
        <Model />
      </section>
      <section className="wrap pair">
        <Heading
          label="Transparency & Accountability"
          desc="Stay informed about your financial participation through organized digital tracking and transparent reporting. OIKKO aims to provide members with clear access to monthly contributions, total investments, business project status and actual profit-and-loss reports, supporting accountability through responsible financial management and audit reporting."
        >
          Your Investment. Your Information.
          <br />
          <em>Complete Clarity.</em>
        </Heading>
        <Image
          src="/art/chart.webp"
          width={710}
          height={435}
          alt="Monthly investment and project reporting preview"
        />
      </section>
      <section className="wrap pair">
        <Image
          src="/art/devices.webp"
          width={630}
          height={580}
          alt="Desktop and mobile member previews"
        />
        <div>
          <Heading label="Beyond Investment">
            More Than Investors.
            <br />
            <em>Partners in Growth.</em>
          </Heading>
          <ul>
            {[
              "A target network of 5,000 potential customers.",
              "Access to shared business and investment opportunities.",
              "Greater collective purchasing and distribution power.",
              "Opportunities to become an entrepreneur or business partner.",
              "A long-term ecosystem built on ethical business principles.",
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
      <FAQ />
    </>
  );
}
