import { T } from "../language";
import { Suspense } from "react";
import { Heading, Hero } from "../ui";
import { meta, phone, phoneHref, address, email } from "../site";
import Form, { InquiryFields } from "./form";
import { Save } from "lucide-react";
export const metadata = meta(
  "/contact",
  "Contact Our Membership Team in Mirpur Dhaka",
  "Contact the OIKKO team in Mirpur, Dhaka about membership, investments or career opportunities.",
);
export default function Contact() {
  return (
    <>
      <Hero title="Let’s Connect." accent="Let’s Grow Together.">
        <T>
          Have questions about OIKKO, membership or collective investment
          opportunities? Connect with our team to learn more about our platform
          and the possibilities of growing together.
        </T>
      </Hero>
      <section className="wrap center narrow">
        <Heading
          label="Get In Touch"
          desc="Becoming part of OIKKO begins with understanding our collective investment model, membership responsibilities and ethical business philosophy."
        >
          <T>How Can</T>{" "}
          <em>
            <T>We Help You?</T>
          </em>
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
              <a key="phone" href={phoneHref}>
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
              <h3>
                <T>{label}</T>
              </h3>
              <T>{content}</T>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
