"use client";

import styles from "./LangSwitch.module.css";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { useLang } from "@/lib/useLang";
import { localize } from "@/lib/i18n";

// Same flags and the same list as the koyotec.digital header (css/nav.css), drawn inline so they look the same on
// every system: flag emoji do not render on Windows.
const LANGS = [
  { code: "fr", name: "Français" },
  { code: "en", name: "English" },
];
const label = (lang, name) => (lang === "fr" ? `Langue : ${name}` : `Language: ${name}`);

function Flag({ code }) {
  return code === "fr" ? (
    <svg className={styles.flag} viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path fill="#fff" d="M0 0h3v2H0z" />
      <path fill="#002395" d="M0 0h1v2H0z" />
      <path fill="#ed2939" d="M2 0h1v2H2z" />
    </svg>
  ) : (
    <svg className={styles.flag} viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path fill="#012169" d="M0 0h60v30H0z" />
      <path stroke="#fff" strokeWidth="6" d="m0 0 60 30M60 0 0 30" />
      <path stroke="#c8102e" strokeWidth="2" d="m0 0 60 30M60 0 0 30" />
      <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
      <path stroke="#c8102e" strokeWidth="6" d="M30 0v30M0 15h60" />
    </svg>
  );
}

// One row per language. The current one is plain text, the other one is a link to the same page in that language
// (the page's own URL, with its own slug: see EN_SLUGS in lib/i18n.js), so a click never lands on the home page.
function Row({ code, name, current, route, className, compact }) {
  // compact (mobile): the code is what shows, the full name stays for screen readers
  const inner = (
    <>
      <Flag code={code} />
      {compact ? (
        <>
          <span aria-hidden="true">{code.toUpperCase()}</span>
          <span className={styles.sr}>{name}</span>
        </>
      ) : (
        <span>{name}</span>
      )}
      {current ? (
        <i className={styles.check} aria-hidden="true">
          ✓
        </i>
      ) : null}
    </>
  );
  return (
    <li>
      {current ? (
        <span className={`${styles.item} ${className || ""}`} aria-current="true" lang={code}>
          {inner}
        </span>
      ) : (
        <Link
          href={localize(code, route)}
          hrefLang={code}
          lang={code}
          data-track="lang-switch"
          data-track-to={code}
          className={`${styles.item} ${className || ""}`}
        >
          {inner}
        </Link>
      )}
    </li>
  );
}

// variant "dropdown": the bar of the desktop menu (flag + code + arrow, the list opens on hover, focus or tap)
// variant "list": both languages in view at once, for the full-screen mobile menu
export default function LangSwitch({ variant = "dropdown", className }) {
  const { lang, route } = useLang();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => rootRef.current && !rootRef.current.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const name = LANGS.find((l) => l.code === lang).name;

  if (variant === "list") {
    return (
      <ul className={`${styles.inline} ${className || ""}`} aria-label={label(lang, name)}>
        {LANGS.map((l) => (
          <Row key={l.code} code={l.code} name={l.name} current={l.code === lang} route={route} compact />
        ))}
      </ul>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`${styles.switch} ${className || ""}`}
      data-open={open}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        className={styles.cur}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={label(lang, name)}
        onClick={() => setOpen((o) => !o)}
      >
        <Flag code={lang} />
        <span>{lang}</span>
        <svg className={styles.chev} viewBox="0 0 12 8" aria-hidden="true" focusable="false">
          <path d="M1 1.5 6 6.5l5-5" />
        </svg>
      </button>
      <ul className={styles.list}>
        {LANGS.map((l) => (
          <Row key={l.code} code={l.code} name={l.name} current={l.code === lang} route={route} />
        ))}
      </ul>
    </div>
  );
}
