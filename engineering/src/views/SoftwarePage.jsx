import PageHeader from "@/components/PageHeader";
import TrustRow from "@/components/TrustRow";
import { Explainer, Services, Compare, Process, RelatedLinks } from "@/components/CloudSections";
import FAQ from "@/components/FAQ";
import ContactBanner from "@/components/ContactBanner";
import JsonLd from "@/components/JsonLd";
import MeshGraph from "@/components/MeshGraph";

import { DICTS, localize } from "@/lib/i18n";
import { MANAGED_PAGES, managedRoute } from "@/lib/managedPages";
import { SOFTWARE_PAGES, softwareRoute } from "@/lib/softwarePages";
import { serviceSchema } from "@/lib/schema";
import { CONTACT } from "@/content/shared";
import MESH from "@/content/softwareMesh";

const AREA = ["Europe", "Middle East", "Asia", "Africa", "North America"];
const UPDATED = "2026-12-14";

// A build page (pageKey "software" or "mobile"), in the order a buyer asks: the promise and one action, what is
// built, the signs it is time, whether there is a cheaper way, how it goes, the questions, then what goes with it.
export default function SoftwarePage({ lang, pageKey }) {
  const t = DICTS[lang];
  const { common, pages } = t.software;
  const page = pages[pageKey];
  const route = softwareRoute(pageKey);
  const place = `${pageKey}-hero`;

  const schema = serviceSchema({
    lang,
    route,
    name: page.metaTitle.replace(/ \| Koyotec$/, ""),
    serviceType: page.serviceType,
    description: page.metaDescription,
    areaServed: AREA,
    crumbs: [
      { name: "Koyotec Engineering", route: "/" },
      { name: page.short, route },
    ],
    dateModified: UPDATED,
  });

  const cta = {
    href: localize(lang, `/contact/?need=${pageKey}#project-form`),
    label: common.cta,
    event: "software-cta",
    place,
  };
  const whatsapp = {
    href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(page.whatsappText)}`,
    label: common.whatsapp,
    event: "whatsapp",
    place,
    external: true,
  };

  // the other build page, then what follows a delivery, then what goes with the software
  const other = SOFTWARE_PAGES.find((p) => p.key !== pageKey);
  const apps = MANAGED_PAGES.find((p) => p.key === "applications");
  const cards = [
    { route: other.slug, kicker: pages[other.key].short, title: pages[other.key].title, sub: pages[other.key].card },
    {
      route: managedRoute(apps),
      kicker: t.managed.pages.applications.kicker.split(" · ")[0],
      title: t.managed.pages.applications.short,
      sub: t.managed.pages.applications.card,
    },
    ...common.related,
  ];

  const mesh = MESH[pageKey];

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
        aside={<MeshGraph mesh={mesh[lang]} edges={mesh.edges} />}
        compact
      />
      <Services block={page.services} />
      <Explainer block={page.when} />
      <Compare block={page.compare} />
      <Process block={page.process} />
      <FAQ block={page.faq} />
      <RelatedLinks header={common.relatedHeader} title={common.relatedTitle} cards={cards} />
      <ContactBanner />
    </div>
  );
}
