import { meta, PageSchema } from "../seo";
import { T } from "../language";
import { MapPin, Clock } from "lucide-react";
import { Button, Heading, Hero } from "../ui";
export const metadata = meta("/career");
export default function Career() {
  return (
    <>
      <PageSchema path="/career" />
      <Hero title="Build Your Career." accent="Be Part of Something Greater.">
        <T>
          Join a purpose-driven team working to transform individual
          contributions into collective opportunities and build a stronger, more
          sustainable economic future.
        </T>
      </Hero>
      <section className="wrap center narrow">
        <Heading
          label="Career inquiries"
          desc="Ask whether a role is open and confirm the duties, requirements and deadline before sending a CV."
        >
          <T>Find Your Next</T>
          <br />
          <em>
            <T>Career Opportunity.</T>
          </em>
        </Heading>
        <div className="tiles two jobs">
          {[
            ["Finance & Investment", "Investment Analyst"],
            ["Business Development", "Business Development Executive"],
            ["Marketing & Communications", "Digital Marketing Executive"],
            ["Member & Investor Support", "Investor Support Executive"],
          ].map(([team, title]) => (
            <article key={team}>
              <T>{team}</T>
              <h3>
                <T>{title}</T>
              </h3>
              <small className="flex items-center gap-2">
                <MapPin size={15} />
                <T>Dhaka, Bangladesh</T> <Clock size={15} />
                <T>Full-time</T>
              </small>
              <Button
                tone="green"
                href={"/contact?job=" + encodeURIComponent(title) + "#inquiry"}
              >
                <T>Ask about this role</T>
              </Button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
