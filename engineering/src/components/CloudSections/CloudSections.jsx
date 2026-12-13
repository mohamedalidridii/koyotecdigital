"use client";

import styles from "./CloudSections.module.css";

import Link from "next/link";

import Copy from "@/components/Copy";
import SectionHeader from "@/components/SectionHeader";
import CloudDiagram from "@/components/CloudDiagrams";
import RichText from "@/components/RichText";

import { useLang } from "@/lib/useLang";
import { asset } from "@/lib/i18n";
import { CLOUD_PAGES } from "@/lib/cloudPages";

// The body of a cloud page, section by section. Every block is plain, readable text first; the diagrams
// and dithered images support it. Copy comes from content/cloud.{fr,en}.js.

function Head({ header }) {
  return (
    <Copy variant="flicker">
      <SectionHeader bullet left={header[0]} right={header[1]} />
    </Copy>
  );
}

// explanation (01) and market (03) share the same shape: a title, short paragraphs, an optional diagram
export function Explainer({ block, diagrams, flip = false }) {
  return (
    <section className={styles.section}>
      <Head header={block.header} />
      <div className={`container ${styles.explainer}${flip ? ` ${styles.flip}` : ""}${block.diagram ? "" : ` ${styles.solo}`}`}>
        <div className={styles.prose}>
          <Copy>
            <h2 className={styles.h2}>{block.title}</h2>
          </Copy>
          {block.paras.map((p) => (
            <p key={p.slice(0, 32)} className={styles.para}>
              <RichText text={p} />
            </p>
          ))}
        </div>
        {block.diagram ? (
          <div className={styles.diagram}>
            <CloudDiagram type={block.diagram} d={diagrams[block.diagram]} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Services({ block }) {
  const { href } = useLang();
  return (
    <section className={`${styles.section} ${styles.dark}`}>
      <Head header={block.header} />
      <div className={`container ${styles.body}`}>
        <Copy>
          <h2 className={`${styles.h2} ${styles.wide}`}>{block.title}</h2>
        </Copy>
        <ol className={styles.services}>
          {block.items.map((item, i) => (
            <li key={item.title}>
              <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.h3}>{item.title}</h3>
              <p>{item.copy}</p>
              {item.link ? (
                <Link href={href(item.link.route)} className={styles.serviceLink} data-track="cost-more" data-track-place="audit-page-cloud">
                  {item.link.label} <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </li>
          ))}
        </ol>
        {block.tools ? (
          <div className={styles.tools}>
            <p className={`mono sm ${styles.toolsLabel}`}>{block.tools.label}</p>
            <ul className={styles.toolList}>
              {block.tools.items.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// `block` replaces the cloud audit steps on pages that work differently (the managed-services pages)
export function Process({ block }) {
  const { t } = useLang();
  const c = block || t.cloud.common;
  return (
    <section className={styles.section}>
      <Head header={c.processHeader} />
      <div className="container">
        <div className={styles.processIntro}>
          <Copy>
            <h2 className={styles.h2}>{c.processTitle}</h2>
          </Copy>
          <p className={styles.para}>{c.processCopy}</p>
        </div>
        <ol className={styles.process}>
          {c.process.map((step, i) => (
            <li key={step.title}>
              <span className={styles.bigNo}>{i + 1}</span>
              <h3 className={styles.h3}>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Freelance, IT firm or nearshore team, side by side on the points that matter for an AWS project (LIFT: the value
// proposition against the alternatives, and anxiety). A real table, so it reads as a table to search engines and
// screen readers; the ARIA roles keep that meaning when the CSS stacks the rows on phones.
export function Compare({ block }) {
  const last = block.columns.length - 1;
  return (
    <section className={styles.section}>
      <Head header={block.header} />
      <div className={`container ${styles.body}`}>
        <Copy>
          <h2 className={`${styles.h2} ${styles.wide}`}>{block.title}</h2>
        </Copy>
        <p className={styles.para}>{block.intro}</p>
        <table className={styles.compare} role="table">
          <caption className="sr-only">{block.caption}</caption>
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">
                <span className="sr-only">{block.criterion}</span>
              </th>
              {block.columns.map((col, i) => (
                <th key={col} scope="col" role="columnheader" className={i === last ? styles.us : undefined}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {block.rows.map((row) => (
              <tr key={row.label} role="row">
                <th scope="row" role="rowheader">
                  {row.label}
                </th>
                {row.cells.map((cell, i) => (
                  <td key={block.columns[i]} role="cell" data-label={block.columns[i]} className={i === last ? styles.us : undefined}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.note}>{block.note}</p>
      </div>
    </section>
  );
}

// The price question, answered without our audit price (announced after a first call: the founder's choice):
// how we bill, in three modes, plus an optional, sourced market reference to help the reader get their bearings.
// Remove `market` from the content and the card disappears.
export function Pricing({ block }) {
  const m = block.market;
  return (
    <section className={styles.section}>
      <Head header={block.header} />
      <div className={`container ${styles.explainer}${m ? "" : ` ${styles.solo}`}`}>
        <div className={styles.prose}>
          <Copy>
            <h2 className={styles.h2}>{block.title}</h2>
          </Copy>
          {block.paras.map((p) => (
            <p key={p.slice(0, 32)} className={styles.para}>
              <RichText text={p} />
            </p>
          ))}
        </div>
        {m ? (
          <aside className={styles.marketCard} aria-label={m.title}>
            <p className={`mono ${styles.marketTitle}`}>{m.title}</p>
            <p className={styles.marketSub}>{m.subtitle}</p>
            <dl className={styles.rates} aria-label={m.caption}>
              {m.rows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className={`mono sm ${styles.source}`}>
              {m.source}{" "}
              <a href={m.url} target="_blank" rel="noopener noreferrer">
                {m.sourceLabel}
              </a>
              . {m.date}
            </p>
          </aside>
        ) : null}
      </div>
      <div className={`container ${styles.modelsWrap}`}>
        <p className={`mono ${styles.linksTitle}`}>{block.modelsTitle}</p>
        <ul className={styles.models}>
          {block.models.map((model) => (
            <li key={model.title}>
              <h3 className={styles.h3}>{model.title}</h3>
              <p>{model.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Six questions to put to any AWS consultant, each with how we answer (LIFT anxiety: the objections are answered
// where buyers look for them; the access and data commitments used to sit only in the FAQ).
export function Checklist({ block }) {
  return (
    <section className={styles.section}>
      <Head header={block.header} />
      <div className={`container ${styles.body}`}>
        <Copy>
          <h2 className={`${styles.h2} ${styles.wide}`}>{block.title}</h2>
        </Copy>
        <ol className={styles.checks}>
          {block.items.map((item, i) => (
            <li key={item.question}>
              <span className={styles.checkNo}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.h3}>{item.question}</h3>
              <p>{item.good}</p>
              <p className={styles.checkUs}>
                <strong>{block.usLabel}</strong> {item.us}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Proof() {
  const { t, href } = useLang();
  const c = t.cloud.common;
  return (
    <section className={styles.section}>
      <Head header={c.proofHeader} />
      <div className={`container ${styles.body}`}>
        <Copy>
          <h2 className={`${styles.h2} ${styles.wide}`}>{c.proofTitle}</h2>
        </Copy>
        <dl className={styles.stats}>
          {c.proofStats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className={`mono ${styles.linksTitle}`}>{c.proofLinksTitle}</p>
        <div className={styles.links}>
          {c.proofLinks.map((l) => (
            <Link key={l.route} href={href(l.route)} className={styles.linkCard}>
              <span className={styles.linkTitle}>{l.label}</span>
              <span className={styles.linkCopy}>{l.copy}</span>
              <span className={styles.linkArrow} aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
        <p className={`mono sm ${styles.partner}`}>{c.partner}</p>
      </div>
    </section>
  );
}

// a short, simple introduction of the founder: one photo, who he is, four facts, a link to his page
export function Founder() {
  const { t, href } = useLang();
  const f = t.cloud.common.founder;
  return (
    <section className={`${styles.section} ${styles.founder}`}>
      <Head header={f.header} />
      <div className={`container ${styles.founderCard}`}>
        <div className={styles.founderPhoto}>
          <img src={asset("/images/founder/pyfac-stage.webp")} alt={f.portraitAlt} className={`${styles.photo} ${styles.photoStage}`} width="1439" height="838" loading="lazy" />
        </div>
        <div className={styles.founderText}>
          <p className={`mono ${styles.kicker}`}>
            <i aria-hidden="true" />
            {f.role}
          </p>
          <h2 className={styles.founderName}>{f.name}</h2>
          <p className={styles.para}>{f.bio}</p>
          <ul className={styles.facts}>
            {f.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <Link href={href("/medalydridi")} className={styles.founderLink} data-track="cloud-founder" data-track-place="engineering">
            {f.link} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Related({ pageKey }) {
  const { t } = useLang();
  const c = t.cloud.common;
  const cards = CLOUD_PAGES.filter((p) => p.key !== pageKey).map((p) => {
    const page = t.cloud.pages[p.key];
    return { route: p.route, kicker: page.kicker, title: page.title, sub: page.subtitle };
  });
  return <RelatedLinks header={c.relatedHeader} title={c.relatedTitle} cards={cards} />;
}

// a grid of links to sibling pages: cards = [{ route, kicker, title, sub }]
export function RelatedLinks({ header, title, cards }) {
  const { href } = useLang();
  return (
    <section className={styles.section}>
      <Head header={header} />
      <div className={`container ${styles.body}`}>
        <h2 className={`${styles.h2} ${styles.small}`}>{title}</h2>
        <div className={styles.related}>
          {cards.map((card) => (
            <Link key={card.route} href={href(card.route)} className={styles.relatedCard}>
              <span className="mono">{card.kicker}</span>
              <span className={styles.relatedTitle}>{card.title}</span>
              <span className={styles.relatedSub}>{card.sub}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
