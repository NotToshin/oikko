"use client";
import { T, useTranslate } from "../language";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
gsap.registerPlugin(Flip);
const sectors = [
  [
    "Garments & Textiles",
    "Exploring textile production and manufacturing.",
    "Garment workers sewing fabric on a factory floor",
  ],
  [
    "Agriculture & Agricultural Products",
    "Supporting agricultural production, processing and market development.",
    "Farmers tending rows of vegetables",
  ],
  [
    "Household Products",
    "Developing and distributing practical products for everyday household needs.",
    "Cookware and tableware displayed in a household goods store",
  ],
  [
    "Digital Services & Technology",
    "Exploring digital platforms, technology-enabled businesses and service solutions.",
    "Software developers working together in an office",
  ],
  [
    "Healthcare Essentials",
    "Exploring opportunities in healthcare products.",
    "Assorted tablets and capsules",
  ],
];
export default function Carousel() {
  const translate = useTranslate();
  const [start, set] = useState(1);
  const grid = useRef<HTMLDivElement>(null);
  const before = useRef<Flip.FlipState | null>(null);
  const move = (direction: number) => {
    if (
      grid.current &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const cards = Array.from(grid.current.children);
      Flip.killFlipsOf(cards, true);
      // The card wrapping around the edge must not travel across the row.
      before.current = Flip.getState(
        direction > 0 ? cards.slice(1) : cards.slice(0, -1),
      );
    }
    set((previous) => (previous + direction + sectors.length) % sectors.length);
  };
  useLayoutEffect(() => {
    if (!before.current) return;
    const animation = Flip.from(before.current, {
      duration: 0.46,
      ease: "power3.out",
      scale: true,
    });
    before.current = null;
    return () => {
      animation.progress(1).kill();
    };
  }, [start]);
  return (
    <>
      <div className="controls">
        {[-1, 1].map((d) => (
          <button
            key={d}
            aria-label={translate(d === 1 ? "Next sector" : "Previous sector")}
            onClick={() => move(d)}
          >
            {d === 1 ? <ChevronRight /> : <ChevronLeft />}
          </button>
        ))}
      </div>
      <div ref={grid} className="sectors">
        {[-1, 0, 1, 2, 3].map((offset) => {
          const i = (start + offset + 5) % 5;
          return (
            <article key={i}>
              <Image
                src={"/art/sector" + (i + 1) + ".webp"}
                fill
                sizes="(max-width: 740px) 89vw, 420px"
                alt={translate(sectors[i][2])}
              />
              <h3>
                <T>{sectors[i][0]}</T>
              </h3>
              <p>
                <T>{sectors[i][1]}</T>
              </p>
            </article>
          );
        })}
      </div>
      <span className="sr-only" aria-live="polite">
        <T>{sectors[start][0]}</T>
      </span>
    </>
  );
}
