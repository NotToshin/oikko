import Link from "next/link";
import { T } from "./language";
import { PageMotion } from "./motion";
import { PageSchema, pages } from "./seo";
import { email } from "./site";
import styles from "./legal.module.css";

type Props = {
  path: "/privacy-policy" | "/terms-and-conditions";
  summary: string;
  sections: readonly (readonly [string, string])[];
};

export function LegalPage({ path, summary, sections }: Props) {
  const related =
    path === "/privacy-policy" ? "/terms-and-conditions" : "/privacy-policy";
  return (
    <>
      <PageSchema path={path} />
      <PageMotion />
      <div className={styles.banner}>
        <div className="wrap">
          <time dateTime="2026-12-14">
            <T>Last updated 14 December 2026</T>
          </time>
          <h1>
            <T>{pages[path].name}</T>
          </h1>
          <p>
            <T>{summary}</T>
          </p>
        </div>
      </div>
      <div className={styles.content}>
        {sections.map(([title, body], i) => (
          <section key={title}>
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2>
                <T>{title}</T>
              </h2>
              <p>
                <T>{body}</T>
              </p>
            </div>
          </section>
        ))}
        <div className={styles.contact}>
          <a href={"mailto:" + email}>{email}</a>
          <Link href={related}>
            <T>{pages[related].name}</T>
          </Link>
        </div>
      </div>
    </>
  );
}
