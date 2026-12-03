"use client";

import styles from "./RichText.module.css";

import Link from "next/link";

import { useLang } from "@/lib/useLang";

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

// A content string with optional in-text links written [label](/route): the route is localised and goes through
// next/link (page transition, base path). Strings without links render as plain text. Use it only where the text is
// shown; plain-text uses (meta, FAQ schema) must not carry links.
export default function RichText({ text }) {
  const { href } = useLang();
  if (typeof text !== "string" || !text.includes("](/")) return text ?? null;
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={href(m[2])} className={styles.link}>
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
