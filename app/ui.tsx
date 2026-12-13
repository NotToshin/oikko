import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Save } from "lucide-react";
import { membership } from "./site";
type Node = React.ReactNode;
export function Button({
  href,
  children,
  tone = "",
}: {
  href: string;
  children: Node;
  tone?: string;
}) {
  return (
    <Link className={"btn " + tone} href={href}>
      {children}
      <ArrowUpRight />
    </Link>
  );
}
export function Hero({
  title,
  accent,
  children,
  home = false,
  wide = false,
  prefix = "",
}: {
  title: string;
  accent: string;
  children: Node;
  home?: boolean;
  wide?: boolean;
  prefix?: string;
}) {
  return (
    <div className={home ? "hero home" : wide ? "hero wide" : "hero"}>
      <div className="wrap">
        <h1>
          <span>{title}</span>{" "}
          <span className={home ? "type-line" : undefined}>
            {home && "Through "}
            {prefix}
            <em>{accent}</em>
          </span>
        </h1>
        <p>{children}</p>
        {home && (
          <>
            <div className="actions justify-center">
              <Button href={membership}>Become a Member</Button>
              <Button href="/how-it-works" tone="white">
                Discover How It Works
              </Button>
            </div>
            <Image
              className="dashboard"
              src="/art/dashboard.webp"
              width={1265}
              height={477}
              alt="Preview of balances, investments and pending actions"
              preload
            />
          </>
        )}
      </div>
    </div>
  );
}
export function Heading({
  label,
  children,
  desc,
}: {
  label: string;
  children: Node;
  desc?: string;
}) {
  return (
    <div className="heading">
      <span className="tag">{label}</span>
      <h2>{children}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}
export function Cards({ items }: { items: string[][] }) {
  return (
    <div
      className={
        "tiles " + (items.length === 8 || items.length === 4 ? "four" : "")
      }
    >
      {items.map(([title, body]) => (
        <article key={title}>
          <span className="icon">
            <Save size={30} />
          </span>
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ))}
    </div>
  );
}
export function Model() {
  return (
    <div className="tiles model">
      {[
        [
          "pool",
          "Save & Pool",
          "Start with a monthly contribution of ৳5,000 and combine your savings with others to build collective capital.",
        ],
        [
          "invest",
          "Invest Together",
          "Pooled capital is intended for investment in carefully selected, lawful and productive business opportunities.",
        ],
        [
          "grow",
          "Grow & Reinvest",
          "Participate in collective business growth and create new opportunities by reinvesting earned profits.",
        ],
      ].map(([img, title, body]) => (
        <article key={img}>
          <Image
            width={414}
            height={252}
            src={"/art/" + img + ".webp"}
            alt=""
          />
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ))}
    </div>
  );
}
export function FAQ() {
  return (
    <section className="wrap center">
      <Heading
        label="Frequently Asked Questions"
        desc="Have questions about collective savings, investment opportunities, or membership? Find answers to common questions and learn how OIKKO works."
      >
        Everything You Need to Know
        <br />
        <em>About OIKKO.</em>
      </Heading>
      <div className="questions">
        {[
          [
            "What is OIKKO and how does it work?",
            "OIKKO is a member-based initiative designed to combine individual savings into collective capital. This capital is intended to support lawful business investments, entrepreneurship and long-term economic opportunities for its members.",
          ],
          [
            "How can I become an OIKKO member?",
            <>
              Use the <a href={membership}>membership application</a> or contact
              our team for help with eligibility.
            </>,
          ],
          [
            "How does OIKKO use collective savings?",
            "The proposed model pools contributions to fund productive businesses. Explore the investment model and its risks before participating.",
          ],
          [
            "Does OIKKO offer fixed or guaranteed profits?",
            "No. Business performance varies and members can lose some or all of their capital.",
          ],
          [
            "How can I track my deposits and investment information?",
            "The planned reporting tools include monthly contributions, investments and project updates. Contact our team for access information.",
          ],
          [
            "Can I pay for someone else’s investment on OIKKO?",
            <>
              Please <Link href="/contact#inquiry">check with our team</Link>{" "}
              before making a contribution on behalf of another person.
            </>,
          ],
        ].map(([q, a], i) => (
          <details key={i} name="faq" open={!i}>
            <summary>
              0{i + 1}. {q}
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
