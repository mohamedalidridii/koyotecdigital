import ManagedPage from "@/views/ManagedPage";
import { DICTS } from "@/lib/i18n";
import { metaFor } from "@/lib/meta";
import { MANAGED_PAGES, managedRoute } from "@/lib/managedPages";

const LANG = "fr";

export const dynamicParams = false;

export function generateStaticParams() {
  return MANAGED_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = MANAGED_PAGES.find((p) => p.slug === slug);
  const page = DICTS[LANG].managed.pages[entry.key];
  return metaFor(LANG, managedRoute(entry), page.metaTitle, page.metaDescription, "website");
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <ManagedPage lang={LANG} pageKey={MANAGED_PAGES.find((p) => p.slug === slug).key} />;
}
