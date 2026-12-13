// The infogérance (managed services) pages: a hub and one page per service we run month to month.
// Copy lives in content/managed.{fr,en}.js. `slug` is the French URL, `en` the English one (i18n.js turns the
// pair into EN_SLUGS; cms/generate.mjs repeats the list for the sitemap). `web` pages start from a site review
// instead of the free audit.
export const MANAGED_BASE = "/infogerance";
export const MANAGED_BASE_EN = "/managed-services";

export const MANAGED_PAGES = [
  { key: "cloud", slug: "cloud", en: "cloud" },
  { key: "devops", slug: "devops-kubernetes", en: "devops-kubernetes" },
  { key: "applications", slug: "applicative", en: "applications" },
  { key: "website", slug: "site-web", en: "website", web: true },
  { key: "ecommerce", slug: "e-commerce", en: "ecommerce", web: true },
  { key: "data", slug: "data-bi", en: "data-bi" },
  { key: "security", slug: "securite", en: "security" },
  { key: "ai", slug: "ia-mlops", en: "ai-mlops" },
];

export const managedRoute = (page) => `${MANAGED_BASE}/${page.slug}`;
