import PageHeader from "@/components/PageHeader";
import ResearchStatement from "@/components/ResearchStatement";
import AuditTimeline from "@/components/AuditTimeline";
import FAQ from "@/components/FAQ";
import ContactBanner from "@/components/ContactBanner";
import CloudCallout from "@/components/CloudCallout";
import AuditCta from "@/components/AuditCta";
import NearshoreTeam from "@/components/NearshoreTeam";
import TrustRow from "@/components/TrustRow";
import JsonLd from "@/components/JsonLd";

import { DICTS, localize } from "@/lib/i18n";
import { serviceSchema } from "@/lib/schema";
import { CONTACT } from "@/content/shared";

const ROUTE = "/nearshore";

// The 2-week audit offer (the money page): value, action, reassurance, proof and the plain facts in the first
// screen, the steps as a timeline beside it, then the spec sheet and the steps in full (the offer), then the team
// side of nearshore DevOps (engagement models, shared hours, data), FAQ and contact.
export default function NearshorePage({ lang }) {
  const t = DICTS[lang];
  const page = t.pages.nearshore;
  // the H1 as one line of text: the Service and the last breadcrumb carry the same name
  const name = `${page.title} ${page.subtitle}`;
  const schema = serviceSchema({
    lang,
    route: ROUTE,
    name,
    serviceType: "Nearshore DevOps and cloud audit",
    description: t.meta.descriptions.nearshore,
    areaServed: ["Europe", "Middle East", "Asia", "Africa"],
    crumbs: [
      { name: "Koyotec Engineering", route: "/" },
      { name, route: ROUTE },
    ],
  });
  // the offer's action in the first screen on a phone too
  const cta = { href: localize(lang, "/contact/?need=devops-audit#project-form"), label: t.auditCta.cta, event: "eng-audit-cta", place: "nearshore-header" };
  const wa = {
    href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.auditCta.waText)}`,
    label: t.auditCta.wa,
    event: "whatsapp",
    place: "engineering-nearshore-header",
    external: true,
  };
  const proof = t.nearshoreStatement.stats.map((s) => `${s.value} · ${s.label}`);
  return (
    <>
      <JsonLd data={schema} />
      <PageHeader
        {...page}
        cta={cta}
        secondary={wa}
        reassure={t.auditCta.note}
        trust={<TrustRow />}
        proof={proof}
        aside={<AuditTimeline tone="red" />}
        compact
      />

      <AuditCta place="nearshore-top" />

      <section data-umami-section="auditSteps" style={{ background: "var(--base-200)", padding: "clamp(3rem, 7vw, 6rem) 0" }}>
        <div className="container">
          <AuditTimeline variant="full" />
        </div>
      </section>

      <AuditCta place="nearshore-steps" compact />

      <ResearchStatement k="nearshoreStatement" />

      <NearshoreTeam />

      <CloudCallout />

      <FAQ k="nearshoreFaq" />

      <ContactBanner />
    </>
  );
}
