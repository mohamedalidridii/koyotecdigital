import ManagedPage from "@/views/ManagedPage";
import { DICTS } from "@/lib/i18n";
import { metaFor } from "@/lib/meta";
import { MANAGED_BASE } from "@/lib/managedPages";

const page = DICTS.fr.managed.hub;

export const metadata = metaFor("fr", MANAGED_BASE, page.metaTitle, page.metaDescription, "website");

export default function Page() {
  return <ManagedPage lang="fr" pageKey="hub" />;
}
