import Dashboard from "./dashboard";
import { PageMotion } from "./motion";
import { T } from "./language";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CardArt } from "./card-art";
import { address, membership } from "./site";
type Node = React.ReactNode;

export function OfficeAddress() {
  return (
    <a
      href="https://share.google/KDciAlE6158VVwa33"
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-4"
    >
      <T>{address}</T>
    </a>
  );
}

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
    <Link prefetch={false} className={"btn " + tone} href={href}>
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
      <PageMotion />
      <div className="wrap">
        <h1>
          <span>
            <T>{title}</T>
          </span>{" "}
          <span className={home ? "type-line" : undefined}>
            {home && (
              <>
                <T>Through</T>{" "}
              </>
            )}
            {prefix && (
              <>
                <T>{prefix.trim()}</T>{" "}
              </>
            )}
            <em>
              <T>{accent}</T>
            </em>
          </span>
        </h1>
        <p>{children}</p>
        {home && (
          <>
            <div className="actions justify-center">
              <Button href={membership}>
                <T>Apply for membership</T>
              </Button>
              <Button href="/how-it-works" tone="white">
                <T>Discover How It Works</T>
              </Button>
            </div>
            <Dashboard />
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
      <span className="tag">
        <T>{label}</T>
      </span>
      <h2>{children}</h2>
      {desc && (
        <p>
          <T>{desc}</T>
        </p>
      )}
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
        <article className="photo-card" key={title}>
          <CardArt title={title} />
          <h3>
            <T>{title}</T>
          </h3>
          <p>
            <T>{body}</T>
          </p>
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
          "Savings icon with interlocking circles",
          "Save & Pool",
          "Start with a monthly contribution of ৳1,000 and combine your savings with others to build collective capital.",
        ],
        [
          "invest",
          "Banknote representing pooled business capital",
          "Invest Together",
          "Pooled capital is intended for investment in carefully selected, lawful and productive business opportunities.",
        ],
        [
          "grow",
          "Line chart illustrating changes in investment value",
          "Grow & Reinvest",
          "Participate in collective business growth and create new opportunities by reinvesting earned profits.",
        ],
      ].map(([img, alt, title, body]) => (
        <article key={img}>
          <Image
            width={414}
            height={252}
            src={"/art/" + img + ".webp"}
            alt={alt}
          />
          <h3>
            <T>{title}</T>
          </h3>
          <p>
            <T>{body}</T>
          </p>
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
        <T>Everything You Need to Know</T>
        <br />
        <em>
          <T>About OIKKO.</T>
        </em>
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
              <T>Use the</T>{" "}
              <a href={membership}>
                <T>membership application</T>
              </a>{" "}
              <T>or contact our team for help with eligibility.</T>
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
              <T>Please</T>{" "}
              <Link prefetch={false} href="/contact#inquiry">
                <T>check with our team</T>
              </Link>{" "}
              <T>before making a contribution on behalf of another person.</T>
            </>,
          ],
        ].map(([q, a], i) => (
          <details key={i} name="faq" open={!i}>
            <summary>
              0{i + 1}. <T>{q}</T>
            </summary>
            <p>
              <T>{a}</T>
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
