"use client";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import bn from "./bn.json";

const Bengali = createContext(false);
const translations: Record<string, string> = bn;
const change = "oikko-language";
let preference: boolean | undefined;
function read() {
  if (preference === undefined) {
    try {
      preference = localStorage.getItem(change) === "bn";
    } catch {
      preference = false;
    }
  }
  return preference;
}
function subscribe(listener: () => void) {
  window.addEventListener(change, listener);
  return () => window.removeEventListener(change, listener);
}
export function Language({ children }: { children: ReactNode }) {
  const bengali = useSyncExternalStore(subscribe, read, () => false);
  useLayoutEffect(() => {
    document.documentElement.lang = bengali ? "bn" : "en";
  }, [bengali]);
  return <Bengali.Provider value={bengali}>{children}</Bengali.Provider>;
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
        preference = !bengali;
        try {
          localStorage.setItem(change, preference ? "bn" : "en");
        } catch {
          /* In-memory preference still works. */
        }
        window.dispatchEvent(new Event(change));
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
