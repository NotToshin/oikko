import { MapPin, Clock } from "lucide-react";
import { Button, Heading, Hero } from "../ui";
import { meta } from "../site";
export const metadata = meta(
  "/career",
  "Career",
  "Explore roles in investment, business development, marketing and member support in Dhaka.",
);
export default function Career() {
  return (
    <>
      <Hero title="Build Your Career." accent="Be Part of Something Greater.">
        Join a purpose-driven team working to transform individual contributions
        into collective opportunities and build a stronger, more sustainable
        economic future.
      </Hero>
      <section className="wrap center narrow">
        <Heading
          label="Current Opportunities"
          desc="Explore available positions and take the next step towards building your career with OIKKO."
        >
          Find Your Next
          <br />
          <em>Career Opportunity.</em>
        </Heading>
        <div className="tiles two jobs">
          {[
            ["Finance & Investment", "Investment Analyst"],
            ["Business Development", "Business Development Executive"],
            ["Marketing & Communications", "Digital Marketing Executive"],
            ["Member & Investor Support", "Investor Support Executive"],
          ].map(([team, title]) => (
            <article key={team}>
              {team}
              <h3>{title}</h3>
              <small className="flex items-center gap-2">
                <MapPin size={15} />
                Dhaka, Bangladesh <Clock size={15} />
                Full-time
              </small>
              <Button
                tone="green"
                href={"/contact?job=" + encodeURIComponent(title) + "#inquiry"}
              >
                Apply
              </Button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
