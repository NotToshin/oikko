"use client";
import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import bn from "./bn.json";

const Bengali = createContext(false);
const translations: Record<string, string> = bn;
export function Language({ children, bn }: { children: ReactNode; bn: boolean }) {
  return <Bengali.Provider value={bn}>{children}</Bengali.Provider>;
}
export function useBengali() {
  return useContext(Bengali);
}
function otherLanguage(path: string, bn: boolean) {
  return bn ? path.slice(3) || "/" : "/bn" + (path === "/" ? "" : path);
}

// Provide an ordinary HTML link for readers without JavaScript and crawlers.
export function LanguageLink() {
  const bn = useBengali();
  const pathname = usePathname();
  return <a lang={bn ? "en" : "bn"} hrefLang={bn ? "en-BD" : "bn-BD"} href={otherLanguage(pathname, bn)}>
    {bn ? "Read in English" : "বাংলায় পড়ুন"}
  </a>;
}
export function LanguageSwitch() {
  const bengali = useBengali();
  return (
    <button
      className="language"
      lang={bengali ? "en" : "bn"}
      aria-label={bengali ? "Switch to English" : "বাংলায় দেখুন"}
      onClick={() => {
        const { pathname, search, hash } = window.location;
        const path = otherLanguage(pathname, bengali);
        window.location.assign(window.location.origin + path + search + hash);
      }}
    >
      {bengali ? "EN" : "বাংলা"}
    </button>
  );
}
export function useTranslate() {
  const bengali = useBengali();
  return (value: string) => {
    if (!bengali) return value;
    const key = value.trim().replace(/\s+/g, " ");
    return translations[key] ?? value;
  };
}
export function T({ children }: { children: ReactNode }) {
  const translate = useTranslate();
  return typeof children === "string" ? translate(children) : children;
}
