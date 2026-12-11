import FounderProfile from "@/components/FounderProfile";
import ContactBanner from "@/components/ContactBanner";
import JsonLd from "@/components/JsonLd";

import { DICTS } from "@/lib/i18n";
import { founderSchema } from "@/lib/schema";

// the founder on the Engineering site: who leads the team, his two jobs (engineering and strategy),
// story, path, talks and verifiable profiles (the former koyotec.digital/medalydridi pages were merged in on 11 Dec 2026)
export default function FounderPage({ lang }) {
  const t = DICTS[lang];
  const f = t.founderPage;
  const schema = founderSchema({
    lang,
    title: t.meta.pages.medalydridi,
    description: t.meta.descriptions.medalydridi,
    jobTitles: f.roles.slice(1),
    sameAs: f.profiles.items.map((p) => p.href),
    knowsAbout: f.topics,
    talks: f.talks.items,
  });
  return (
    <div data-theme="white">
      <JsonLd data={schema} />
      <FounderProfile />
      <ContactBanner />
    </div>
  );
}
