import PageHeader from "@/components/PageHeader";
import TrustRow from "@/components/TrustRow";
import { Explainer, Services, Process, Founder, RelatedLinks } from "@/components/CloudSections";
import FAQ from "@/components/FAQ";
import ContactBanner from "@/components/ContactBanner";
import JsonLd from "@/components/JsonLd";
import MeshGraph from "@/components/MeshGraph";

import { DICTS, localize } from "@/lib/i18n";
import { MANAGED_BASE, MANAGED_PAGES, managedRoute } from "@/lib/managedPages";
import { serviceSchema } from "@/lib/schema";
import { CONTACT } from "@/content/shared";
import MESH from "@/content/managedMesh";

const AREA = ["Europe", "Middle East", "Asia", "Africa", "North America"];
const UPDATED = "2026-12-13";

// The infogérance pages: the hub (pageKey "hub") and one page per service. Each follows the same order: the
// promise and one action, what is included, the signs it is time, how the takeover goes, the questions, then
// the other offers. Website and shop pages start from a site review, the others from the free audit.
export default function ManagedPage({ lang, pageKey }) {
  const t = DICTS[lang];
  const m = t.managed;
  const common = m.common;
  const entry = MANAGED_PAGES.find((p) => p.key === pageKey);
  const page = entry ? m.pages[pageKey] : m.hub;
  const route = entry ? managedRoute(entry) : MANAGED_BASE;
  const name = page.metaTitle.replace(/ \| Koyotec$/, "");
  const place = `managed-${pageKey}-hero`;

  const crumbs = [
    { name: "Koyotec Engineering", route: "/" },
    { name: common.hubName, route: MANAGED_BASE },
  ];
  if (entry) crumbs.push({ name: page.short, route });
  const schema = serviceSchema({ lang, route, name, serviceType: common.hubName, description: page.metaDescription, areaServed: AREA, crumbs, dateModified: page.updated || UPDATED });

  const cta = {
    href: localize(lang, "/contact/?need=infogerance#project-form"),
    label: entry?.web ? common.ctaWeb : common.cta,
    event: "managed-cta",
    place,
  };
  const whatsapp = {
    href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(common.whatsappText)}`,
    label: common.whatsapp,
    event: "whatsapp",
    place,
    external: true,
  };

  const mesh = MESH[pageKey];

  // one card per other offer; the anchor text is the search phrase of the page it leads to
  const cards = MANAGED_PAGES.filter((p) => p.key !== pageKey).map((p) => ({
    route: managedRoute(p),
    kicker: m.pages[p.key].kicker.split(" · ")[0],
    title: m.pages[p.key].short,
    sub: m.pages[p.key].card,
  }));

  return (
    <div data-theme="white">
      <JsonLd data={schema} />
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        description={page.lead}
        kicker={page.kicker}
        cta={cta}
        secondary={whatsapp}
        reassure={common.reassure}
        trust={<TrustRow />}
        aside={<MeshGraph mesh={mesh[lang]} edges={mesh.edges} routes={entry ? null : MANAGED_PAGES.map(managedRoute)} />}
        compact
      />
      {entry ? null : <RelatedLinks header={page.servicesHeader} title={page.servicesTitle} cards={cards} />}
      {entry ? null : <Explainer block={page.explain} />}
      <Services block={{ header: common.includedHeader, ...page.services, tools: toolsOf(page, lang) }} />
      {entry ? <Explainer block={{ header: common.whenHeader, ...page.when }} /> : null}
      {page.extra ? <Explainer block={page.extra} /> : null}
      <Process block={entry?.web ? common.processWeb : common.processAudit} />
      {entry ? null : <Founder />}
      <FAQ block={page.faq} />
      {entry ? <RelatedLinks header={common.relatedHeader} title={common.relatedTitle} cards={cards} /> : null}
      <ContactBanner />
    </div>
  );
}

// the hub states its own tools block; a service page lists bare tool names
function toolsOf(page, lang) {
  const tools = page.services.tools;
  if (!tools) return null;
  return Array.isArray(tools) ? { label: lang === "en" ? "Tools" : "Outils", items: tools } : tools;
}
