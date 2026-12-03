import PageHeader from "@/components/PageHeader";
import CostAudit, { AuditFacts } from "@/components/CostAudit";
import TrustRow from "@/components/TrustRow";
import FAQ from "@/components/FAQ";
import ContactBanner from "@/components/ContactBanner";
import JsonLd from "@/components/JsonLd";

import { DICTS, localize } from "@/lib/i18n";
import { serviceSchema } from "@/lib/schema";
import { COST_AUDIT_ROUTE, COST_AUDIT_FORM } from "@/lib/offers";
import { CLOUD_COSTS } from "@/content/cloudCosts";

// the same places as the organisation's own areaServed
const AREA = ["Europe", "Middle East", "Asia", "Africa", "North America"];

// The AWS cost optimization audit, on its own page: the search words in the title and the H1, the offer at a glance
// beside the one action (the form with "Cloud cost audit" chosen), proof, then what the audit covers, how it compares
// with AWS's own tools and an automated scan, the cost scenarios as worked examples, the FAQ and contact.
export default function CostAuditPage({ lang }) {
  const t = DICTS[lang];
  const page = t.pages["cloud-costs/aws-cost-audit"];
  const c = t.costAudit;
  const name = `${page.title} ${page.subtitle}`;
  const hub = t.nav.find((l) => l.route === "/cloud-costs")?.label || "Cloud costs";
  const schema = serviceSchema({
    lang,
    route: COST_AUDIT_ROUTE,
    name,
    serviceType: "AWS cost optimization audit",
    description: t.meta.descriptions["cloud-costs/aws-cost-audit"],
    areaServed: AREA,
    crumbs: [
      { name: "Koyotec Engineering", route: "/" },
      { name: hub, route: "/cloud-costs" },
      { name, route: COST_AUDIT_ROUTE },
    ],
  });
  const cta = { href: localize(lang, COST_AUDIT_FORM), label: CLOUD_COSTS[lang].stickyCta, event: "cost-audit-cta", place: "audit-page-hero" };
  const examples = { href: localize(lang, "/cloud-costs"), label: c.secondary, event: "cost-more", place: "audit-page-hero" };

  return (
    <>
      <JsonLd data={schema} />
      <PageHeader
        {...page}
        kicker={c.kicker}
        cta={cta}
        secondary={examples}
        reassure={t.auditCta.note}
        trust={<TrustRow />}
        aside={<AuditFacts />}
        compact
      />

      <CostAudit />

      <FAQ k="costAuditFaq" />

      <ContactBanner />
    </>
  );
}
