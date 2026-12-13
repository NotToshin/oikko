import { Cards, Heading, Hero, FAQ } from "../ui";
import { meta } from "../site";
export const metadata = meta(
  "/resources",
  "Resources",
  "Read the investor guide and answers to common questions about OIKKO membership, contributions and risk.",
);
export default function Resources() {
  return (
    <>
      <Hero wide title="Knowledge Builds Confidence." accent="Stay Informed.">
        Explore helpful guides, answers to frequently asked questions and
        important updates to better understand collective investment, ethical
        business practices and the OIKKO membership journey.
      </Hero>
      <section className="wrap">
        <div className="pair">
          <Heading label="Investor Guide">
            Everything You Need
            <br /> to <em>Begin Your Investment Journey.</em>
          </Heading>
          <p>
            Understanding how collective investment works is an important part
            of responsible financial participation. Our investor guide
            introduces OIKKO’s business model, contribution structure,
            investment philosophy and the responsibilities associated with
            membership.
            <br />
            Whether you are new to investing or exploring collective business
            opportunities, this guide is designed to help you make informed
            decisions.
          </p>
        </div>
        <Cards
          items={[
            [
              "Understanding Collective Investment",
              "Learn how individual contributions can be combined to create collective capital.",
            ],
            [
              "Membership & Contributions",
              "Understand the proposed monthly contribution structure and membership responsibilities.",
            ],
            [
              "Shariah-Oriented Investment",
              "Discover the principles of Mudarabah, Musharakah and interest-free business partnerships.",
            ],
            [
              "Investment Opportunities",
              "Explore the potential sectors and business activities within OIKKO’s long-term vision.",
            ],
            [
              "Understanding Profits & Losses",
              "Learn how actual business performance can influence investment outcomes.",
            ],
            [
              "Risk Awareness",
              "Understand the financial, operational and liquidity risks associated with investment.",
            ],
            [
              "Financial Transparency",
              "Explore the role of digital tracking, financial reporting and accountability.",
            ],
            [
              "Withdrawals & Membership Exit",
              "Understand why withdrawal eligibility and exit conditions should be reviewed before joining.",
            ],
          ]}
        />
      </section>
      <FAQ />
      <section className="wrap center">
        <Heading
          label="News & Insights"
          desc="Explore insights into collective savings, ethical investment, entrepreneurship and sustainable business development. Stay informed about ideas and opportunities shaping the future of community-powered economic growth."
        >
          Ideas, Knowledge and
          <br /> Perspectives <em>for Collective Growth.</em>
        </Heading>
        <div className="tiles news">
          {[
            [
              "Financial Education",
              "The Power of Small Savings: Building Collective Capital",
              "Discover how consistent individual contributions can help create meaningful collective financial resources.",
            ],
            [
              "Ethical Investment",
              "Understanding Mudarabah and Musharakah",
              "Explore the foundations of Islamic partnership-based investment and the importance of fair financial arrangements.",
            ],
            [
              "Business & Entrepreneurship",
              "Why a Strong Customer Network Matters for Business",
              "Learn how organized communities can connect customers, entrepreneurs and distribution networks.",
            ],
          ].map(([label, title, body]) => (
            <div key={title}>
              <div className="placeholder" />
              <small>{label}</small>
              <h3>{title}</h3>
              <p>{body}</p>
              <details>
                <summary>Read Article ↗</summary>Full article coming soon.
              </details>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
