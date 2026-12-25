"use client";
import Link from "next/link";
import { useBengali } from "./language";
import type { ComponentProps } from "react";

export default function SiteLink(props: ComponentProps<typeof Link>) {
  const bn = useBengali();
  const target = props.href;
  const href = bn && typeof target === "string" && target.startsWith("/") && !target.startsWith("//")
    ? "/bn" + (target === "/" ? "" : target) : target;
  return <Link {...props} href={href} />;
}
