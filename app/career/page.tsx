import { T } from "../language";
import { MapPin, Clock } from "lucide-react";
import { Button, Heading, Hero } from "../ui";
import { meta } from "../site";
export const metadata = meta(
  "/career",
  "Careers in Finance and Business Development in Dhaka",
  "Explore roles in investment, business development, marketing and member support in Dhaka.",
);
export default function Career() {
  return (
    <>
      <Hero title="Build Your Career." accent="Be Part of Something Greater.">
        <T>
          Join a purpose-driven team working to transform individual
          contributions into collective opportunities and build a stronger, more
          sustainable economic future.
        </T>
      </Hero>
      <section className="wrap center narrow">
        <Heading
          label="Current Opportunities"
          desc="Explore available positions and take the next step towards building your career with OIKKO."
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
                <T>Apply</T>
              </Button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
