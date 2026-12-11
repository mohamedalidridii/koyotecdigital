"use client";

import styles from "./NatArticle.module.css";
import bylineStyles from "@/components/TrendsArticle/TrendsArticle.module.css";

import { useMemo } from "react";
import Link from "next/link";

import Copy from "@/components/Copy";
import SectionHeader from "@/components/SectionHeader";

import { useLang } from "@/lib/useLang";
import { PRICES, REGIONS, HOURS_PER_MONTH, NAT_INSTANCE_DISK_GB, NAT_PRICES_CHECKED, natInstanceCosts } from "@/content/cloudPrices";

// The NAT Gateway vs NAT instance guide. Text comes from content/natInstance.{fr,en}.js; every figure is
// computed here from content/cloudPrices.js, so a price update changes the article and the calculator together.

const EXAMPLE = { region: "eu-west-3", zones: 3, gb: 500 };
const ACCOUNT_STEPS = [1, 10, 30];
const ACCOUNT_REGIONS = ["eu-west-3", "eu-central-1", "me-central-1"];
const AUTHOR = "Mohamed Ali Dridi";
const COMPARISON_URL = "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-comparison.html";

const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));

function Table({ cols, rows, strongLast = false }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>{cols.map((c, i) => <th key={c || i} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r[0]} className={strongLast && i === rows.length - 1 ? styles.total : undefined}>
              {r.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ id, title, children }) {
  return (
    <div id={id} className={styles.block}>
      <Copy>
        <h2 className={styles.h2}>{title}</h2>
      </Copy>
      {children}
    </div>
  );
}

export default function NatArticle() {
  const { t, lang, href } = useLang();
  const a = t.natInstance;
  const s = a.sections;
  const label = (id) => REGIONS.find((r) => r.id === id).label[lang];

  const money = useMemo(() => {
    const loc = lang === "fr" ? "fr-FR" : "en-US";
    const two = new Intl.NumberFormat(loc, { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const whole = new Intl.NumberFormat(loc, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
    const rate = new Intl.NumberFormat(loc, { style: "currency", currency: "USD", minimumFractionDigits: 3, maximumFractionDigits: 4 });
    return { two: (n) => two.format(n), whole: (n) => whole.format(Math.round(n)), rate: (n) => rate.format(n) };
  }, [lang]);

  const h = HOURS_PER_MONTH;
  const gbUnit = lang === "fr" ? "Go" : "GB";
  const z = EXAMPLE.zones;

  const todayRows = REGIONS.map((r) => {
    const p = PRICES[r.id];
    return [label(r.id), money.rate(p.natHour), money.rate(p.natGb), money.two(natInstanceCosts(p, { zones: z, gb: 0 }).gateways)];
  });
  const instanceRows = REGIONS.map((r) => {
    const p = PRICES[r.id];
    return [label(r.id), money.rate(p.nanoHour), money.two(natInstanceCosts(p, { zones: z, gb: 0 }).box)];
  });

  const p = PRICES[EXAMPLE.region];
  const ex = natInstanceCosts(p, { zones: z, gb: EXAMPLE.gb });
  const r = s.example.rows;
  const exampleRows = [
    [r.hours, `${z} × ${money.rate(p.natHour)} × ${h} h = ${money.two(z * p.natHour * h)}`, `${money.rate(p.nanoHour)} × ${h} h = ${money.two(p.nanoHour * h)}`],
    [r.ipv4, `${z} × ${money.rate(p.ipv4Hour)} × ${h} h = ${money.two(z * p.ipv4Hour * h)}`, `${money.rate(p.ipv4Hour)} × ${h} h = ${money.two(p.ipv4Hour * h)}`],
    [r.disk, s.example.na, `${NAT_INSTANCE_DISK_GB} ${gbUnit} × ${money.rate(p.gp3Gb)} = ${money.two(NAT_INSTANCE_DISK_GB * p.gp3Gb)}`],
    [r.traffic, `${EXAMPLE.gb} ${gbUnit} × ${money.rate(p.natGb)} = ${money.two(EXAMPLE.gb * p.natGb)}`, `${z - 1}/${z} × ${EXAMPLE.gb} ${gbUnit} × ${money.rate(p.interAz * 2)} = ${money.two(ex.crossAz)}`],
    [r.total, money.two(ex.gateways), money.two(ex.best)],
  ];
  const savedMonth = ex.gateways - ex.best;

  const yearly = (id, accounts) => {
    const c = natInstanceCosts(PRICES[id], { zones: z, gb: EXAMPLE.gb });
    return accounts * (c.gateways - c.best) * 12;
  };
  const accountRows = ACCOUNT_STEPS.map((n) => [String(n), ...ACCOUNT_REGIONS.map((id) => money.whole(yearly(id, n)))]);
  const vars = { region: label(EXAMPLE.region), gb: EXAMPLE.gb, zones: z };

  // one plain pricing sentence, N. Virginia and Paris
  const us = PRICES["us-east-1"];
  const rates = fill(s.today.rates, {
    us: label("us-east-1"), usHour: money.rate(us.natHour), usGb: money.rate(us.natGb),
    paris: label("eu-west-3"), parisHour: money.rate(p.natHour), parisGb: money.rate(p.natGb),
  });
  // Regional NAT Gateway configured in z zones: same hourly and per-GB rates as zonal (hourly fees only, no IPv4)
  const regionalCost = fill(s.regional.cost, {
    region: label(EXAMPLE.region), zones: z, rate: money.rate(p.natHour), h,
    hours: money.two(z * p.natHour * h), gb: money.rate(p.natGb), box: money.two(ex.box),
  });
  const checkedRaw = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${NAT_PRICES_CHECKED}T00:00:00Z`));
  // French ordinal for the first of the month: "1er déc. 2026"
  const checked = lang === "fr" ? checkedRaw.replace(/^1 /, "1er ") : checkedRaw;

  return (
    <article className={styles.article} data-umami-section="nat-article">
      <Copy variant="flicker">
        <SectionHeader bullet left={a.header[0]} right={a.header[1]} />
      </Copy>
      <div className={`container ${styles.body}`}>
        <Copy>
          <p className={styles.lede}>{a.title}</p>
        </Copy>
        <p className={`mono sm ${bylineStyles.byline}`}>
          {a.byline.by}{" "}
          <Link href={href("/medalydridi")} className={bylineStyles.bylineName}>
            {AUTHOR}
          </Link>
          {" · "}{fill(a.byline.checked, { date: checked })}
        </p>
        {a.intro.map((x) => <p key={x.slice(0, 32)} className={styles.para}>{x}</p>)}

        <Block id="short-answer" title={s.short.title}>
          {s.short.paras.map((x) => <p key={x.slice(0, 32)} className={styles.para}>{x}</p>)}
        </Block>

        <Block id="comparison" title={s.glance.title}>
          <Table cols={s.glance.cols} rows={s.glance.rows} />
          <p className={styles.para}>
            <a href={COMPARISON_URL} target="_blank" rel="noreferrer">{s.glance.source}</a>
          </p>
        </Block>

        <Block id="pricing" title={s.today.title}>
          {s.today.paras.map((x) => <p key={x.slice(0, 32)} className={styles.para}>{x}</p>)}
          <p className={styles.para}>{rates}</p>
          <Table cols={s.today.cols} rows={todayRows} />
        </Block>

        <Block title={s.instance.title}>
          <Table cols={s.instance.cols} rows={instanceRows} />
          {s.instance.paras.map((x) => <p key={x.slice(0, 32)} className={styles.para}>{x}</p>)}
        </Block>

        <Block title={fill(s.example.title, vars)}>
          <Table cols={s.example.cols.map((c) => fill(c, vars))} rows={exampleRows} strongLast />
          <p className={styles.result}>{fill(s.example.result, { month: money.two(savedMonth), year: money.whole(savedMonth * 12) })}</p>
        </Block>

        <Block title={s.accounts.title}>
          {s.accounts.paras.map((x) => <p key={x.slice(0, 32)} className={styles.para}>{fill(x, vars)}</p>)}
          <Table cols={[s.accounts.colAccounts, ...ACCOUNT_REGIONS.map((id) => `${label(id)}, ${s.accounts.perYear}`)]} rows={accountRows} />
          <p className={styles.para}>{fill(s.accounts.note, { us: money.whole(yearly("us-east-1", 10)) })}</p>
        </Block>

        <Block id="regional-nat-gateway" title={s.regional.title}>
          {s.regional.paras.map((x) => <p key={x.slice(0, 32)} className={styles.para}>{x}</p>)}
          <ul className={styles.list}>{s.regional.items.map((x) => <li key={x.slice(0, 40)}>{x}</li>)}</ul>
          <p className={styles.result}>{regionalCost}</p>
          <p className={styles.para}>{s.regional.note}</p>
        </Block>

        <Block id="fck-nat" title={s.fckNat.title}>
          {s.fckNat.paras.map((x) => <p key={x.slice(0, 32)} className={styles.para}>{x}</p>)}
          <ul className={styles.list}>{s.fckNat.items.map((x) => <li key={x.slice(0, 40)}>{x}</li>)}</ul>
        </Block>

        <Block title={s.fit.title}>
          <ol className={styles.questions}>{s.fit.questions.map((q) => <li key={q}>{q}</li>)}</ol>
          {(s.fit.paras || []).map((x) => <p key={x.slice(0, 32)} className={styles.para}>{x}</p>)}
        </Block>

        <Block title={s.setup.title}>
          <ul className={styles.list}>{s.setup.items.map((x) => <li key={x.slice(0, 40)}>{x}</li>)}</ul>
        </Block>

        <Block title={s.gotchas.title}>
          <ul className={styles.list}>{s.gotchas.items.map((x) => <li key={x.slice(0, 40)}>{x}</li>)}</ul>
        </Block>

        <div className={styles.calcHead}>
          <Copy>
            <h2 className={styles.h2}>{a.calcTitle}</h2>
          </Copy>
          <Link className={styles.back} href={href("/cloud-costs")} data-track="cost-more" data-track-place="nat-back">
            ← {a.backLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
