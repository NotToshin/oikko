import { meta, PageSchema } from "../seo";
import { T } from "../language";
import { Suspense } from "react";
import { Heading, Hero, OfficeAddress } from "../ui";
import { phone, phoneHref, email } from "../site";
import Form, { InquiryFields } from "./form";
import { CardArt } from "../card-art";
export const metadata = meta("/contact");
export default function Contact() {
  return (
    <>
      <PageSchema path="/contact" />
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
            ["Visit Our Office", <OfficeAddress key="office" />],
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
            <article className="photo-card" key={i}>
              <CardArt title={String(label)} />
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
