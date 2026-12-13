import ManagedPage from "@/views/ManagedPage";
import { DICTS } from "@/lib/i18n";
import { metaFor } from "@/lib/meta";
import { MANAGED_BASE } from "@/lib/managedPages";

const page = DICTS.en.managed.hub;

export const metadata = metaFor("en", MANAGED_BASE, page.metaTitle, page.metaDescription, "website");

export default function Page() {
  return <ManagedPage lang="en" pageKey="hub" />;
}
