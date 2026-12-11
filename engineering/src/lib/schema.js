import { localize } from "@/lib/i18n";

export const SITE = "https://www.koyotec.digital/engineering";
export const ORG_ID = `${SITE}/#organization`;
export const pageUrl = (lang, route) => `${SITE}${localize(lang, route)}/`.replace(/\/\/$/, "/");
// the founder is one Person entity for the whole website; his page is the Engineering profile since 11 Dec 2026
// (the former koyotec.digital/medalydridi page now 301s to it). cms/generate.mjs uses the same id.
export const FOUNDER_ID = "https://www.koyotec.digital/engineering/medalydridi/#person";

// Koyotec Engineering, the engineering arm of KOYOTEC (same organisation data as koyotec.digital)
export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: "Koyotec Engineering",
      url: `${SITE}/`,
      logo: "https://www.koyotec.digital/site-icon.png",
      image: "https://www.koyotec.digital/og/koyotec.jpg",
      description:
        "AI, cloud, DevOps, cybersecurity, data and industrial IoT engineering for companies in Europe, the Gulf and Asia, from the first audit to production.",
      email: "contact@koyotec.digital",
      telephone: "+21652405699",
      address: {
        "@type": "PostalAddress",
        streetAddress: "28 Rue Boukhara, Ennasr",
        addressLocality: "Ariana",
        postalCode: "2037",
        addressCountry: "TN",
      },
      areaServed: ["Europe", "Middle East", "Asia", "Africa", "North America"].map((name) => ({ "@type": "Place", name })),
      knowsLanguage: ["en", "fr", "ar"],
      knowsAbout: [
        "Artificial intelligence",
        "Retrieval-augmented generation",
        "Cloud architecture",
        "AWS",
        "Kubernetes",
        "DevOps",
        "Site reliability engineering",
        "Cybersecurity",
        "Business intelligence",
        "Industrial IoT",
        "SCADA",
        "Predictive maintenance",
      ],
      parentOrganization: { "@id": "https://www.koyotec.digital/#organization" },
      founder: { "@id": FOUNDER_ID },
      sameAs: ["https://www.linkedin.com/company/88672837"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "Koyotec Engineering",
      url: `${SITE}/`,
      inLanguage: ["fr", "en"],
      publisher: { "@id": ORG_ID },
    },
  ],
};

// cloud pages (/cloud and its three landing pages): a Service offered by the organisation, written and
// delivered by the founder, plus the breadcrumb trail Engineering > Cloud > page
const CLOUD_AREA = {
  hub: ["Tunisia", "France", "Europe", "Middle East", "Asia"],
  consultantTn: ["Tunisia", "Europe", "Middle East", "Asia"],
  migrationTn: ["Tunisia", "Europe", "Middle East", "Asia"],
  consultantFr: ["France", "Europe", "Middle East", "Asia"],
};
const CLOUD_TYPE = {
  hub: "Cloud engineering",
  consultantTn: "AWS consulting",
  migrationTn: "Cloud migration",
  consultantFr: "Nearshore AWS cloud consulting",
};
// Technical guides (/cloud-costs/nat-instance, /cloud-costs/kubernetes-gpu, /devops-trends-2027):
// TechArticle linked to ORG_ID and FOUNDER_ID + BreadcrumbList (FAQPage is handled by <FAQ />)
export function guideSchema({
  lang,
  route,
  headline,
  description,
  datePublished,
  dateModified,
  about = [],
  crumbs,
}) {
  const url = pageUrl(lang, route);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline,
        description,
        inLanguage: lang,
        url,
        datePublished,
        dateModified,
        author: { "@id": FOUNDER_ID },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": `${SITE}/#website` },
        ...(about.length ? { about } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: pageUrl(lang, c.route),
        })),
      },
    ],
  };
}
export function cloudSchema({ lang, key, route, title, description, dateModified }) {
  const crumbs = [
    { name: "Koyotec Engineering", route: "/" },
    { name: "Cloud", route: "/cloud" },
  ];
  if (route !== "/cloud") crumbs.push({ name: title, route });
  return serviceSchema({ lang, route, name: title, serviceType: CLOUD_TYPE[key], description, areaServed: CLOUD_AREA[key], crumbs, dateModified });
}

// any service page (cloud pages, nearshore audit, AWS cost audit): the Service offered by the organisation, the
// WebPage written by the founder, and its breadcrumb trail; crumbs = [{ name, route }] from the Engineering home down;
// dateModified (ISO date, optional) is added to the WebPage when the page's content states when it was last reworked
export function serviceSchema({ lang, route, name, serviceType, description, areaServed, crumbs, dateModified }) {
  const url = pageUrl(lang, route);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType,
        description,
        url,
        inLanguage: lang,
        provider: { "@id": ORG_ID },
        brand: { "@id": ORG_ID },
        areaServed: areaServed.map((place) => ({ "@type": "Place", name: place })),
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${url}#service` },
        author: { "@id": FOUNDER_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(dateModified ? { dateModified } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: pageUrl(lang, c.route) })),
      },
    ],
  };
}

// founder page of the Engineering site: the ProfilePage of the founder, the only one on the website
export function founderSchema({ lang, title, description, jobTitles, sameAs, knowsAbout = [], talks = [] }) {
  const url = pageUrl(lang, "/medalydridi");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        mainEntity: {
          "@type": "Person",
          "@id": FOUNDER_ID,
          name: "Mohamed Ali Dridi",
          alternateName: ["Med Ali Dridi", "Medaly Dridi"],
          givenName: "Mohamed Ali",
          familyName: "Dridi",
          jobTitle: jobTitles,
          description,
          image: "https://www.koyotec.digital/founder/portrait.webp",
          worksFor: { "@id": ORG_ID },
          homeLocation: { "@type": "Place", name: "Tunis, Tunisia" },
          knowsAbout,
          sameAs,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Koyotec Engineering", item: pageUrl(lang, "/") },
          { "@type": "ListItem", position: 2, name: "Mohamed Ali Dridi", item: url },
        ],
      },
      // past talks: CreativeWork, not Event (Google's event markup is for pages about one bookable event)
      ...talks.map((talk) => ({
        "@type": "CreativeWork",
        name: talk.title,
        description: talk.event,
        creator: { "@id": FOUNDER_ID },
        ...(talk.iso ? { dateCreated: talk.iso } : {}),
        ...(talk.href ? { url: talk.href } : {}),
      })),
    ],
  };
}
