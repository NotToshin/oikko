"use client";
import { useLayoutEffect, useRef } from "react";
import { Mark } from "./mark";
export default function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("oikko-intro")) return;
      sessionStorage.setItem("oikko-intro", "1");
    } catch {
      return;
    }
    ref.current?.classList.add("playing");
  }, []);
  return (
    <div ref={ref} className="loader" aria-hidden="true">
      <Mark />
    </div>
  );
}
