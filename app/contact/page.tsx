import { Suspense } from "react";
import { Heading, Hero } from "../ui";
import { meta, phone, address, email } from "../site";
import Form, { InquiryFields } from "./form";
import { Save } from "lucide-react";
export const metadata = meta(
  "/contact",
  "Contact Us",
  "Contact the OIKKO team in Mirpur, Dhaka about membership, investments or career opportunities.",
);
export default function Contact() {
  return (
    <>
      <Hero title="Let’s Connect." accent="Let’s Grow Together.">
        Have questions about OIKKO, membership or collective investment
        opportunities? Connect with our team to learn more about our platform
        and the possibilities of growing together.
      </Hero>
      <section className="wrap center narrow">
        <Heading
          label="Get In Touch"
          desc="Becoming part of OIKKO begins with understanding our collective investment model, membership responsibilities and ethical business philosophy."
        >
          How Can <em>We Help You?</em>
        </Heading>
        <div id="inquiry">
          <Suspense fallback={<InquiryFields loading />}>
            <Form />
          </Suspense>
        </div>
        <div className="tiles two contact">
          {[
            ["Visit Our Office", address],
            [
              "Call Our Team",
              <a key="phone" href="tel:+8801732253471">
                {phone}
              </a>,
            ],
            [
              "Email Us",
              <a key="email" href={"mailto:" + email}>
                {email}
              </a>,
            ],
            ["Office Hours", "9 am – 7 pm"],
          ].map(([label, content], i) => (
            <article key={i}>
              <span className="icon">
                <Save />
              </span>
              <h3>{label}</h3>
              {content}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
