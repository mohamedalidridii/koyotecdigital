import PageHeader from "@/components/PageHeader";
import NatArticle from "@/components/NatArticle";
import CloudCosts from "@/components/CloudCosts";
import FAQ from "@/components/FAQ";
import ContactBanner from "@/components/ContactBanner";
import JsonLd from "@/components/JsonLd";

import { DICTS, localize } from "@/lib/i18n";
import { CLOUD_COSTS } from "@/content/cloudCosts";
import { guideSchema } from "@/lib/schema";
import { NAT_PRICES_CHECKED } from "@/content/cloudPrices";

const ROUTE = "/cloud-costs/nat-instance";
const PUBLISHED = "2026-11-22";

export default function NatInstancePage({ lang }) {
  const t = DICTS[lang];
  const page = t.pages["cloud-costs/nat-instance"];
  const schema = guideSchema({
    lang,
    route: ROUTE,
    headline: t.meta.pages["cloud-costs/nat-instance"],
    description: t.natInstance.articleDescription,
    datePublished: PUBLISHED,
    dateModified: NAT_PRICES_CHECKED,
    about: ["Amazon VPC", "NAT Gateway", "fck-nat", "AWS cost optimization"],
    crumbs: [
      { name: "Koyotec Engineering", route: "/" },
      { name: CLOUD_COSTS[lang].kicker, route: "/cloud-costs" },
      { name: page.title, route: ROUTE },
    ],
  });

  return (
    <>
      <JsonLd data={schema} />
      <PageHeader
        {...page}
        kicker={CLOUD_COSTS[lang].kicker}
        cta={{ href: localize(lang, "/contact/?need=audit#project-form"), label: CLOUD_COSTS[lang].stickyCta, event: "cost-audit-cta", place: "nat-hero" }}
        reassure={t.auditCta.note}
        compact
      />

      <NatArticle />

      <CloudCosts only="nat-instance" />

      <FAQ k="natFaq" />

      <ContactBanner />
    </>
  );
}