import SoftwarePage from "@/views/SoftwarePage";
import { DICTS } from "@/lib/i18n";
import { metaFor } from "@/lib/meta";

const page = DICTS.fr.software.pages.mobile;

export const metadata = metaFor("fr", "/application-mobile", page.metaTitle, page.metaDescription, "website");

export default function Page() {
  return <SoftwarePage lang="fr" pageKey="mobile" />;
}
