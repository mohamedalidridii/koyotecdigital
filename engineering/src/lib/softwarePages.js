// The custom-software and mobile-app pages. Copy lives in content/software.{fr,en}.js. `slug` is the French
// route, `en` the English one (i18n.js turns the pairs into EN_SLUGS). When the pages are published,
// cms/generate.mjs needs the same pairs for the sitemap, llms.txt and the agency Services menu.
export const SOFTWARE_PAGES = [
  { key: "software", slug: "/logiciel-sur-mesure", en: "/custom-software-development" },
  { key: "mobile", slug: "/application-mobile", en: "/mobile-app-development" },
];

export const softwareRoute = (key) => SOFTWARE_PAGES.find((p) => p.key === key).slug;
