import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

// Keep the original line in normal flow for wrapping and assistive technology.
// Only the visual copy changes, and its untyped letters reserve their space.
function writeHero(line: HTMLElement) {
  const copy = document.createElement("span");
  copy.className = "type-copy";
  copy.setAttribute("aria-hidden", "true");
  const source = line.querySelector("em")!;
  const original = source.textContent!;
  const prefix = document.createElement("span");
  prefix.textContent = line.firstChild!.textContent!.trim();
  const accent = document.createElement("em");
  copy.append(prefix, " ", accent);
  const typed = document.createElement("span");
  const rest = document.createElement("span");
  rest.style.visibility = "hidden";
  typed.textContent = original;
  accent.replaceChildren(typed, rest);
  line.append(copy);
  const timeline = gsap.timeline({ paused: true });
  let reposition: gsap.core.Timeline | undefined;
  let current = original;
  let count = original.length;
  const paint = () => {
    const phrase = wrapped ? current.replace(" ", "\n") : current;
    typed.textContent = phrase.slice(0, count);
    rest.textContent = phrase.slice(count);
  };
  let wrapped = source.getClientRects().length > 1;
  const resize = new ResizeObserver(() => {
    wrapped = source.getClientRects().length > 1;
    paint();
  });
  resize.observe(line);
  function type(phrase: string, erase: boolean) {
    const head = { count: erase ? phrase.length : 0 };
    const render = () => {
      const n = Math.round(head.count);
      if (count === n) return;
      count = n;
      paint();
    };
    if (!erase) {
      timeline.call(() => {
        const state = Flip.getState(prefix);
        current = phrase;
        paint();
        reposition = Flip.from(state, { duration: 0.26, ease: "oikko" });
      });
    }
    timeline.to(
      head,
      {
        count: erase ? 0 : phrase.length,
        duration: phrase.length * (erase ? 0.037 : 0.068),
        ease: "none",
        onStart: () => typed.classList.add("writing"),
        onUpdate: render,
        onComplete: () => typed.classList.remove("writing"),
      },
      erase ? "+=2.1" : "+=0.26",
    );
  }
  let previous = original;
  for (const phrase of ["Ethical Investing", "Shared Growth", original]) {
    type(previous, true);
    type(phrase, false);
    previous = phrase;
  }
  const finish = () => {
    resize.disconnect();
    reposition?.kill();
    copy.remove();
  };
  timeline.eventCallback("onComplete", finish);
  const trigger = ScrollTrigger.create({
    trigger: line,
    scroller: window,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => timeline.paused(!self.isActive),
  });
  if (trigger.isActive) timeline.play();
  return () => {
    trigger.kill();
    timeline.kill();
    finish();
  };
}

function writeIntroduction(heading: HTMLElement) {
  // Reveal each word in place so Bengali vowel signs and conjuncts stay joined.
  const split = SplitText.create(heading, {
    type: "words",
    tag: "span",
    wordsClass: "intro-word",
  });
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: heading,
      start: "top 87%",
      end: "bottom 38%",
      scrub: 0.16,
    },
  });
  const segmenter = new Intl.Segmenter(document.documentElement.lang, {
    granularity: "grapheme",
  });
  for (const word of split.words) {
    const length = Array.from(segmenter.segment(word.textContent || "")).length;
    timeline.fromTo(
      word,
      { clipPath: "inset(-20% 100% -20% 0)" },
      {
        clipPath: "inset(-20% 0% -20% 0)",
        duration: length,
        ease: "steps(" + length + ")",
      },
    );
  }
  return () => {
    timeline.scrollTrigger?.kill();
    timeline.kill();
    split.revert();
  };
}

export function writing() {
  const line = document.querySelector<HTMLElement>(".type-line");
  const heading = document.querySelector<HTMLElement>(".introduction > h2");
  if (!line || !heading) return;
  const stopHero =
    document.documentElement.lang === "bn" ? undefined : writeHero(line);
  const stopIntro = writeIntroduction(heading);
  return () => {
    stopHero?.();
    stopIntro();
  };
}
