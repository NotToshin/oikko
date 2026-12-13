"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { links, membership } from "./site";
export default function Nav() {
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname(),
    [open, set] = useState(false);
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
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          toggle.current?.focus();
        }
      }}
    >
      <nav className="wrap flex items-center justify-between" aria-label="Main">
        <Link href="/" onClick={() => set(false)}>
          <Image
            src="/art/logo-header.svg"
            width={156}
            height={54}
            alt="OIKKO home"
            preload
          />
        </Link>
        <a className="btn" href={membership}>
          Become a Member <ArrowUpRight />
        </a>
        <button
          ref={toggle}
          className="menu"
          aria-expanded={open}
          aria-controls="links"
          aria-label="Toggle navigation"
          onClick={() => set(!open)}
        >
          <Menu />
          <X />
        </button>
        <div id="links" className={open ? "open" : ""}>
          {links.map(([label, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={path === url ? "page" : undefined}
              onClick={() => set(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
