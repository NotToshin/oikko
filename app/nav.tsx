"use client";
import { T, LanguageSwitch, useTranslate } from "./language";

import Link from "./link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { links, membership } from "./site";
export default function Nav() {
  const translate = useTranslate();
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname().replace(/^\/bn(?=\/|$)/, "") || "/",
    [open, set] = useState(false);
  const expanded = useRef(false);
  const [compact, setCompact] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const collapsed = compact && !hovered && !keyboardFocus;
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = header.current!;
    const update = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      node.style.setProperty(
        "--progress",
        String(range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0),
      );
      if (scrollY <= 32) expanded.current = false;
      const compact =
        !expanded.current &&
        scrollY > (node.hasAttribute("data-scrolled") ? 32 : 90);
      if (compact && !node.hasAttribute("data-scrolled")) set(false);
      setCompact(compact);
    };
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const close = () => set(false);
    const outside = (event: PointerEvent) => {
      if (!toggle.current?.closest("nav")?.contains(event.target as Node))
        close();
    };
    const desktop = matchMedia("(min-width: 961px)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("popstate", close);
    };
  }, [open]);
  return (
    <header
      ref={header}
      className={collapsed ? "compact" : undefined}
      data-scrolled={compact || undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && matchMedia("(min-width: 961px)").matches)
          setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible") && matchMedia("(min-width: 961px)").matches)
          setKeyboardFocus(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setKeyboardFocus(false);
          set(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          toggle.current?.focus();
        }
      }}
    >
      <nav className="wrap flex items-center justify-between" aria-label="Main">
        <Link
          prefetch={false}
          href="/"
          aria-label={collapsed ? translate("Toggle navigation") : undefined}
          onClick={(event) => {
            if (collapsed) {
              event.preventDefault();
              expanded.current = true;
              setCompact(false);
              set(matchMedia("(max-width:960px)").matches);
            } else set(false);
          }}
        >
          <Image
            src="/art/logo-header.svg"
            width={156}
            height={54}
            alt="OIKKO home"
            preload
          />
        </Link>
        <Link className="btn" href={membership}>
          <T>Membership</T> <ArrowUpRight />
        </Link>
        <button
          ref={toggle}
          className="menu"
          aria-expanded={open}
          aria-controls="links"
          aria-label={translate("Toggle navigation")}
          onClick={() => set(!open)}
        >
          <Menu />
          <X />
        </button>
        <div id="links" className={open ? "open" : ""}>
          <LanguageSwitch />
          {links.map(([label, url]) => (
            <Link
              prefetch={false}
              key={url}
              href={url}
              aria-current={path === url ? "page" : undefined}
              onClick={() => set(false)}
            >
              <T>{label}</T>
            </Link>
          ))}
        </div>
      </nav>
      <LanguageSwitch />
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
