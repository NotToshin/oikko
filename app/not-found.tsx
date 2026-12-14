import { PageMotion } from "./motion";
import { T } from "./language";
import { Button } from "./ui";
import { Mark } from "./mark";
export const metadata = {
  title: "Page not found | OIKKO",
  robots: { index: false, follow: true },
};


export default function NotFound() {
  return (
    <section className="hero missing">
      <PageMotion />
      <div className="wrap">
        <div aria-label="404" className="error-code">
          4<Mark />4
        </div>
        <h1>
          <T>Page not found</T>
        </h1>
        <p>
          <T>
            This page may have moved. Use the links below to find your way back.
          </T>
        </p>
        <div className="actions justify-center">
          <Button href="/">
            <T>Back to home</T>
          </Button>
          <Button href="/contact" tone="white">
            <T>Contact Us</T>
          </Button>
        </div>
      </div>
    </section>
  );
}
