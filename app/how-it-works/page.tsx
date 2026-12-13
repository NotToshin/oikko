import Image from "next/image";
import { Button, Cards, Heading, Hero } from "../ui";
import { membership, meta } from "../site";
import Journey from "./journey";
import styles from "./page.module.css";

export const metadata = meta(
  "/how-it-works",
  "How It Works",
  "Explore OIKKO’s proposed membership process, monthly contributions, investment allocation, profit and loss sharing and withdrawal requests.",
);

export default function HowItWorks() {
  return (
    <>
      <Hero title="Your Journey Towards" accent="Collective Growth.">
        Understand how OIKKO’s proposed membership model brings regular
        contributions, collective capital and productive business opportunities
        together through an organized investment process.
      </Hero>
      <section className="wrap center">
        <Heading
          label="Getting Started"
          desc="Becoming part of OIKKO begins with understanding our collective investment model, membership responsibilities and ethical business philosophy."
        >
          A Small Step Towards
          <br />
          <em>Greater Opportunities.</em>
        </Heading>
        <Journey />
      </section>
      <section className="wrap">
        <div className={styles.registration}>
          <div>
            <Heading label="Account Registration">
              Begin Your <em>Membership Journey.</em>
            </Heading>
            <div className="actions">
              <Button href={membership}>Open an Account</Button>
            </div>
          </div>
          <div>
            Start by submitting your membership interest and providing the
            necessary personal and contact information.
            <br />
            Before completing registration, prospective members should review
            OIKKO’s membership requirements, contribution structure, investment
            principles and applicable terms.
            <br />
            The OIKKO team will provide guidance regarding the required
            documentation and account activation process.
          </div>
        </div>
        <Cards
          items={[
            [
              "Submit Your Information",
              "Provide your basic personal and contact details.",
            ],
            [
              "Review Requirements",
              "Understand membership conditions and financial responsibilities.",
            ],
            [
              "Complete Verification",
              "Submit any required documentation for verification.",
            ],
            [
              "Account Activation",
              "Complete the approved process to begin membership participation.",
            ],
          ]}
        />
      </section>
      <section className={"wrap " + styles.monthly}>
        <div className={styles.phone} data-illustration="">
          <Image
            src="/art/contribute.webp"
            width={350}
            height={722}
            alt="Example of the monthly contribution screen"
          />
        </div>
        <div>
          <Heading label="Monthly Contribution">
            Build Collective Capital, <em>One Contribution at a Time.</em>
          </Heading>
          <p>
            OIKKO’s proposed model encourages members to develop a consistent
            savings habit through a minimum monthly contribution of ৳5,000.
            <br />
            These contributions are intended to form part of the collective
            capital used for approved business investments and economic
            development activities.
            <br />
            Members should make contributions only through officially authorized
            payment channels after reviewing the applicable financial terms.
          </p>
          <div className={styles.figures}>
            <div>
              <strong>5,000</strong>Proposed minimum contribution
            </div>
            <div>
              <strong>৳60,000</strong>Individual annual contribution
            </div>
          </div>
        </div>
      </section>
      <section className={"wrap " + styles.allocation}>
        <div>
          <Heading label="Investment Allocation">
            Putting Collective Capital <em>to Productive Use.</em>
          </Heading>
          <p>
            Collective contributions are intended to be invested in selected
            lawful and productive business activities.
            <br />
            OIKKO’s approach focuses on business opportunities that can create
            economic value, support entrepreneurship and contribute to
            sustainable long-term development.
            <br />
            Investment decisions are intended to follow responsible planning,
            ethical business principles and risk-conscious capital management.
          </p>
        </div>
        <div className={styles.phone} data-illustration="">
          <Image
            src="/art/deposits.webp"
            width={350}
            height={722}
            alt="Example deposit summary with invested and available capital"
          />
        </div>
      </section>
      <section className={"wrap " + styles.sharing}>
        <div className={styles.split}>
          <Heading label="Profit & Loss Distribution">
            Fair Partnerships.
            <br />
            <em>Transparent Financial Outcomes.</em>
          </Heading>
          <div>
            OIKKO’s investment approach follows Shariah-based Mudarabah and
            Musharakah principles. Returns depend on actual business results
            rather than fixed interest. Profits and losses are shared per
            partnership terms and Shariah rules. Members can access financial
            reports through transparent digital accounting.
          </div>
        </div>
        <Cards
          items={[
            ["Fair Profit Sharing", "Based on agreed partnership terms."],
            [
              "Actual Business Performance",
              "Financial outcomes reflect real business activities.",
            ],
            ["No Fixed Interest", "An interest-free partnership philosophy."],
            ["Transparent Reporting", "Financial records and accountability."],
          ]}
        />
      </section>
      <section className={"wrap " + styles.withdrawal}>
        <div className={styles.split}>
          <Heading label="Withdrawal Process">
            Understand How <em>to Access Your Funds.</em>
          </Heading>
          <div>
            Withdrawal availability depends on membership terms, investment
            commitments, and business liquidity. Please review withdrawal and
            cancellation policies before committing capital. For details on
            eligibility and procedures,{" "}
            <a className="underline" href="/contact#inquiry">
              contact the OIKKO support team
            </a>
            .
          </div>
        </div>
        <ol data-timeline="">
          {[
            "Submit Request",
            "Review Eligibility",
            "Process Request",
            "Receive Funds",
          ].map((step, i) => (
            <li key={step}>
              {step}
              <span aria-hidden="true">{i + 1}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
