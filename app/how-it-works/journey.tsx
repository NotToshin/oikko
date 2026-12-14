"use client";
import { T, useTranslate } from "../language";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import styles from "./page.module.css";
const steps = [
  {
    title: "Register Your Interest",
    detail:
      "Provide your basic personal and contact details to express your interest in membership.",
    src: "/art/register.webp",
    alt: "Membership registration form",
    width: 393,
    height: 1727,
    framed: true,
  },
  {
    title: "Complete Account Registration",
    detail:
      "Review membership requirements and submit the required documentation for verification.",
    src: "/art/registration-review.webp",
    alt: "Review of membership registration details",
    width: 383,
    height: 2053,
    framed: true,
  },
  {
    title: "Contribute Funds",
    detail: "Make contributions through approved payment arrangements.",
    src: "/art/contribute.webp",
    alt: "Contribution form",
    width: 846,
    height: 1744,
    framed: false,
  },
  {
    title: "Investment Allocation",
    detail:
      "Collective capital is intended for selected lawful and productive business activities.",
    src: "/art/allocation.webp",
    alt: "Deposit allocation and investment progress",
    width: 393,
    height: 1846,
    framed: true,
  },
  {
    title: "Track Financial Performance",
    detail:
      "Review financial reports to follow business performance and your share of profits or losses.",
    src: "/art/track.webp",
    alt: "Financial performance dashboard",
    width: 393,
    height: 1151,
    framed: true,
  },
  {
    title: "Request Withdrawal",
    detail:
      "Review eligibility and submit a request under the applicable membership terms.",
    src: "/art/withdrawals.webp",
    alt: "Withdrawal eligibility and request history",
    width: 393,
    height: 1173,
    framed: true,
  },
];
export default function Journey() {
  const translate = useTranslate();
  const [current, setCurrent] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = list.current!;
    const preview = (event: Event) =>
      setCurrent((event as CustomEvent<number>).detail);
    node.addEventListener("preview", preview);
    return () => node.removeEventListener("preview", preview);
  }, []);
  const { src, alt, width, height, framed } = steps[current];
  return (
    <div className={styles.journey}>
      <div ref={list} className={styles.steps} data-journey="">
        {steps.map(({ title, detail }, i) => (
          <div key={title}>
            <button
              type="button"
              aria-expanded={current === i}
              aria-controls={"detail-" + i}
              onClick={() => setCurrent(i)}
            >
              <span>{i + 1}</span>
              <T>{title}</T>
            </button>
            <p hidden={current !== i} id={"detail-" + i}>
              <T>{detail}</T>
            </p>
          </div>
        ))}
      </div>
      <div className={styles.phone}>
        <div
          key={src}
          className={styles.screen}
          data-framed={framed}
          tabIndex={0}
          role="region"
          aria-label={translate(steps[current].title)}
        >
          {current < 2 && <div className={styles.appBar} aria-hidden="true" />}
          <Image
            className={current === 1 ? styles.review : undefined}
            src={src}
            alt={translate(alt)}
            width={width}
            height={height}
            sizes="(max-width: 740px) 50vw, (max-width: 960px) 35vw, 350px"
          />
        </div>
      </div>
    </div>
  );
}
