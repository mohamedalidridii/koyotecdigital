"use client";

import styles from "./CostAudit.module.css";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import Copy from "@/components/Copy";
import SectionHeader from "@/components/SectionHeader";

import { useLang } from "@/lib/useLang";
import { CLOUD_COSTS } from "@/content/cloudCosts";
import { COST_AUDIT_FORM } from "@/lib/offers";

// The AWS cost audit page body: the offer (what we review, what you receive, how access works, what we do not
// promise), a plain comparison with AWS's own tools and an automated scan, and the cost scenarios as worked examples.
// Copy: t.costAudit (content/costAudit.{fr,en}.js); the examples and the closing call to action reuse the cost pages.

function Head({ header }) {
  return (
    <Copy variant="flicker">
      <SectionHeader bullet left={header[0]} right={header[1]} />
    </Copy>
  );
}

// the audit at a glance, in the hero's own column
export function AuditFacts() {
  const { t } = useLang();
  const f = t.costAudit.facts;
  return (
    <div className={styles.facts}>
      <p className="mono sm">{f.title}</p>
      <dl>
        {f.items.map(([label, value]) => (
          <div key={label}>
            <dt className="mono sm">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function CostAudit() {
  const { t, lang, href } = useLang();
  const c = t.costAudit;
  const cmp = c.compare;
  const costs = CLOUD_COSTS[lang];
  const gpu = t.pages["cloud-costs/kubernetes-gpu"];
  // the five scenarios of the cost hub (the NAT one has its own guide), then the GPU guide
  const examples = [
    ...costs.scenarios.map((s) => ({ id: s.id, title: s.title, to: s.page || `/cloud-costs/#${s.id}` })),
    { id: "kubernetes-gpu", title: `${gpu.title}${lang === "fr" ? " : " : ": "}${gpu.subtitle}`, to: "/cloud-costs/kubernetes-gpu" },
  ];

  return (
    <>
      <section className={styles.section} data-umami-section="cost-audit-offer">
        <Head header={c.header} />
        <div className={`container ${styles.body}`}>
          <Copy>
            <h2 className={styles.h2}>{c.title}</h2>
          </Copy>
          <div className={styles.blocks}>
            {c.blocks.map((b, i) => (
              <div key={b.title} className={styles.block}>
                <span className={`mono sm ${styles.no}`} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.h3}>{b.title}</h3>
                {b.paras.map((p) => (
                  <p key={p.slice(0, 32)} className={styles.para}>
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.paper}`} data-umami-section="cost-audit-compare">
        <Head header={cmp.header} />
        <div className={`container ${styles.body}`}>
          <Copy>
            <h2 className={styles.h2}>{cmp.title}</h2>
          </Copy>
          <p className={styles.lead}>{cmp.intro}</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {cmp.cols.map((col, i) => (
                    <th key={col || "criterion"} scope="col" className={i === cmp.cols.length - 1 ? styles.ours : undefined}>
                      {col ? <span className={styles.colName}>{col}</span> : <span className="sr-only">{cmp.corner}</span>}
                      {cmp.colNotes[i] ? <span className={styles.colNote}>{cmp.colNotes[i]}</span> : null}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cmp.rows.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((cell, j) => (
                      <td key={cmp.cols[j + 1]} data-label={cmp.cols[j + 1]} className={j === cells.length - 1 ? styles.ours : undefined}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>{cmp.note}</p>
          <div className={styles.sources}>
            <p className="mono sm">{cmp.sourcesTitle}</p>
            <ul>
              {cmp.sources.map(([label, url]) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section} data-umami-section="cost-audit-examples">
        <Head header={c.examples.header} />
        <div className={`container ${styles.body}`}>
          <Copy>
            <h2 className={styles.h2}>{c.examples.title}</h2>
          </Copy>
          <p className={styles.lead}>{c.examples.intro}</p>
          <ol className={styles.examples}>
            {examples.map((e, i) => (
              <li key={e.id}>
                <Link href={href(e.to)} data-track="cost-more" data-track-place={`audit-page-${e.id}`}>
                  <span className="mono sm">{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.exampleTitle}>{e.title}</span>
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>

          <div className={styles.cta}>
            <h3>{costs.ctaTitle}</h3>
            <p className={styles.ctaCopy}>{costs.ctaCopy}</p>
            <Link className={styles.ctaButton} href={href(COST_AUDIT_FORM)} data-track="cost-audit-cta" data-track-place="audit-page-bottom">
              <span>{costs.stickyCta}</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
            <p className="mono sm">{t.auditCta.note}</p>
          </div>
        </div>
      </section>
    </>
  );
}
