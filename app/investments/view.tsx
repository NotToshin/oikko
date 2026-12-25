import Publications from "../publications";
import Link from "../link";
import { PageSchema } from "../seo";
import { T } from "../language";
import { Cards, Heading, Hero, Model } from "../ui";
import Carousel from "./carousel";
export default function Investments() {
  return (
    <>
      <PageSchema path="/investments" />
      <Hero
        wide
        prefix="Create "
        title="Invest Together."
        accent="Greater Possibilities."
      >
        <T>
          Discover a collective approach to investment that combines individual
          contributions, ethical business principles and productive economic
          opportunities to build long-term value.
        </T>
      </Hero>
      <section className="wrap center">
        <Heading
          label="Our Investment Model"
          desc="OIKKO’s model harnesses individual savings to build collective capital. With 5,000 members contributing ৳1,000 monthly, it aims to invest in lawful businesses. Returns are partnership-based, reflecting actual business performance."
        >
          <T>Small Contributions. Collective Capital.</T>
          <br />
          <em>
            <T>Meaningful Opportunities.</T>
          </em>
        </Heading>
        <Model />
      </section>
      <section className="wrap center">
        <Heading
          label="Explore the Possibilities"
          desc="OIKKO pools capital to fund businesses that drive economic value and support entrepreneurs. By linking investments with a strong customer and distribution network, it creates opportunities for investors and business owners alike."
        >
          <T>Connecting Capital with</T>{" "}
          <em>
            <T>Productive</T>
            <br /> <T>Business Opportunities.</T>
          </em>
        </Heading>
        <p>
          <Link className="underline" href="/resources/biniyog">
            <T>Read the investment guide</T>
          </Link>
        </p>
        <Cards
          items={[
            [
              "Own Brand Development",
              "Explore opportunities to develop and grow member-supported brands and products.",
            ],
            [
              "Manufacturing & Production",
              "Support productive business activities that create goods, employment and economic value.",
            ],
            [
              "Distribution Networks",
              "Build organized channels connecting producers, distributors and customers.",
            ],
            [
              "Digital Business Platforms",
              "Explore technology-driven businesses and digital service opportunities.",
            ],
            [
              "Entrepreneurial Ventures",
              "Create opportunities for members to participate in new business initiatives.",
            ],
            [
              "Commercial Projects",
              "Explore sustainable business, property and development projects.",
            ],
          ]}
        />
      </section>
      <section className="wrap industries">
        <div className="pair">
          <Heading label="Our Potential Business Sectors">
            <T>Diverse Industries.</T>
            <br />
            <em>
              <T>Shared Opportunities.</T>
            </em>
          </Heading>
          <p>
            <T>
              Our long-term vision is to explore productive industries that
              address everyday consumer needs, support sustainable businesses
              and create meaningful opportunities within the OIKKO community.
            </T>
          </p>
        </div>
        <p><T>These sectors are examples under consideration. They do not indicate active projects.</T></p>
        <Carousel />
      </section>
      <section className="wrap center">
        <Heading
          label="Investment Benefits & Risks"
          desc="Make informed investment decisions by understanding the potential benefits of collective growth and the associated risks of business participation."
        >
          <T>Explore the Opportunities.</T>
          <br />
          <em>
            <T>Understand the Risks.</T>
          </em>
        </Heading>
        <div className="comparison">
          {[
            [
              "Benefits",
              "Greater capital through collective savings.",
              "Shariah-oriented investment opportunities.",
              "Access to potential business and entrepreneurial opportunities.",
              "A target network of 5,000 potential customers.",
              "Greater collective purchasing power.",
              "Planned digital investment tracking and reporting.",
              "Business networking and partnership opportunities.",
              "Long-term value creation through reinvestment.",
            ],
            [
              "Risks",
              "No fixed or guaranteed financial returns.",
              "Possibility of partial or total capital loss.",
              "Uncertainty in business performance.",
              "Exposure to market and economic fluctuations.",
              "Limited access to invested capital.",
              "Potential operational and management challenges.",
              "Variability in profit and loss distribution.",
              "Withdrawal limitations based on investment terms.",
            ],
          ].map(([title, ...items]) => (
            <div key={title}>
              <h3>
                <T>{title}</T>
              </h3>
              <ul>
                {items.map((t) => (
                  <li key={t}>
                    <T>{t}</T>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Publications section="projects" />
    </>
  );
}
