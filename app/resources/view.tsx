import Publications from "../publications";
import Link from "../link";
import { PageSchema } from "../seo";
import { T } from "../language";
import { Cards, Heading, Hero, FAQ } from "../ui";
export default function Resources() {
  return (
    <>
      <PageSchema path="/resources" />
      <Hero wide title="Knowledge Builds Confidence." accent="Stay Informed.">
        <T>
          Explore helpful guides, answers to frequently asked questions and
          important updates to better understand collective investment, ethical
          business practices and the OIKKO membership journey.
        </T>
      </Hero>
      <section className="wrap">
        <div className="pair">
          <Heading label="Investor Guide">
            <T>Everything You Need</T>
            <br /> <T>to</T>{" "}
            <em>
              <T>Begin Your Investment Journey.</T>
            </em>
          </Heading>
          <p>
            <T>
              Understanding how collective investment works is an important part
              of responsible financial participation. Our investor guide
              introduces OIKKO’s business model, contribution structure,
              investment philosophy and the responsibilities associated with
              membership.
            </T>
            <br />
            <T>
              Whether you are new to investing or exploring collective business
              opportunities, this guide is designed to help you make informed
              decisions.
            </T>
          </p>
        </div>
        <p>
          <Link className="underline" href="/resources/biniyog">
            <T>Read the investment guide</T>
          </Link>
        </p>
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
      <section className="reading">
        <h2><T>Practical guides</T></h2>
        <p><Link className="underline" href="/resources/contributions"><T>How to check a monthly savings statement</T></Link></p>
        <p><Link className="underline" href="/resources/withdrawals"><T>Before requesting a withdrawal</T></Link></p>
      </section>
      <FAQ />
      <section className="wrap center">
        <Heading
          label="News & Insights"
          desc="Explore insights into collective savings, ethical investment, entrepreneurship and sustainable business development. Stay informed about ideas and opportunities shaping the future of community-powered economic growth."
        >
          <T>Ideas, Knowledge and</T>
          <br /> <T>Perspectives</T>{" "}
          <em>
            <T>for Collective Growth.</T>
          </em>
        </Heading>
        <div className="tiles news">
          {[
            [
              "Financial Education",
              "The Power of Small Savings: Building Collective Capital",
              "Discover how consistent individual contributions can help create meaningful collective financial resources.",
              "At the proposed monthly minimum of ৳1,000, twelve payments add up to ৳12,000. This is the amount contributed before any profit or loss. Ask for the withdrawal terms before committing funds.",
            ],
            [
              "Ethical Investment",
              "Understanding Mudarabah and Musharakah",
              "Explore the foundations of Islamic partnership-based investment and the importance of fair financial arrangements.",
              "In Mudarabah, one party provides capital and another manages the venture. In Musharakah, partners contribute capital. Ask who bears losses, how profit is calculated and which terms apply to your agreement.",
            ],
            [
              "Business & Entrepreneurship",
              "Why a Strong Customer Network Matters for Business",
              "Learn how organized communities can connect customers, entrepreneurs and distribution networks.",
              "A potential customer is not a confirmed sale. When reviewing a project, ask about repeat orders, delivery costs and how much revenue comes from its largest buyer.",
            ],
          ].map(([label, title, body, explanation]) => (
            <div key={title}>
              <small>
                <T>{label}</T>
              </small>
              <h3>
                <T>{title}</T>
              </h3>
              <p>
                <T>{body}</T>
              </p>
              <details>
                <summary>
                  <T>Read more</T>
                </summary>
                <T>{explanation}</T>
                <Link className="block underline" href="/resources/biniyog"><T>Read the investment guide</T></Link>
              </details>
            </div>
          ))}
        </div>
      </section>
      <Publications section="news" />
    </>
  );
}
