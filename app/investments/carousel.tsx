"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
const sectors = [
  ["Garments & Textiles", "Exploring textile production and manufacturing."],
  [
    "Agriculture & Agricultural Products",
    "Supporting agricultural production, processing and market development.",
  ],
  [
    "Household Products",
    "Developing and distributing practical products for everyday household needs.",
  ],
  [
    "Digital Services & Technology",
    "Exploring digital platforms, technology-enabled businesses and service solutions.",
  ],
  ["Healthcare Essentials", "Exploring opportunities in healthcare products."],
];
export default function Carousel() {
  const [start, set] = useState(1);
  return (
    <>
      <div className="controls">
        {[-1, 1].map((d) => (
          <button
            key={d}
            aria-label={d === 1 ? "Next sector" : "Previous sector"}
            onClick={() => set((start + d + 5) % 5)}
          >
            {d === 1 ? <ChevronRight /> : <ChevronLeft />}
          </button>
        ))}
      </div>
      <div className="sectors" aria-live="polite">
        {[-1, 0, 1, 2, 3].map((offset) => {
          const i = (start + offset + 5) % 5;
          return (
            <article key={i}>
              <Image
                src={"/art/sector" + (i + 1) + ".webp"}
                fill
                sizes="420px"
                alt=""
              />
              <h3>{sectors[i][0]}</h3>
              <p>{sectors[i][1]}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
