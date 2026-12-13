"use client";

import { useBengali } from "./language";

import { useEffect } from "react";

// Only decorate elements as they enter. Nothing depends on JS for visibility.
const targets = [
  ".heading h2",
  "main p:not(.hero p)",
  "[data-paragraph]",
  "footer p",
  ".muted .pair > div:last-child",
  ".pair ul > li",
  ".tiles > *",
  ".stats > div",
  ".pair > img",
  ".mission > img",
  ".questions",
  "[data-journey] > div",
  "[data-timeline] > li",
  "[data-illustration]",
  "aside h2",
  "aside p",
  "aside .actions",
  "aside img",
  "footer .wrap > div",
].join(",");

function enable(scope: "enhanceLayout" | "enhancePage" | "writing") {
  const query = matchMedia("(prefers-reduced-motion: no-preference)");
  let dispose: (() => void) | undefined;
  const controller = new AbortController();
  const update = async () => {
    dispose?.();
    dispose = undefined;
    if (!query.matches) return;
    const animations = await import("./enhance");
    if (!controller.signal.aborted && query.matches && !dispose) {
      dispose = animations[scope]();
    }
  };
  void update();
  query.addEventListener("change", update);
  return () => {
    controller.abort();
    query.removeEventListener("change", update);
    dispose?.();
  };
}

export default function Motion() {
  useEffect(() => enable("enhanceLayout"), []);
  return null;
}

// Render inside each route so animations never modify server markup before hydration.
export function PageMotion() {
  const bengali = useBengali();
  useEffect(() => enable("enhancePage"), [bengali]);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const elements = document.querySelectorAll<HTMLElement>(targets);
    const observer = new IntersectionObserver((entries) => {
      const groups = new Map<Element, number>();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target as HTMLElement;
        observer.unobserve(node);
        if (
          reduced.matches ||
          node.matches(":focus-within") ||
          entry.boundingClientRect.top < 0
        )
          continue;
        const group = node.parentElement!;
        const index = groups.get(group) ?? 0;
        groups.set(group, index + 1);
        node.style.setProperty("--order", String(Math.min(index, 5)));
        node.dataset.enter = "";
      }
    });
    const clear = () => {
      observer.disconnect();
      elements.forEach((node) => {
        delete node.dataset.enter;
        node.style.removeProperty("--order");
      });
    };
    const setup = () => {
      clear();
      if (!reduced.matches) elements.forEach((node) => observer.observe(node));
    };
    setup();
    reduced.addEventListener("change", setup);
    return () => {
      reduced.removeEventListener("change", setup);
      clear();
    };
  }, [bengali]);
  return null;
}

// Start only after React has hydrated the heading. SplitText replaces its text nodes.
export function Introduction({ children }: { children: React.ReactNode }) {
  const bengali = useBengali();
  useEffect(() => enable("writing"), [bengali]);
  return <h2 key={String(bengali)}>{children}</h2>;
}
