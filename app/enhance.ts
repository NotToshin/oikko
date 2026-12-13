import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { CustomEase } from "gsap/CustomEase";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
export { writing } from "./writing";

gsap.registerPlugin(
  ScrollTrigger,
  ScrollSmoother,
  CustomEase,
  MorphSVGPlugin,
  DrawSVGPlugin,
  MotionPathPlugin,
);
CustomEase.create("oikko", "M0,0 C0.18,0.68 0.24,1 1,1");

function alignPage() {
  const smoother = ScrollSmoother.get();
  if (!smoother) return;
  const target = document.getElementById(location.hash.slice(1));
  smoother.wrapper().scrollTop = 0;
  if (target) smoother.scrollTo(target, false, "top top");
  else smoother.scrollTop(window.scrollY);
}

function smoothDesktop() {
  const root = document.documentElement;
  const wrapper = document.getElementById("smooth-wrapper")!;
  const behavior = [
    root.style.scrollBehavior,
    document.body.style.scrollBehavior,
  ];
  const smoother = ScrollSmoother.create({
    wrapper,
    content: "#smooth-content",
    smooth: 0.48,
    smoothTouch: false,
    normalizeScroll: false,
  });
  // A native scrollIntoView (including Next's hash navigation) can move the
  // fixed wrapper as well as the document. Keep one source of scroll position.
  const syncScroll = () => {
    const delta = wrapper.scrollTop;
    if (!delta) return;
    wrapper.scrollTop = 0;
    smoother.scrollTo(smoother.scrollTop() + delta, false);
  };
  // History traversal can happen before the destination has its full height.
  // Remember the departure point without taking over Next's history state.
  const historyPositions = new Map<string, number>();
  const navigation = (
    window as Window & {
      navigation?: EventTarget & {
        currentEntry: NavigationHistoryEntry | null;
      };
    }
  ).navigation;
  const entryKey = () => navigation?.currentEntry?.key ?? location.href;
  const remember = (event: Event) => {
    if ("navigationType" in event && event.navigationType !== "traverse")
      return;
    if (
      event.type === "click" &&
      !(event.target as Element)?.closest("a[href]")
    )
      return;
    historyPositions.set(entryKey(), window.scrollY);
    if (historyPositions.size > 50)
      historyPositions.delete(historyPositions.keys().next().value!);
  };
  let restoreFrame = 0;
  const restore = () => {
    cancelAnimationFrame(restoreFrame);
    const key = entryKey();
    const top = historyPositions.get(key);
    if (top === undefined) return;
    restoreFrame = requestAnimationFrame(() => {
      if (key !== entryKey()) return;
      smoother.refresh();
      smoother.scrollTo(top, false);
    });
  };
  navigation?.addEventListener("navigate", remember);
  document.addEventListener("click", remember, true);
  window.addEventListener("popstate", restore);
  wrapper.addEventListener("scroll", syncScroll);
  // Apply the browser's focus scroll before ScrollSmoother clears the
  // wrapper offset. Otherwise a link can move between pointerdown and click.
  wrapper.addEventListener("focusin", syncScroll, true);
  window.addEventListener("hashchange", alignPage);
  return () => {
    cancelAnimationFrame(restoreFrame);
    navigation?.removeEventListener("navigate", remember);
    document.removeEventListener("click", remember, true);
    window.removeEventListener("popstate", restore);
    wrapper.removeEventListener("scroll", syncScroll);
    wrapper.removeEventListener("focusin", syncScroll, true);
    window.removeEventListener("hashchange", alignPage);
    const top = window.scrollY;
    smoother.kill();
    gsap.set("#smooth-content", { clearProps: "transform" });
    root.style.scrollBehavior = behavior[0];
    document.body.style.scrollBehavior = behavior[1];
    window.scrollTo({ top, behavior: "instant" });
  };
}

function menuMorph() {
  const button = document.querySelector<HTMLButtonElement>(".menu");
  if (!button) return;
  const lines = button.querySelectorAll<SVGPathElement>(".lucide-menu path");
  const cross = button.querySelectorAll<SVGPathElement>(".lucide-x path");
  if (lines.length !== 3 || cross.length !== 2) return;
  const ctx = gsap.context(() => {
    const morph = gsap
      .timeline({ paused: true, defaults: { duration: 0.28, ease: "oikko" } })
      .to(lines[0], { morphSVG: cross[1] }, 0)
      .to(lines[1], { opacity: 0, duration: 0.12 }, 0)
      .to(lines[2], { morphSVG: cross[0] }, 0);
    const sync = () => {
      if (button.getAttribute("aria-expanded") === "true") morph.play();
      else morph.reverse();
    };
    const observer = new MutationObserver(sync);
    button.dataset.morph = "";
    sync();
    observer.observe(button, {
      attributes: true,
      attributeFilter: ["aria-expanded"],
    });
    return () => {
      observer.disconnect();
      delete button.dataset.morph;
    };
  });
  return () => ctx.revert();
}

