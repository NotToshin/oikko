"use client";

import Image from "next/image";
import { useState } from "react";
import { T, useBengali, useTranslate } from "../language";
import styles from "./withdrawal.module.css";

const steps = [
  {
    title: "Submit Request",
    detail: "Tell OIKKO how much you’d like to withdraw. Contact the support team for the current request form and required details.",
  },
  {
    title: "Review Eligibility",
    detail: "OIKKO reviews your request against your membership terms, existing investment commitments and available business funds.",
  },
  {
    title: "Process Request",
    detail: "If your request is approved, confirm the amount and payment details with OIKKO before the transfer.",
  },
  {
    title: "Receive Funds",
    detail: "Check the amount received against the approved request. If the amounts differ, contact OIKKO support.",
  },
];

export default function Withdrawal() {
  const [active, setActive] = useState(0);
  const translate = useTranslate();
  const bn = useBengali();
  const number = (index: number) => (index + 1).toLocaleString(bn ? "bn" : "en");

  return (
    <div className={styles.guide}>
      <div className={styles.panel} id="withdrawal-detail" aria-live="polite" aria-atomic="true">
        <div key={active} className={styles.photo} aria-hidden="true">
          <Image
            src="/art/withdrawal-guide.png"
            width={1536}
            height={1024}
            sizes="(max-width: 740px) 180vw, 1100px"
            alt=""
            style={{ left: active % 2 ? "-100%" : 0, top: active >= 2 ? "-100%" : 0 }}
          />
        </div>
        <div className={styles.descriptions}>
          {steps.map((step, index) => (
            <div key={step.title} className={styles.copy} aria-hidden={active !== index}>
              <span>{bn ? "ধাপ" : "Step"} {number(index)} / {number(steps.length - 1)}</span>
              <h3><T>{step.title}</T></h3>
              <p><T>{step.detail}</T></p>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.rail} role="group" aria-label={translate("Withdrawal Process")}>
        <div className={styles.track} aria-hidden="true">
          <div style={{ transform: `scaleX(${active / (steps.length - 1)})` }} />
        </div>
        {steps.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-controls="withdrawal-detail"
            aria-current={index === active ? "step" : undefined}
            data-reached={index <= active || undefined}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const last = steps.length - 1;
              const shortcuts: Record<string, number> = {
                ArrowRight: Math.min(index + 1, last),
                ArrowLeft: Math.max(index - 1, 0),
                Home: 0,
                End: last,
              };
              const target = shortcuts[event.key];
              if (typeof target !== "number") return;
              event.preventDefault();
              event.currentTarget.parentElement?.querySelectorAll("button")[target]?.focus();
              setActive(target);
            }}
          >
            <span>{number(index)}</span>
            <T>{title}</T>
          </button>
        ))}
      </div>
    </div>
  );
}
