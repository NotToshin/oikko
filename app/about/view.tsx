import Publications from "../publications";
import { PageSchema } from "../seo";
import { T } from "../language";
import Image from "next/image";
import { Button, Cards, Heading, Hero } from "../ui";
export default function About() {
  return (
    <>
      <PageSchema path="/about" />
      <Hero title="United by Purpose." accent="Growing Together.">
        <T>
          OIKKO brings individuals, collective capital and business
          opportunities together to build a more inclusive, ethical and
          sustainable economic future.
        </T>
      </Hero>
      <div className="muted">
        <section className="wrap">
          <div className="pair">
            <div>
              <Heading label="Who We Are">
                <T>Transforming Individual Savings</T>{" "}
                <em>
                  <T>into Collective Strength.</T>
                </em>
              </Heading>
              <Button href="/contact">
                <T>Contact us</T>
              </Button>
            </div>
            <div>
              <T>
                OIKKO is a member-based investment and business development
                initiative designed to transform small individual savings into
                meaningful collective capital.
              </T>
              <br />
              <T>
                We believe that financial opportunities should not be limited to
                individuals with substantial resources. Through organized
                participation, responsible investment and a shared business
                network, OIKKO aims to create opportunities that may be
                difficult to achieve individually.
              </T>
              <br />
              <T>
                Our approach brings together investors, customers, entrepreneurs
                and business partners within a unified economic ecosystem,
                guided by Shariah principles, transparency and accountability.
              </T>
              <br />
              <T>
                By combining financial resources with people, knowledge and
                business experience, we aim to build a sustainable platform for
                long-term collective growth.
              </T>
            </div>
          </div>
          <p><T>These projections assume all 5,000 target members contribute ৳1,000 each month.</T></p>
          <div className="stats">
            {[
              ["5,000", "Target Members"],
              ["৳1,000", "Monthly Contribution"],
              ["৳50 Lakh", "Potential Monthly Capital"],
              ["৳6 Cr.", "Potential Annual Capital"],
            ].map(([n, t]) => (
              <div key={t}>
                <strong>
                  <T>{n}</T>
                </strong>
                <T>{t}</T>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="wrap mission">
        <div>
          <Heading label="What Drives Us">
            <T>A Shared Vision for a</T>{" "}
            <em>
              <T>Stronger Tomorrow.</T>
            </em>
          </Heading>
          <Button href="#values">
            <T>Learn more</T>
          </Button>
        </div>
        <Image
          src="/art/mission.webp"
          width={367}
          height={392}
          alt="OIKKO mobile dashboard showing sample balances, invested capital and withdrawals"
        />
        <div>
          <details open name="mission">
            <summary>
              <T>Our Mission</T>
            </summary>
            <p>
              <T>
                To empower individuals through structured savings, collective
                investment and ethical business opportunities, creating a
                platform where small contributions can lead to meaningful
                economic participation.
              </T>
            </p>
          </details>
          <details name="mission">
            <summary>
              <T>Our Vision</T>
            </summary>
            <p>
              <T>
                To bring individuals, collective capital and business
                opportunities together to build a more inclusive, ethical and
                sustainable economic future.
              </T>
            </p>
          </details>
        </div>
      </section>
      <section className="wrap center" id="values">
        <Heading
          label="Our Core Values"
          desc="Our values shape every decision we make, guiding us towards ethical investment, transparent partnerships and sustainable growth through collective strength."
        >
          <T>Driven by</T>{" "}
          <em>
            <T>Shared Principles.</T>
          </em>
        </Heading>
        <Cards
          items={[
            [
              "Integrity",
              "Upholding honesty, trustworthiness and responsibility in every financial and business activity.",
            ],
            [
              "Transparency",
              "Promoting clear financial records, accessible information and accountable decision-making.",
            ],
            [
              "Ethical Investment",
              "Following Shariah-oriented principles and responsible, interest-free business practices.",
            ],
            [
              "Collective Strength",
              "Bringing individuals together to create opportunities through shared resources and participation.",
            ],
            [
              "Fairness",
              "Promoting equitable partnerships and fair distribution based on actual business performance.",
            ],
            [
              "Sustainable Growth",
              "Focusing on long-term value creation through productive businesses and responsible reinvestment.",
            ],
          ]}
        />
      </section>
      <Publications section="leadership" />
      <Publications section="governance" />
    </>
  );
}