function pointerEffects() {
  const context = gsap.context(() => {
    const handlers = new AbortController();
    document.querySelectorAll<HTMLElement>(".btn").forEach((button) => {
      const arrow = button.querySelector<SVGSVGElement>(
        ".lucide-arrow-up-right",
      );
      if (!arrow) return;
      const timeline = gsap
        .timeline({ paused: true })
        .to(arrow, {
          duration: 0.34,
          ease: "oikko",
          motionPath: {
            path: [
              { x: 0, y: 0 },
              { x: 2.4, y: -0.6 },
              { x: 4, y: -4 },
            ],
            curviness: 1.4,
          },
        })
        .to(
          arrow.querySelectorAll("path"),
          { drawSVG: "0% 55%", duration: 0.09 },
          0,
        )
        .to(
          arrow.querySelectorAll("path"),
          { drawSVG: "0% 100%", duration: 0.22 },
          0.09,
        );
      const sync = () => {
        if (button.matches(":hover:not(:disabled),:focus-visible"))
          timeline.play();
        else timeline.reverse();
      };
      for (const event of ["pointerenter", "pointerleave", "focus", "blur"]) {
        button.addEventListener(event, sync, { signal: handlers.signal });
      }
    });
    const targets = document.querySelectorAll<HTMLElement>(
      ".btn, .tiles article, .sectors article, .jobs article",
    );
    targets.forEach((node) => {
      const reset = () => {
        for (const key of ["--mx", "--my", "--spot-x", "--spot-y", "--tilt"])
          node.style.removeProperty(key);
      };
      node.addEventListener(
        "pointermove",
        (event) => {
          const rect = node.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const dx = x / rect.width - 0.5,
            dy = y / rect.height - 0.5;
          if (node.matches(".btn")) {
            node.style.setProperty("--mx", dx * 13 + "px");
            node.style.setProperty("--my", dy * 10 + "px");
          } else {
            node.style.setProperty("--spot-x", x + "px");
            node.style.setProperty("--spot-y", y + "px");
            node.style.setProperty(
              "--tilt",
              dy + " " + -dx + " 0 " + Math.hypot(dx, dy) * 9 + "deg",
            );
          }
        },
        { signal: handlers.signal },
      );
      node.addEventListener("pointerleave", reset, { signal: handlers.signal });
      handlers.signal.addEventListener("abort", reset);
    });
    return () => handlers.abort();
  });
  return () => context.revert();
}

// A single smoother owns the persistent Next layout across route changes.
export function enhanceLayout() {
  const desktop = matchMedia(
    "(min-width: 1101px) and (pointer:fine) and (hover:hover)",
  );
  let stopScroll: (() => void) | undefined;
  const update = () => {
    stopScroll?.();
    stopScroll = desktop.matches ? smoothDesktop() : undefined;
    ScrollTrigger.refresh();
  };
  update();
  const stopMenu = menuMorph();
  desktop.addEventListener("change", update);
  return () => {
    desktop.removeEventListener("change", update);
    stopMenu?.();
    stopScroll?.();
  };
}

export function enhancePage() {
  const hover = matchMedia("(pointer:fine) and (hover:hover)");
  let stopPointer: (() => void) | undefined;
  const update = () => {
    stopPointer?.();
    stopPointer = hover.matches ? pointerEffects() : undefined;
  };
  update();
  hover.addEventListener("change", update);
  const stopScenes = scrollScenes();
  const frame = requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    alignPage();
  });
  return () => {
    cancelAnimationFrame(frame);
    hover.removeEventListener("change", update);
    stopScenes();
    stopPointer?.();
  };
}

function scrollScenes() {
  const journey = document.querySelector<HTMLElement>("[data-journey]");
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    const footer = document.querySelector("footer");
    if (footer)
      gsap.from(footer, {
        y: -48,
        clipPath: "inset(48px 0 0)",
        ease: "none",
        scrollTrigger: {
          trigger: footer,
          start: "top bottom",
          end: "top 70%",
          scrub: true,
        },
      });
    if (document.querySelector(".report-chart")) {
      gsap.fromTo(
        ".report-chart i",
        { scaleY: 1 },
        {
          scaleY: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".report-chart",
            start: "top 78%",
            once: true,
          },
        },
      );
    }
    if (!journey) return;
    media.add("(min-width: 961px) and (min-height: 580px)", () => {
      const phone = journey.nextElementSibling as HTMLElement;
      const rows = Array.from(journey.children);
      journey.dataset.tracking = "true";
      let active = -1;
      // Match the smoother's transformed content without a fixed-position layer.
      const travel = () => journey.offsetHeight - phone.offsetHeight;
      gsap.to(phone, {
        y: travel,
        ease: "none",
        scrollTrigger: {
          trigger: journey,
          start: () => "top " + (innerHeight - phone.offsetHeight) / 2,
          end: () => "+=" + travel(),
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => {
            const index = Math.round(progress * (rows.length - 1));
            if (index === active) return;
            active = index;
            journey.dispatchEvent(
              new CustomEvent("preview", { detail: index }),
            );
          },
        },
      });
      return () => {
        delete journey.dataset.tracking;
      };
    });
  });
  return () => {
    media.revert();
    context.revert();
  };
}
