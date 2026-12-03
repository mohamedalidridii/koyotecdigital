"use client";

import styles from "./TrustRow.module.css";

import Link from "next/link";

import { useLang } from "@/lib/useLang";

// Proof next to the main action (LIFT anxiety): the partner tier, our track record and where KOYOTEC clients are,
// then one line on the founder with a link to his page. Facts only (t.trustRow): no logos, no results, no tiers
// beyond "Registered". Takes the text colour of the block it sits in.
export default function TrustRow({ className = "" }) {
  const { t, href } = useLang();
  const c = t.trustRow;
  return (
    <div className={`${styles.trust}${className ? ` ${className}` : ""}`}>
      <ul className={`mono sm ${styles.items}`} aria-label={c.label}>
        {c.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className={styles.founder}>
        {c.founder}{" "}
        <Link href={href("/medalydridi")} className={styles.link}>
          {c.founderLink}&nbsp;<span aria-hidden="true">→</span>
        </Link>
      </p>
    </div>
  );
}
