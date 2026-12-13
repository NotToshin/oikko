import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, Flip);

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

function writeIntroduction(heading: HTMLElement, label: HTMLElement) {
  const original = label.textContent!;
  const labelWidth = label.getBoundingClientRect().width;
  const split = SplitText.create(heading, {
    type: "chars",
    tag: "span",
    smartWrap: false,
    deepSlice: false,
  });
  // SplitText promotes nested text to inline-block. Keep both sentences
  // flowing on the same line as they did in the server-rendered heading.
  heading
    .querySelector<HTMLElement>(".intro-muted")
    ?.style.removeProperty("display");
  const letters = split.chars;
  let tip: Element | undefined;
  const timeline = gsap.timeline({ paused: true });
  const restore = () => {
    split.revert();
    label.textContent = original;
    label.style.removeProperty("width");
    label.removeAttribute("aria-label");
  };
  label.style.width = labelWidth + "px";
  label.setAttribute("aria-label", original);
  timeline.to(
    label,
    {
      duration: 0.55,
      scrambleText: { text: original, chars: "introduct", speed: 0.45 },
      ease: "none",
    },
    0,
  );
  // Fade the ink across several adjacent letters, keeping both text tones intact.
  const ink = { index: 0 };
  timeline.fromTo(
    letters,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.11,
      ease: "oikko",
      stagger: { amount: 4.05, ease: "none" },
    },
    0.08,
  );
  timeline.to(
    ink,
    {
      index: letters.length - 1,
      duration: 4.05,
      ease: "none",
      onUpdate: () => {
        const next = letters[Math.floor(ink.index)];
        if (next === tip) return;
        tip?.classList.remove("writing");
        tip = next;
        tip.classList.add("writing");
      },
    },
    0.12,
  );
  timeline.eventCallback("onComplete", restore);
  const trigger = ScrollTrigger.create({
    trigger: heading,
    scroller: window,
    start: "top 94%",
    once: true,
    onEnter: () => timeline.play(),
    onLeave: () => timeline.progress(1),
  });
  return () => {
    trigger.kill();
    timeline.kill();
    restore();
  };
}

export function writing() {
  const line = document.querySelector<HTMLElement>(".type-line");
  const heading = document.querySelector<HTMLElement>(".introduction > h2");
  const label = document.querySelector<HTMLElement>(".intro-label");
  if (!line || !heading || !label) return;
  const stopHero = writeHero(line);
  const stopIntro = writeIntroduction(heading, label);
  return () => {
    stopHero();
    stopIntro();
  };
}
