"use client";
import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import bn from "./bn.json";

const Bengali = createContext(false);
const translations: Record<string, string> = bn;
export function Language({ children, bn }: { children: ReactNode; bn: boolean }) {
  return <Bengali.Provider value={bn}>{children}</Bengali.Provider>;
}
export function useBengali() {
  return useContext(Bengali);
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
        const path = bengali ? pathname.slice(3) || "/" : "/bn" + (pathname === "/" ? "" : pathname);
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
