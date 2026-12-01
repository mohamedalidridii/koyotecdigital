import HtmlLang from "@/components/HtmlLang";
import { meta } from "@/lib/meta";

export const metadata = meta("en", null);

// the root layout renders <html lang="fr">; the static export has a single root. scripts/engineering/build.mjs
// sets lang="en" in the shipped HTML; HtmlLang keeps it right on client-side navigation between languages
export default function EnglishLayout({ children }) {
  return (
    <>
      <HtmlLang lang="en" />
      {children}
    </>
  );
}
