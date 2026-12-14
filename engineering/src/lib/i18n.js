import fr from "@/content/fr";
import en from "@/content/en";
import { MANAGED_BASE, MANAGED_BASE_EN, MANAGED_PAGES } from "@/lib/managedPages";
import { SOFTWARE_PAGES } from "@/lib/softwarePages";

export const DICTS = { fr, en };

// the site is served from a sub-path (/engineering): public files need it, Link adds it on its own
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (path) => `${BASE}${path}`;

// A route is always written with its French path ("/cloud/consultant-aws-france"): the code keys pages, menus and
// hreflang pairs on it. These pages have an English URL of their own, so English visitors and English search
// results never see a French slug (11 Dec 2026). The old English URLs 301 to the new ones (vercel.json).
export const EN_SLUGS = {
  "/cloud/consultant-aws-france": "/cloud/aws-consultant-france",
  "/cloud/consultant-aws-tunisie": "/cloud/aws-consultant-tunisia",
  "/cloud/migration-cloud-tunisie": "/cloud/cloud-migration-tunisia",
  [MANAGED_BASE]: MANAGED_BASE_EN,
  ...Object.fromEntries(MANAGED_PAGES.map((p) => [`${MANAGED_BASE}/${p.slug}`, `${MANAGED_BASE_EN}/${p.en}`])),
  ...Object.fromEntries(SOFTWARE_PAGES.map((p) => [p.slug, p.en])),
};
const FR_SLUGS = Object.fromEntries(Object.entries(EN_SLUGS).map(([fr, en]) => [en, fr]));

// the English path of a route, keeping any trailing slash, ?query and #hash
function enPath(route) {
  const [path, ...rest] = route.split(/(?=[?#])/);
  const bare = path.replace(/\/+$/, "");
  const alias = EN_SLUGS[bare];
  return alias ? alias + path.slice(bare.length) + rest.join("") : route;
}

// "/en/contact/" -> { lang: "en", route: "/contact" }; accepts paths with or without the base path
export function splitPath(pathname = "/") {
  let path = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  path = path.replace(/\/+$/, "") || "/";
  if (path === "/en" || path.startsWith("/en/")) {
    const route = path.slice(3) || "/";
    return { lang: "en", route: FR_SLUGS[route] || route };
  }
  return { lang: "fr", route: path };
}

export const localize = (lang, route) =>
  lang === "en" ? (route === "/" ? "/en" : `/en${enPath(route)}`) : route;
