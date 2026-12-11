// Static page generator: content/*.json -> HTML pages, blog pages and sitemap.
// Used by the CMS "Publish" button and by `npm run generate`.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync, renameSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Service landing pages, one search intent each. The key is also the content key in site.json.
export const LANDINGS = {
  lp_web: ["/creation-site-web-tunis", "/en/web-design-tunisia"],
  lp_branding: ["/creation-logo-identite-visuelle", "/en/logo-brand-identity-design"],
  lp_seo: ["/referencement-seo-tunis", "/en/seo-agency-tunisia"],
  lp_ecommerce: ["/creation-site-e-commerce-tunisie", "/en/ecommerce-website-tunisia"],
  // for clients abroad: agencies (white label) and companies outsourcing their website
  lp_outsource: ["/sous-traitance-web", "/en/outsource-web-design"],
};
// landings whose x-default is the English page (written for clients abroad)
const EN_DEFAULT = new Set(["lp_outsource"]);
// landing page of each service, in the order of home.cards / services.blocks (null: no page of its own)
const SERVICE_LANDING = ["lp_web", "lp_branding", "lp_seo", null, "lp_ecommerce", null];

// case study of each showcase piece: base + slug (the live concept itself stays at /art-de-la-difference/<slug>/)
export const CASE_BASE = ["/art-de-la-difference/etude/", "/en/art-of-difference/case/"];

// Fixed route table. URLs are not editable from the CMS on purpose.
const PATHS = {
  ...LANDINGS,
  home: ["/", "/en/"],
  services: ["/services", "/en/services"],
  art: ["/art-de-la-difference", "/en/art-of-difference"],
  mesh: ["/projets", "/en/projects"],
  // the engineering section is a separate Next app (engineering/), built into public/engineering
  engineering: ["/engineering/", "/engineering/en/"],
  architecture: ["/engineering/architecture/", "/engineering/en/architecture/"],
  blog: ["/blog", "/en/blog"],
  contact: ["/contact", "/en/contact"],
  careers: ["/carrieres", "/en/careers"],
  founder: ["/medalydridi", "/en/medalydridi"],
};
const LANGS = ["fr", "en"];
const LOCALE = { fr: "fr_TN", en: "en_US" };
const idx = (lang) => (lang === "fr" ? 0 : 1);
// routes outside the barba-driven pages: links to them must load the page for real
// the AI case studies: slugs from engineering/src/content (aiCases.cases)
const AI_CASES = [
  "rag-document-assistant", "maintenance-ai-assistant",
  "graphrag-knowledge-engine", "onboarding-agents", "compliance-agent", "shopping-assistant", "rag-evaluation",
  "vlm-document-extraction", "text-to-sql-agent", "legacy-modernization", "soc-triage-agent", "supply-chain-radar",
];
const DEVOPS_CASES = ["oncall-copilot", "predictive-autoscaling", "iac-security-review", "self-healing-ci", "idp-scaffolder", "gpu-cost-optimization"];
const ENGINEERING_ROUTES = ["", "expertise", "cloud", "cloud/consultant-aws-tunisie", "cloud/migration-cloud-tunisie", "cloud/consultant-aws-france", "medalydridi", "systems", "ai", ...AI_CASES.map((s) => `ai/${s}`), "devops", ...DEVOPS_CASES.map((s) => `devops/${s}`), "work", "studio", "engagements", "nearshore", "cloud-costs", "cloud-costs/nat-instance", "cloud-costs/aws-cost-audit", "cloud-costs/kubernetes-gpu", "devops-trends-2027", "architecture", "contact"];
// three Engineering pages have an English URL of their own (same map as EN_SLUGS in engineering/src/lib/i18n.js)
const ENG_EN_SLUG = {
  "cloud/consultant-aws-france": "cloud/aws-consultant-france",
  "cloud/consultant-aws-tunisie": "cloud/aws-consultant-tunisia",
  "cloud/migration-cloud-tunisie": "cloud/cloud-migration-tunisia",
};
const engEn = (r) => { const bare = r.replace(/^\/|\/$/g, ""); return ENG_EN_SLUG[bare] ? r.replace(bare, ENG_EN_SLUG[bare]) : r; };
const full = (k) => (k === "engineering" || k === "architecture" ? " data-barba-prevent" : "");

// Services mega menu (desktop bar): every service in categories, the web ones and the engineering ones.
// Engineering routes live in the separate Next app (/engineering/ and /engineering/en/): full page loads.
const SERVICES_MEGA = {
  fr: {
    kicker: "/services/",
    desc: "Du site web à l’ingénierie cloud, DevOps et IA : une équipe à Tunis pour des clients dans le monde entier.",
    all: "Tous les services",
    cats: [
      { title: "Web et marque", items: [
        ["lp_web", "Création de site web", "Sites sur mesure, rapides et bien référencés"],
        ["lp_branding", "Logo et identité visuelle", "Une marque cohérente, du logo aux supports"],
        ["lp_seo", "Référencement SEO", "Être trouvé sur Google par vos futurs clients"],
        ["lp_ecommerce", "Site e-commerce", "Une boutique en ligne qui vend"],
        ["lp_outsource", "Sous-traitance web", "Marque blanche pour agences et entreprises"],
      ] },
      { title: "Cloud et DevOps", items: [
        ["/cloud/", "Ingénierie cloud AWS", "Mise en place, migration et sécurité"],
        ["/cloud/migration-cloud-tunisie/", "Migration cloud", "Déplacer vos applications vers AWS"],
        ["/cloud/consultant-aws-tunisie/", "Consultant AWS Tunisie", "Un ingénieur cloud à Tunis"],
        ["/cloud/consultant-aws-france/", "Consultant AWS France", "Pour les équipes en France"],
        ["/cloud-costs/", "Coûts cloud", "Prix vérifiés, calculateurs, audit AWS"],
        ["/devops/", "Cas DevOps", "CI/CD, autoscaling, IaC, coûts GPU"],
      ] },
      { title: "IA et systèmes", items: [
        ["/ai/", "Cas IA", "Assistants RAG, agents, extraction de documents"],
        ["/systems/", "Systèmes", "Plateformes cloud, données et IoT industriel"],
        ["/architecture/", "Architecture", "Une plateforme cloud complète en 3D"],
        ["/expertise/", "Expertise", "IA, cloud, DevOps, sécurité, données"],
      ] },
      { title: "Audit et collaboration", items: [
        ["/nearshore/", "Audit en 2 semaines", "DevOps et cloud, à prix fixe"],
        ["/engagements/", "Modes de collaboration", "Audit, projet ou accompagnement"],
        ["/work/", "Blueprints", "Architectures de référence adaptées à votre stack"],
      ] },
    ],
  },
  en: {
    kicker: "/services/",
    desc: "From websites to cloud, DevOps and AI engineering: a team in Tunis for clients all over the world.",
    all: "All services",
    cats: [
      { title: "Web and brand", items: [
        ["lp_web", "Website design", "Custom sites, fast and search-ready"],
        ["lp_branding", "Logo and brand identity", "One coherent brand, from logo to collateral"],
        ["lp_seo", "SEO", "Get found on Google by future customers"],
        ["lp_ecommerce", "E-commerce website", "An online shop that sells"],
        ["lp_outsource", "Web outsourcing", "White label for agencies and companies"],
      ] },
      { title: "Cloud and DevOps", items: [
        ["/cloud/", "AWS cloud engineering", "Set-up, migration and security"],
        ["/cloud/migration-cloud-tunisie/", "Cloud migration", "Move your applications to AWS"],
        ["/cloud/consultant-aws-tunisie/", "AWS consultant Tunisia", "A cloud engineer in Tunis"],
        ["/cloud/consultant-aws-france/", "AWS consultant France", "For teams in France"],
        ["/cloud-costs/", "Cloud costs", "Verified prices, calculators, AWS audit"],
        ["/devops/", "DevOps cases", "CI/CD, autoscaling, IaC, GPU costs"],
      ] },
      { title: "AI and systems", items: [
        ["/ai/", "AI cases", "RAG assistants, agents, document extraction"],
        ["/systems/", "Systems", "Cloud platforms, data and industrial IoT"],
        ["/architecture/", "Architecture", "A complete cloud platform in 3D"],
        ["/expertise/", "Expertise", "AI, cloud, DevOps, security, data"],
      ] },
      { title: "Audit and collaboration", items: [
        ["/nearshore/", "Two-week audit", "DevOps and cloud, fixed price"],
        ["/engagements/", "Ways to engage", "An audit, a project or ongoing support"],
        ["/work/", "Blueprints", "Reference designs adapted to your stack"],
      ] },
    ],
  },
};

// Founder on stage: three parallax panels on the home page (credibility). Photos are the founder's own (public/founder).
const PITCH = {
  fr: {
    kicker: "Le fondateur sur scène",
    h: "Nous expliquons ce que nous construisons, en public.",
    lead: "Mohamed Ali Dridi, fondateur de KOYOTEC, présente l’IA et le cloud devant des salles de développeurs et d’étudiants.",
    more: "Rencontrer le fondateur",
    slides: [
      ["talk-network", "Conférence · IA", "Les réseaux de neurones, expliqués simplement.", "Mohamed Ali Dridi expliquant un réseau de neurones pendant sa conférence"],
      ["talk-llm", "Conférence · LLM", "Ouvrir la boîte noire d’un grand modèle de langage.", "Mohamed Ali Dridi expliquant le fonctionnement d’un grand modèle de langage"],
      ["stage-pyfac", "Scène · PyFAC", "Intervenant à PyFAC.", "Mohamed Ali Dridi sur scène à PyFAC, présenté parmi les intervenants"],
    ],
  },
  en: {
    kicker: "The founder on stage",
    h: "We explain what we build, in public.",
    lead: "Mohamed Ali Dridi, founder of KOYOTEC, presents AI and cloud to rooms of developers and students.",
    more: "Meet the founder",
    slides: [
      ["talk-network", "Talk · AI", "Neural networks, explained simply.", "Mohamed Ali Dridi explaining a neural network during his talk"],
      ["talk-llm", "Talk · LLMs", "Opening the black box of a large language model.", "Mohamed Ali Dridi explaining how a large language model works"],
      ["stage-pyfac", "Stage · PyFAC", "Speaker at PyFAC.", "Mohamed Ali Dridi on stage at PyFAC, introduced among the speakers"],
    ],
  },
};

// language switch: inline flags (emoji flags do not render on Windows)
const FLAG = {
  fr: '<svg class="flag" viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path fill="#fff" d="M0 0h3v2H0z"/><path fill="#002395" d="M0 0h1v2H0z"/><path fill="#ed2939" d="M2 0h1v2H2z"/></svg>',
  en: '<svg class="flag" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="m0 0 60 30M60 0 0 30"/><path stroke="#c8102e" stroke-width="2" d="m0 0 60 30M60 0 0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/></svg>',
};
const LANG_NAME = { fr: "Français", en: "English" };

// line icons for the services menu, one per service (24x24, stroke only)
const CLOUD = "M6.5 18a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.6 1.46A3.75 3.75 0 0 1 17.5 18z";
// the AWS consultant: a person with a small cloud beside them
const CONSULTANT = '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 2.7-5 6-5"/><path d="M15.5 16.5a2.5 2.5 0 0 1 .3-5 3.3 3.3 0 0 1 6.2 1A2.3 2.3 0 0 1 21.5 16.5z"/>';
const SERVICE_ICON = {
  // websites: a browser window with code brackets
  lp_web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01M9.5 13l-2 2 2 2M14.5 13l2 2-2 2"/>',
  // logo and identity: a painter's palette
  lp_branding: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2.2-.4-1.2.2-2.3 1.6-2.3H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z"/><path d="M7.5 11h.01M10 7h.01M15 7.5h.01"/>',
  // SEO: a magnifier over a rising line
  lp_seo: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5M7.5 12.5l2-2 1.5 1.5 2.5-3"/>',
  // e-commerce: a shopping bag
  lp_ecommerce: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  // white label: a price tag with no name on it
  lp_outsource: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V4h9l8.6 8.6a2 2 0 0 1 0 2.8z"/><path d="M7.5 8.5h.01"/>',
  // AWS cloud engineering: a cloud with code inside
  "/cloud/": `<path d="${CLOUD}"/><path d="m10 11-2 2 2 2M14 11l2 2-2 2"/>`,
  // migration: a cloud with an arrow rising into it
  "/cloud/migration-cloud-tunisie/": `<path d="${CLOUD}"/><path d="M12 16.5V10m-2.5 2.5L12 10l2.5 2.5"/>`,
  "/cloud/consultant-aws-tunisie/": CONSULTANT,
  "/cloud/consultant-aws-france/": CONSULTANT,
  // cloud costs: a cloud with a dollar sign
  "/cloud-costs/": `<path d="${CLOUD}"/><path d="M12 8.5v8M13.8 10.4c-.3-.6-1-1-1.8-1-1 0-1.8.5-1.8 1.3 0 1.9 3.6.9 3.6 2.8 0 .8-.8 1.3-1.8 1.3-.8 0-1.5-.4-1.8-1"/>`,
  // DevOps: a git branch
  "/devops/": '<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 8v8M18 10v1c0 3-3 5-10 6"/>',
  // AI: sparkles
  "/ai/": '<path d="m11 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M19 3v4M17 5h4M5 17v4M3 19h4"/>',
  // systems: a database
  "/systems/": '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  // architecture: a diagram of connected blocks
  "/architecture/": '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  "/expertise/": '<circle cx="12" cy="9" r="5"/><path d="m8.5 13.5-1.5 7.5 5-3 5 3-1.5-7.5"/>',
  // two-week audit: a checked clipboard
  "/nearshore/": '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 14l2 2 4-4"/>',
  // ways to engage: two people
  "/engagements/": '<path d="M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 2.7-5 6-5s6 2 6 5M16.5 11.5a2.5 2.5 0 1 0 0-5M17 15c2.5.3 4 2 4 5"/>',
  // blueprints: a drafting set square
  "/work/": '<path d="M4 4v16h16z"/><path d="M4 9h2.5M4 14h3.5M9 20v-2.5M14 20v-3.5"/>',
};
const icon = (k) => `<svg class="mega-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SERVICE_ICON[k] || ""}</svg>`;

// ---------- escaping and light markup ----------
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Umami replays + heatmaps: recorder.js (~190 KB) is injected after the load event, on the live domain only.
// A defer tag would hold /scripts/main.js (a module script runs after every defer script) until the analytics
// VPS answers. Off the live domain the tracker sends nothing, so the recorder would have no session to attach to.
// What is recorded (on/off, sample rates, masking) is set in Umami: website settings, "Replays & Heatmaps".
const recorderLoader = (a) =>
  `addEventListener("load",function(){if(["www.koyotec.digital","koyotec.digital"].indexOf(location.hostname)<0)return;` +
  `var s=document.createElement("script");s.src=${JSON.stringify(a.recorder)};` +
  `s.setAttribute("data-website-id",${JSON.stringify(a.id)});document.head.appendChild(s)})`;

// [[word]] -> highlighted word, applied after escaping
const inline = (s) => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="highlight">$1</span>');

// body text links, applied after escaping: [label](https://…) opens in a new tab, [label](/path) stays on the site
const rich = (s) =>
  esc(s).replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]+)\)/g, (_, label, href) =>
    href.startsWith("/") ? `<a href="${href}">${label}</a>` : `<a href="${href}" target="_blank" rel="noopener">${label}</a>`);

// body text: blank line = new paragraph, lines starting with "- " = bullet list, lines starting with "|" = table
function bodyHtml(text) {
  return String(text)
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim());
      if (lines.every((l) => l.startsWith("- "))) {
        return `<ul>${lines.map((l) => `<li>${rich(l.slice(2))}</li>`).join("")}</ul>`;
      }
      if (lines.every((l) => l.startsWith("|"))) return tableHtml(lines);
      return `<p>${lines.map(rich).join("<br />")}</p>`;
    })
    .join("\n      ");
}

// a "| a | b |" block: the first row heads the columns (a "|---|" row under it is skipped) and the first cell
// of every other row heads that row. Each cell carries its column name, so css/lift.css can stack a wide
// table on a phone (label above each answer) instead of making the page scroll sideways.
function tableHtml(lines) {
  const cells = (line) => line.replace(/^\||\|$/g, "").split("|").map((x) => x.trim());
  const [head, ...rows] = lines.filter((l) => !/^[|\s:-]+$/.test(l)).map(cells);
  const th = (x, scope) => (x ? `<th scope="${scope}">${rich(x)}</th>` : "<td></td>");
  const td = (x, j) => `<td${head[j] ? ` data-label="${esc(head[j])}"` : ""}>${rich(x)}</td>`;
  return `<div class="table-wrap"><table class="cols-${head.length}">
        <thead><tr>${head.map((x) => th(x, "col")).join("")}</tr></thead>
        <tbody>
${rows.map(([first, ...rest]) => `          <tr>${th(first, "row")}${rest.map((x, j) => td(x, j + 1)).join("")}</tr>`).join("\n")}
        </tbody>
      </table></div>`;
}

// JSON inside <script>: neutralise sequences that could close the tag
const ldJson = (obj) =>
  JSON.stringify(obj).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");

// ---------- content ----------
export function loadContent(root = ROOT) {
  const site = JSON.parse(readFileSync(join(root, "content/site.json"), "utf8"));
  const blog = JSON.parse(readFileSync(join(root, "content/blog.json"), "utf8"));
  const art = JSON.parse(readFileSync(join(root, "content/art.json"), "utf8"));
  return { site, blog, art };
}

export function generate(root = ROOT, content = loadContent(root), { write = true } = {}) {
  const { site, blog, art = loadContent(root).art } = content;
  const G = site.global;
  const SITE = G.domain.replace(/\/$/, "");
  const url = (page, lang) => SITE + PATHS[page][idx(lang)];
  const artPath = (lang, a) => (lang === "fr" ? "/blog/" : "/en/blog/") + a.slug;
  const partner = (lang, a) => blog[lang === "fr" ? "en" : "fr"].find((x) => x.id === a.id);
  // pieces with a written case study in that language
  const casePath = (lang, p) => CASE_BASE[idx(lang)] + p.slug;
  const hasCase = (lang, p) => Boolean(p[lang].case);

  // particle shape shown for each service, in the order of home.cards / services.blocks
  const SHAPES = ["browser", "glyph", "signal", "grid", "bag", "compass"];
  // decorative cursor labels (aria-hidden, so they stay out of the CMS)
  const CURSOR = {
    fr: { howl: "Cliquez", view: "Voir", read: "Lire", write: "Écrire", enter: "Entrer" },
    en: { howl: "Click", view: "View", read: "Read", write: "Write", enter: "Enter" },
  };
  const SKIP = { fr: "Aller au contenu", en: "Skip to content" };
  const pad = (n) => String(n).padStart(2, "0");

  // ---------- inline pictograms set inside the display type (decorative, no text content) ----------
  const svg = (name, body, vb = "0 0 40 40") =>
    `<svg class="g g-${name}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
  const GLYPH = {
    star: svg("star", '<path d="M20 2v36M2 20h36M7.3 7.3l25.4 25.4M32.7 7.3 7.3 32.7"/>'),
    moon: svg("moon", '<circle cx="20" cy="20" r="17"/><path class="fill" d="M20 3a17 17 0 0 1 0 34 11 17 0 0 0 0-34z"/>'),
    pin: svg("pin", '<path d="M20 2 38 20 20 38 2 20z"/><circle class="fill" cx="20" cy="20" r="3.5"/>'),
    arrow: svg("arrow", '<path d="M8 32 32 8M14 8h18v18"/>'),
    howl: svg("howl", '<path d="M2 20c3-9 6-9 9 0s6 9 9 0 6-9 9 0 6 9 9 0"/>', "0 0 40 40"),
    swap: svg("swap", '<path d="M4 14h30l-7-7M36 26H6l7 7"/>'),
    loop: svg("loop", '<path d="M6 26c0-12 10-16 18-12s8 16-2 16H10l5-5m-5 5 5 5"/>'),
  };
  // the KOYOTEC mark, traced from public/koyotec.png. Strokes use currentColor; the square stays brand red.
  // pathLength=1 lets the preloader draw it stroke by stroke. `id` keeps clip ids unique per instance.
  const LOGO_D = ["M220.5 10C175.75 9.25 132.75 31 92 90.25L19.66 206", "M79 1.5V72.5M80 112V206", "M142.1 106L233.1 206", "M1 104H246"];
  const logoPaths = () => LOGO_D.map((d, i) => `<path${i === 3 ? ' class="logo-bar"' : ""} pathLength="1" d="${d}"/>`).join("");
  const logo = (id, cls = "") =>
    `<svg class="logo-mark${cls ? " " + cls : ""}" viewBox="0 0 250 195" aria-hidden="true" focusable="false"><defs><clipPath id="kb-${id}"><rect width="250" height="194.5"/></clipPath></defs><g class="logo-strokes" clip-path="url(#kb-${id})">${logoPaths()}</g><rect class="logo-dot" x="232" y="2" width="18" height="18"/></svg>`;

  // boxed stacked labels, like a stamp, also decorative
  const stamp = (a, b, c) =>
    `<span class="stamp" aria-hidden="true"><span>${esc(a)}</span><span>${esc(b)}${c ? `<br />${esc(c)}` : ""}</span></span>`;
  const coords = () =>
    `<span class="coords" aria-hidden="true"><span>${esc(G.latitude)}</span><span>${esc(G.longitude)}</span></span>`;
  // place a glyph after the n-th word of a heading: "Création de site web ✳ et branding à Tunis ◐"
  const withGlyphs = (text, picks) => {
    const words = String(text).split(" ");
    return words
      .map((w, i) => esc(w) + (picks[i] ? `&nbsp;${picks[i]}` : ""))
      .join(" ");
  };
  const midGlyphs = (text, a, b) => {
    const n = String(text).split(" ").length;
    return withGlyphs(text, { [Math.max(0, Math.ceil(n / 2) - 1)]: a, [n - 1]: b });
  };

  function org(lang) {
    const t = site[lang];
    return {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": SITE + "/#organization",
      name: G.name,
      alternateName: G.tagline,
      // the entity's own description; home.desc is the home page's search snippet and changes more often
      description: t.home.org_desc || t.home.desc,
      url: SITE + "/",
      logo: SITE + "/site-icon.png",
      image: SITE + G.ogImage,
      email: G.email,
      telephone: G.phone,
      priceRange: lang === "en" && G.priceFromUsd ? `$${G.priceFromUsd}+` : G.priceFrom ? `${G.priceFrom} TND+` : "$$",
      address: {
        "@type": "PostalAddress",
        ...(G.street && { streetAddress: G.street }),
        addressLocality: G.city || G.locality,
        ...(G.postalCode && { postalCode: G.postalCode }),
        addressCountry: G.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: Number(G.latitude), longitude: Number(G.longitude) },
      areaServed: [{ "@type": "Country", name: "Tunisia" }],
      knowsLanguage: ["fr", "ar", "en"],
      hasMap: G.maps,
      sameAs: [G.instagram, G.youtube, G.maps, G.linkedin, G.facebook, G.designrush].filter(Boolean),
      ...(G.founded && { foundingDate: G.founded }),
      founder: { "@id": SITE + "/medalydridi#person" },
      knowsAbout: [...t.home.cards.map(([n]) => n), ...t.home.engineering.items.map(([n]) => n)],
      makesOffer: t.home.cards.map(([n]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
    };
  }

  const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });
  const crumbs = (...items) => ({
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, item], n) => ({ "@type": "ListItem", position: n + 1, name, item })),
  });

  function headTag({ lang, title, desc, keywords, canon, altFr, altEn, xDefault, ld, ogType = "website", theme = "#ffffff", htmlClass = "" }) {
    return `<!DOCTYPE html>
<html lang="${lang}" class="no-js${htmlClass ? " " + htmlClass : ""}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
${keywords ? `    <meta name="keywords" content="${esc(keywords)}" />\n` : ""}    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${esc(SITE + canon)}" />
${altFr ? `    <link rel="alternate" hreflang="fr" href="${esc(SITE + altFr)}" />\n` : ""}${altEn ? `    <link rel="alternate" hreflang="en" href="${esc(SITE + altEn)}" />\n` : ""}    <link rel="alternate" hreflang="x-default" href="${esc(SITE + (xDefault || altFr || canon))}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="${esc(G.name)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:url" content="${esc(SITE + canon)}" />
    <meta property="og:locale" content="${LOCALE[lang]}" />
    <meta property="og:image" content="${esc(SITE + G.ogImage)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/site-icon.png" type="image/png" sizes="512x512" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta name="theme-color" content="${theme}" />
    <meta name="author" content="${esc(G.name)}" />
    <script>(function(d){var e=d.documentElement;e.classList.replace("no-js","js");if(matchMedia("(prefers-reduced-motion: reduce)").matches)e.classList.add("is-reduced")})(document)</script>
    <link rel="preload" href="/fonts/instrument-serif-400.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/geist-variable.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/css/main.css" />
${G.analytics?.id ? `    <script defer src="${esc(G.analytics.src)}" data-website-id="${esc(G.analytics.id)}" data-domains="www.koyotec.digital,koyotec.digital" data-performance="true" data-errors="true"></script>\n` : ""}${G.analytics?.id && G.analytics.recorder ? `    <script>${recorderLoader(G.analytics)}</script>\n` : ""}    <script type="application/ld+json">${ldJson(ld)}</script>
  </head>`;
  }

  function pageHead(lang, page) {
    const p = site[lang][page];
    const ui = site[lang].ui;
    const home = [ui.nav.home, url("home", lang)];
    let ld;
    if (page === "home") {
      ld = graph(
        org(lang),
        { "@type": "WebSite", "@id": SITE + "/#website", name: G.name, url: url("home", lang), inLanguage: lang, publisher: { "@id": SITE + "/#organization" } },
        faqLd(p.faq),
      );
    } else if (page === "contact") {
      ld = graph(org(lang), { "@type": "ContactPage", name: p.h1, url: url(page, lang), about: { "@id": SITE + "/#organization" } }, faqLd(p.faq), crumbs(home, [ui.nav[page], url(page, lang)]));
    } else if (page === "careers") {
      ld = graph(org(lang), { "@type": "WebPage", name: p.h1, url: url(page, lang), inLanguage: lang, about: { "@id": SITE + "/#organization" } }, faqLd(p.faq), crumbs(home, [ui.nav[page], url(page, lang)]));
    } else {
      ld = graph(org(lang), crumbs(home, [ui.nav[page], url(page, lang)]));
    }
    return headTag({
      lang, title: p.title, desc: p.desc, keywords: p.keywords, canon: PATHS[page][idx(lang)],
      altFr: PATHS[page][0], altEn: PATHS[page][1], ld,
    });
  }

  // text link with an arrow and a hairline that redraws on hover
  const link = (href, label, extra = "") =>
    `<a class="tlink" href="${esc(href)}"${extra}><span class="tlink-label">${esc(label)}</span><span class="tlink-arrow" aria-hidden="true">→</span></a>`;

  // ---------- 2026-11 redesign (LIFT): the first screen of a page ----------
  // kicker (relevance) · H1 (the value; its text is unchanged) · one-line lede · one solid button + one text
  // link (clarity) · price and reply line (urgency, anxiety) · proof facts · a real piece of work in its own
  // column, never behind the text. The proof list comes before the picture in the page, so on a phone it stays
  // in the first screen, above the picture; on wide screens css/lift.css keeps the picture beside the text
  // and runs the proof under both (2 Dec 2026)
  const btn = (href, label, extra = "", cls = "btn-ink") =>
    `<a class="${cls}" href="${esc(href)}"${extra}><span>${esc(label)}</span><span class="btn-arrow" aria-hidden="true">→</span></a>`;
  const workFigure = (lang, p, place = "hero") => {
    if (!p) return "";
    const own = hasCase(lang, p) ? casePath(lang, p) : `/art-de-la-difference/${p.slug}/`;
    const out = hasCase(lang, p) ? "" : ' target="_blank" rel="noopener" data-barba-prevent';
    // in a hero the picture is often the largest element of the first screen (LCP): fetch it early
    const prio = place === "hero" ? ' fetchpriority="high"' : ' loading="lazy"';
    return `<figure class="lift-work"><a href="${own}"${out}${ev("concept-open", place)} data-track-project="${esc(p.slug)}"><img src="/art/previews/${p.slug}.webp" alt="${esc(`${p.client}, ${p[lang].sector}`)}" width="1440" height="900" decoding="async"${prio} /></a><figcaption><span class="lift-work-tag">${esc(site[lang].ui.concept)}</span> ${esc(p.client)} · ${esc(p[lang].sector)}</figcaption></figure>`;
  };
  const piece = (slug) => art.find((p) => p.slug === slug);
  // the concept shown beside each service hero: a first screen that shows the kind of work at a glance
  const HERO_PIECE = { services: "selma-haddad", lp_web: "rivage-immobilier", lp_branding: "maison-aurele", lp_seo: "dar-zitouna", lp_ecommerce: "perpetua-sneakers", lp_outsource: "maison-zephyr" };
  const liftHero = ({ kicker, h1, sub, cta, secondary, note, proof = [], visual = "", cls = "" }) => `      <section class="page-hero lift${cls ? " " + cls : ""}">
        <div class="shell lift-grid">
          <div class="lift-main">
            <p class="lift-kicker"><i aria-hidden="true"></i>${esc(kicker)}</p>
            <h1 class="lift-h1" data-focus>${esc(h1)}</h1>
            ${sub ? `<p class="lift-lede">${esc(sub)}</p>` : ""}
            ${cta || secondary ? `<div class="lift-actions">${cta ? btn(cta[0], cta[1], (cta[2] || "") + " data-focus") : ""}${secondary ? link(secondary[0], secondary[1], secondary[2] || "") : ""}</div>` : ""}
            ${note ? `<p class="lift-note">${esc(note)}</p>` : ""}
          </div>${proof.length ? `
          <ul class="lift-proof">${proof.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${visual ? `
          <div class="lift-visual">${visual}</div>` : ""}
        </div>
      </section>`;

  // "En bref" / "At a glance": the page's key facts in one card under the hero (the outsourcing pages)
  const factsCard = (h, items) => `      <section class="facts-card" aria-labelledby="facts-card-h">
        <div class="shell">
          <h2 class="facts-h" id="facts-card-h">${esc(h)}</h2>
          <dl class="facts-list">
${items.map(([k, v]) => `            <div data-line><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("\n")}
          </dl>
        </div>
      </section>`;

  // WhatsApp click-to-chat, prefilled; `topic` names the service the visitor is reading about
  const waUrl = (lang, topic = "") => {
    const text = site[lang].ui.wa_text + (topic ? `${lang === "fr" ? " : " : ": "}${topic}` : "") + ".";
    return `https://wa.me/${G.whatsapp}?text=${encodeURIComponent(text)}`;
  };
  // analytics event attributes, sent on click by bindTrackedClicks() (scripts/sections/common.js).
  // Not Umami's data-umami-event: its tracker cancels the click and only navigates once its request is
  // answered, which turns every tracked link into a full reload and holds it while the server is slow.
  const ev = (name, place = "") => ` data-track="${name}"${place ? ` data-track-place="${place}"` : ""}`;
  const WA_OUT = ' target="_blank" rel="noopener" data-barba-prevent';
  const WA_ICON = '<svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"/></svg>';

  // persistent chrome that lives outside the swapped page. 2026-11 redesign (LIFT): no WebGL stage, grain,
  // custom cursor, transition curtain or preloader any more; only the skip link and the WhatsApp button.
  function chrome(lang) {
    const ui = site[lang].ui;
    return `  <a class="skip-link" href="#main">${SKIP[lang]}</a>
  <a class="wa-float" href="${esc(waUrl(lang))}"${WA_OUT} aria-label="${esc(ui.wa_label)}"${ev("whatsapp", "float")}>${WA_ICON}<span class="wa-float-label">${esc(ui.wa_label)}</span></a>`;
  }

  // mobile sticky bar (css/sections.css): last in the body, so keyboard and screen-reader users meet the page first
  function mBar(lang, contact = PATHS.contact[idx(lang)]) {
    const ui = site[lang].ui;
    return `  <nav class="m-bar" aria-label="${esc(ui.mbar_label)}">
    <a class="m-bar-quote" href="${esc(contact)}"${ev("quote-cta", "sticky")}>${esc(ui.nav_cta)}</a>
    <a class="m-bar-wa" href="${esc(waUrl(lang))}"${WA_OUT}${ev("whatsapp", "sticky")}>${WA_ICON}<span>${esc(ui.wa_short)}</span></a>
  </nav>`;
  }

  function nav(lang, page, switchTo, contact = PATHS.contact[idx(lang)]) {
    const ui = site[lang].ui; const i = idx(lang);
    const other = lang === "fr" ? "en" : "fr";
    const sw = switchTo || PATHS[page][idx(other)];
    const cur = (k) => (k === page ? ' aria-current="page"' : "");
    // top bar: the brand already links home, so the bar lists the sections, then the showcase as a pill
    const sm = SERVICES_MEGA[lang];
    const engBase = PATHS.engineering[i].replace(/\/$/, "");
    const megaHref = (h) => (h.startsWith("/") ? `${engBase}${i === 1 ? engEn(h) : h}` : PATHS[h][i]);
    const mega = `<div class="mega" data-lenis-prevent>
          <div class="mega-intro">
            <p class="mega-path">${esc(sm.kicker)}</p>
            <p class="mega-title">${esc(ui.nav.services)}</p>
            <p class="mega-desc">${esc(sm.desc)}</p>
            <a class="mega-all" href="${PATHS.services[i]}">${esc(sm.all)} ${GLYPH.arrow}</a>
          </div>
          <div class="mega-cats">${sm.cats.map((c) => `
            <div class="mega-cat">
              <p class="mega-cat-title">${esc(c.title)}</p>
              <ul>${c.items.map(([h, label, sub]) => `<li><a href="${megaHref(h)}"${h.startsWith("/") ? " data-barba-prevent" : ""}><span class="mega-ico">${icon(h)}</span><span class="mega-txt"><span class="mega-label">${esc(label)}</span><span class="mega-sub">${esc(sub)}</span></span></a></li>`).join("")}</ul>
            </div>`).join("")}
          </div>
        </div>`;
    const links = ["services", "mesh", "engineering", "blog", "contact"]
      .map((k) => k === "services"
        ? `<li class="has-mega"><a href="${PATHS[k][i]}"${cur(k)}>${esc(ui.nav[k])}<svg class="mega-chev" viewBox="0 0 12 8" aria-hidden="true" focusable="false"><path d="M1 1.5 6 6.5l5-5"/></svg></a>${mega}</li>`
        : `<li><a href="${PATHS[k][i]}"${full(k)}${cur(k)}>${esc(ui.nav[k])}</a></li>`)
      .join("");
    // full-screen menu: every page as a big serif line; the showcase gets its own card below the list
    const items = ["home", "services", "mesh", "engineering", "blog", "contact", "careers"]
      .map((k, n) => `        <li><a href="${PATHS[k][i]}"${full(k)}${cur(k)}><span class="menu-idx">(${pad(n + 1)})</span><span class="menu-name">${esc(ui.nav[k])}</span></a></li>`)
      .join("\n");
    const h = site[lang].home;
    const picks = ["nour-el-kamel", "ghoula-games", "studio-kif-kif"].map((slug) => art.find((p) => p.slug === slug)).filter(Boolean);
    const artCard = `      <a class="menu-art" href="${PATHS.art[i]}"${cur("art")}>
        <span class="menu-art-frame" aria-hidden="true"></span>
        <span class="menu-art-stack" aria-hidden="true">${picks.map((p) => `<img src="/art/previews/${p.slug}.webp" alt="" width="1440" height="900" loading="lazy" decoding="async" style="--accent:${esc(p.accent)}" />`).join("")}</span>
        <span class="menu-art-text"><span class="menu-art-kicker"><i class="nav-art-dot" aria-hidden="true"></i>${pad(art.length)} ${esc(h.art_count)}</span><span class="menu-name menu-art-name">${esc(ui.nav.art)}</span></span>
        <span class="menu-art-go" aria-hidden="true">${GLYPH.arrow}</span>
      </a>`;
    return `    <header class="site-nav">
      <a class="brand" href="${PATHS.home[i]}" aria-label="${esc(G.name)} — ${esc(ui.nav.home)}">${logo("nav")}<span class="brand-name">${esc(G.name)}<sup>&reg;</sup></span></a>
      <nav class="nav-main" aria-label="${esc(ui.menu)}"><ul class="nav-links">${links}</ul></nav>
      <div class="nav-right">
        <div class="lang-switch">
          <button class="lang-cur" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${lang === "fr" ? "Langue" : "Language"} : ${LANG_NAME[lang]}">${FLAG[lang]}<span>${lang.toUpperCase()}</span><svg class="lang-chev" viewBox="0 0 12 8" aria-hidden="true" focusable="false"><path d="M1 1.5 6 6.5l5-5"/></svg></button>
          <ul class="lang-list">
            <li><span class="lang-item" aria-current="true" lang="${lang}">${FLAG[lang]}<span>${LANG_NAME[lang]}</span><i class="lang-check" aria-hidden="true">✓</i></span></li>
            <li><a class="lang-item" href="${esc(sw)}" hreflang="${other}" lang="${other}">${FLAG[other]}<span>${LANG_NAME[other]}</span></a></li>
          </ul>
        </div>
        <a class="nav-founder" href="${PATHS.founder[i]}" data-magnetic${page === "founder" ? ' aria-current="page"' : ""} aria-label="${esc(site[lang].founder.h1)} · ${esc(site[lang].founder.chip_hover)}"><img src="/founder/avatar.webp" alt="${esc(site[lang].founder.h1)}" width="28" height="28" /><span class="nav-founder-label" aria-hidden="true"><span>${esc(site[lang].founder.chip)}</span><span>${esc(site[lang].founder.chip_hover)} →</span></span><i class="nav-founder-dot" aria-hidden="true"></i></a>
        <a class="nav-cta" href="${esc(contact)}" data-magnetic${ev("quote-cta", "nav")}><span>${esc(ui.nav_cta)}</span>${GLYPH.arrow}</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span class="menu-btn-label" data-open="${esc(ui.menu)}" data-close="${esc(ui.close)}">${esc(ui.menu)}</span></button>
      </div>
    </header>

    <div class="menu" id="menu" inert>
      <div class="menu-bg" aria-hidden="true"></div>
      <nav class="menu-inner" aria-label="${esc(ui.menu)}">
        <ol class="menu-list">
${items}
        </ol>
${artCard}
      </nav>
      <div class="menu-foot">
        <a href="${PATHS.founder[i]}">${esc(site[lang].founder.chip_hover)}</a>
        <a href="mailto:${esc(G.email)}"${ev("email", "menu")}>${esc(G.email)}</a>
        <a href="tel:${esc(G.phone)}"${ev("phone", "menu")}>${esc(G.phoneDisplay)}</a>
        <a href="${esc(waUrl(lang))}"${WA_OUT}${ev("whatsapp", "menu")}>${esc(ui.wa_short)}</a>
        <a href="${esc(G.instagram)}" target="_blank" rel="noopener noreferrer"${ev("instagram", "menu")}>Instagram</a>
        <a href="${esc(G.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>
        <a href="${esc(sw)}" hreflang="${other}" lang="${other}">${esc(ui.other_lang)}</a>
      </div>
    </div>`;
  }

  // giant address lockup with inline pictograms (footer and contact page)
  function addressLockup(lang, tag = "p") {
    const ui = site[lang].ui;
    const [phonePrefix, ...phoneRest] = String(G.phoneDisplay).split(" ");
    const [mailUser, mailHost] = String(G.email).split("@");
    return `<${tag} class="address-lockup">
          <span class="al-line">${GLYPH.pin} ${esc(G.locality)} ${coords()} ${GLYPH.swap} ${esc(site[lang].contact.addr[1] || "")}</span>
          <a class="al-line" href="tel:${esc(G.phone)}"${ev("phone", "lockup")}>${esc(ui.footer_contact)} ${stamp(phonePrefix, phoneRest.slice(0, 1).join(" "), phoneRest.slice(1).join(" "))}<span class="visually-hidden">${esc(G.phoneDisplay)}</span></a>
          <a class="al-line" href="mailto:${esc(G.email)}"${ev("email", "lockup")}>${esc(mailUser)}${GLYPH.loop}<span class="visually-hidden">@</span>${esc(mailHost)}</a>
        </${tag}>`;
  }

  function footer(lang, pageKey) {
    const t = site[lang]; const ui = t.ui; const i = idx(lang);
    return `    <footer class="footer">
      <div class="shell">
        <div class="footer-cols">
          <div>
            <h2 class="footer-h">${esc(ui.footer_pages)}</h2>
            <a href="${PATHS.home[i]}">${esc(ui.nav.home)}</a>
            <a href="${PATHS.services[i]}">${esc(ui.nav.services)}</a>
            <a href="${PATHS.engineering[i]}" data-barba-prevent>${esc(ui.nav.engineering)}</a>
            <a href="${PATHS.art[i]}">${esc(ui.nav.art)}</a>
            <a href="${PATHS.blog[i]}">${esc(ui.nav.blog)}</a>
            <a href="${PATHS.contact[i]}">${esc(ui.nav.contact)}</a>
            <a href="${PATHS.careers[i]}">${esc(ui.nav.careers)}</a>
            <a href="${PATHS.founder[i]}">${esc(ui.nav.founder)}${lang === "fr" ? " : " : ": "}${esc(site[lang].founder.h1)}</a>
          </div>
          <div>
            <h2 class="footer-h">${esc(ui.nav.services)}</h2>
${Object.keys(LANDINGS).filter((k) => t[k]).map((k) => `            <a href="${PATHS[k][i]}">${esc(t[k].label)}</a>`).join("\n")}
          </div>
          <div>
            <h2 class="footer-h">${esc(ui.footer_follow)}</h2>
            <a href="${esc(G.instagram)}" target="_blank" rel="noopener noreferrer"${ev("instagram", "footer")}>Instagram</a>
            <a href="${esc(G.youtube)}" target="_blank" rel="noopener noreferrer"${ev("youtube", "footer")}>YouTube</a>${G.linkedin ? `
            <a href="${esc(G.linkedin)}" target="_blank" rel="noopener noreferrer"${ev("linkedin", "footer")}>LinkedIn</a>` : ""}${G.facebook ? `
            <a href="${esc(G.facebook)}" target="_blank" rel="noopener noreferrer">Facebook</a>` : ""}${pageKey === "home" && G.designrush ? `
            <a href="${esc(G.designrush)}" target="_blank" rel="noopener">Check out our listing on DesignRush</a>` : ""}
          </div>
          <div>
            <h2 class="footer-h">${esc(t.home.foot_copy)}</h2>
            <a href="${PATHS.contact[i]}"${ev("quote-cta", "footer")}>${esc(ui.nav_cta)} →</a>
            <a href="${esc(waUrl(lang))}"${WA_OUT}${ev("whatsapp", "footer")}>${esc(ui.wa_label)} →</a>
          </div>
        </div>
        <div class="footer-sign">
          ${addressLockup(lang)}
          ${logo("ft", "footer-mark")}
        </div>
        <div class="footer-bottom"><p>${esc(ui.based)}</p><p>&copy;${esc(G.year)} ${esc(G.name)}. ${esc(ui.rights)}</p></div>
      </div>
    </footer>`;
  }

  // full page: chrome + barba container (nav, main, footer) + single module entry
  // 2026-11 redesign: hooks that only fed the WebGL stage, the custom cursor and the parallax are dropped
  // from the output (data-gl, data-cursor, data-shape, data-magnetic, data-scroll…): nothing reads them now
  const stripFx = (html) =>
    html
      .replace(/ data-(?:gl|gl-dim|cursor|cursor-enter|shape|pole-shape|scroll-speed)="[^"]*"/g, "")
      .replace(/ data-(?:magnetic|scroll)(?=[\s>])/g, "");

  function page(args) {
    return stripFx(pageHtml(args));
  }

  // `contact`: where this page's quote buttons go (default /contact; a page can preset a need with ?topic=)
  function pageHtml({ head, lang, ns, pageKey, switchTo, main, contact }) {
    return `${head}

<body>
${chrome(lang)}
  <div data-barba="wrapper">
  <div class="page" data-barba="container" data-barba-namespace="${ns}">
${nav(lang, pageKey, switchTo, contact)}

    <main id="main">
${main}
    </main>

${footer(lang, pageKey)}
  </div>
  </div>
${mBar(lang, contact)}

  <script type="module" src="/scripts/main.js"></script>
</body>
</html>
`;
  }

  // section heading in the "Extras (13)" style: big serif title, count on the right, hairline below
  const sectionHead = (title, count, id) =>
    `<div class="sec-head" data-line><h2 class="sec-title"${id ? ` id="${id}"` : ""} data-split>${esc(title)}</h2><span class="sec-count" aria-hidden="true">(${pad(count)})</span></div>`;

  const stripNum = (t) => String(t).replace(/^\d+\.\s*/, "");

  // table rows: small label column + rows of number, title, text
  const processSection = (lang, h, steps) => `      <section class="table-sec" id="process" data-gl="constellation" data-gl-dim="0.5">
        <div class="shell">
          ${sectionHead(h, steps.length, "process-h")}
          <ol class="rows">
${steps.map(([a, b], n) => `            <li class="row" data-line><span class="row-num">${pad(n + 1)}</span><h3 class="row-title">${esc(stripNum(a))}</h3><p class="row-text">${esc(b)}</p></li>`).join("\n")}
          </ol>
        </div>
      </section>`;

  const faqRows = (items) => items.map(([q, a], n) => `            <details data-line><summary><span class="row-num">${pad(n + 1)}</span><span class="faq-q">${esc(q)}</span><i aria-hidden="true"></i></summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n");
  const faqSection = (h, items, id = "faq") => `      <section class="table-sec faq" id="${id}" data-gl="constellation" data-gl-dim="0.3">
        <div class="shell">
          ${sectionHead(h, items.length, `${id}-h`)}
          <div class="faq-list">
${faqRows(items)}
          </div>
        </div>
      </section>`;
  // home: how to choose a web agency, on criteria a reader can check before signing, each with what we do
  const chooseSection = (x) => `      <section class="table-sec choose" id="choose" aria-labelledby="choose-h">
        <div class="shell">
          ${sectionHead(x.h, x.items.length, "choose-h")}
          <p class="choose-lead">${rich(x.lead)}</p>
          <ol class="rows">
${x.items.map(([a, b], n) => `            <li class="row" data-line><span class="row-num">${pad(n + 1)}</span><h3 class="row-title">${esc(a)}</h3><p class="row-text">${rich(b)}</p></li>`).join("\n")}
          </ol>${x.outro ? `
          <p class="choose-outro">${rich(x.outro)}</p>` : ""}
        </div>
      </section>`;
  const faqLd = (items) => ({ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });

  const ctaSection = (lang, { kicker, h, giant, button, topic = "", href = PATHS.contact[idx(lang)] }) => {
    return `      <section class="cta" id="contact-cta" data-gl="orbit" data-gl-dim="0.45">
        <div class="shell">
          <p class="cta-kicker">${esc(kicker || h)}</p>
          <a class="cta-giant" href="${esc(href)}" data-cursor="${CURSOR[lang].write}"${ev("quote-cta", "cta-giant")}><span class="cta-word">${esc(giant || h)}</span></a>
          <div class="cta-links">
            ${link(href, button, ev("quote-cta", "cta"))}
            ${link(waUrl(lang, topic), site[lang].ui.wa_label, WA_OUT + ev("whatsapp", "cta"))}
            ${link("tel:" + G.phone, G.phoneDisplay, ev("phone", "cta"))}
          </div>
          ${kicker ? `<h2 class="visually-hidden">${esc(h)}</h2>` : ""}
        </div>
      </section>`;
  };

  // the service's own landing page when it has one, else the given fallback
  const serviceHref = (lang, n, fallback) => {
    const k = SERVICE_LANDING[n];
    return k && site[lang][k] ? PATHS[k][idx(lang)] : fallback;
  };

  // the signature list: big serif names on hairlines; hovering one gathers the particles into its shape
  const serviceList = (lang, items, href, count, more) => `          <ol class="svc-list">
${items.map(([a, b], n) => `            <li data-line><a class="svc-row" href="${serviceHref(lang, n, href)}" data-shape="${SHAPES[n % SHAPES.length]}" data-cursor="${CURSOR[lang].view}"><span class="svc-num">${pad(n + 1)}</span><span class="svc-name">${esc(a)}</span><span class="svc-desc">${esc(b)}</span></a></li>`).join("\n")}
          </ol>
          ${more ? `<p class="svc-more">${link(href, more)}</p>` : ""}`;

  // home teaser for the engineering section: the services list again, one row per discipline
  function engineeringTeaser(lang) {
    const e = site[lang].home.engineering; const i = idx(lang);
    const href = PATHS.engineering[i];
    const rows = e.items.map(([a, b], n) => `            <li data-line><a class="svc-row" href="${href}expertise/" data-barba-prevent data-shape="${SHAPES[(n + 2) % SHAPES.length]}" data-cursor="${CURSOR[lang].enter}"><span class="svc-num">${pad(n + 1)}</span><span class="svc-name">${esc(a)}</span><span class="svc-desc">${esc(b)}</span></a></li>`).join("\n");
    return `      <section class="services-home eng-teaser" id="engineering" data-gl="constellation" data-gl-dim="0.22">
        <div class="shell">
          <div class="label-row" data-line><span>${esc(e.kicker)} (${pad(e.items.length)})</span><span class="label-lead">${esc(e.lead)}</span></div>
          <h2 class="eng-teaser-title" data-split>${esc(e.title)}</h2>
          <ol class="svc-list">
${rows}
          </ol>
          <p class="svc-more">${link(href, e.cta, " data-barba-prevent")}</p>
        </div>
      </section>`;
  }

  // home teaser for the showcase: a stack of identical-looking pieces that bursts into thirty different identities
  function artTeaser(lang) {
    const h = site[lang].home; const i = idx(lang); const c = CURSOR[lang];
    const featured = art.filter((p) => p.featured);
    const letters = [...h.art_word].map((ch) => `<span class="art-l">${esc(ch)}</span>`).join("");
    const chips = featured.map((p) => {
      const prev = `/art/previews/${p.slug}`;
      return `            <a class="art-chip" href="${PATHS.art[i]}" style="--accent:${esc(p.accent)}" data-cursor="${c.enter}">
              <img src="${prev}.webp" alt="${esc(`${p.client}, ${p[lang].sector}`)}" width="1440" height="900" loading="lazy" decoding="async" />
              <video muted loop playsinline preload="none" aria-hidden="true" data-webm="${prev}.webm" data-mp4="${prev}.mp4"></video>
              <span class="art-chip-name">${esc(p.client)}</span>
            </a>`;
    }).join("\n");
    const names = art.map((p) => `<span>${esc(p.client)}</span><i>✳</i>`).join("");
    return `      <section class="art-teaser" id="art" data-gl="constellation" data-gl-dim="0.35">
        <div class="art-teaser-in shell">
          <p class="art-teaser-kicker">${stamp(h.art_kicker, pad(art.length))} <a href="${PATHS.art[i]}">${esc(site[lang].ui.nav.art)}</a></p>
          <h2 class="art-teaser-title"><span class="art-teaser-a">${esc(h.art_h)}</span> <span class="art-word" aria-label="${esc(h.art_word)}"><span aria-hidden="true">${letters}</span></span></h2>
          <div class="art-stack">
${chips}
          </div>
          <div class="art-teaser-foot">
            <p class="art-teaser-count" aria-hidden="true"><span class="art-teaser-n">01</span><i>/${pad(art.length)}</i> ${esc(h.art_count)}</p>
            <p class="art-teaser-lead">${esc(h.art_lead)}</p>
            <a class="art-teaser-cta" href="${PATHS.art[i]}" data-cursor="${c.enter}"><span class="cta-word">${esc(h.art_cta)}</span> ${GLYPH.arrow}</a>
          </div>
        </div>
        <div class="art-marquee" aria-hidden="true"><div class="art-marquee-track">${names}${names}</div></div>
      </section>`;
  }

  // home teaser for the careers page: a marquee, then one big link per arm, each opening the form preset
  function careersTeaser(lang) {
    const t = site[lang].home.careers; const c = site[lang].careers; const i = idx(lang);
    if (!t || !c) return "";
    const href = PATHS.careers[i];
    const words = Array(4).fill(`<span>${esc(t.marquee)}</span><i>✳</i>`).join("");
    const poles = c.poles.map((p, n) => `            <li data-line><a class="ct-pole" href="${href}?pole=${esc(p.key)}#postuler" data-pole-shape="${esc(p.shape)}" data-cursor="${CURSOR[lang].write}"><span class="svc-num">${pad(n + 1)}</span><span class="ct-name">${esc(p.name)}</span><span class="ct-disc">${esc(p.disciplines)}</span><span class="ct-go">${esc(n ? t.engineering : t.digital)} ${GLYPH.arrow}</span></a></li>`).join("\n");
    return `      <section class="careers-teaser" id="careers" data-gl="constellation" data-gl-dim="0.3">
        <div class="ct-marquee" aria-hidden="true"><div class="ct-marquee-track">${words}${words}</div></div>
        <div class="shell">
          <div class="label-row" data-line><span>${esc(t.kicker)} (${pad(c.poles.length)})</span><span class="label-lead">${esc(t.lead)}</span></div>
          <h2 class="ct-title" data-split>${esc(t.title)}</h2>
          <ol class="ct-list">
${poles}
          </ol>
          <p class="svc-more">${link(href, t.cta)}</p>
        </div>
      </section>`;
  }

  // hero, second column: the engineering arm, with its own WebGL mesh (scripts/webgl/engMesh.js)
  function engineeringPanel(lang) {
    const e = site[lang].home.engineering; const x = e.hero; const i = idx(lang);
    if (!x) return "";
    return `        <a class="hero-eng" href="${PATHS.engineering[i]}" data-barba-prevent data-cursor="${CURSOR[lang].enter}">
          <canvas class="hero-eng-gl" aria-hidden="true"></canvas>
          <span class="hero-eng-top">
            <span class="hero-eng-kicker">${esc(x.kicker)}</span>
            <span class="hero-eng-idx" aria-hidden="true">(02)</span>
          </span>
          <span class="hero-eng-body">
            <span class="hero-eng-name">${esc(x.name)}</span>
            <span class="hero-eng-lead">${esc(x.lead)}</span>
            <span class="hero-eng-items">${x.items.map((it, n) => `<span style="--i:${n}">${esc(it)}</span>`).join("")}</span>
            <span class="hero-eng-cta"><span>${esc(x.cta)}</span>${GLYPH.arrow}</span>
          </span>
        </a>
`;
  }

  // the home page: two doors (LIFT relevance: 46 of 111 home visits went on to Engineering, 13 to the
  // website offer), each with its value, one action and its reassurance line; then what we do, real work,
  // why us, the method, the FAQ and a closing choice between the two
  // hero carousel: the founder on stage, cross-fading slides (scripts/sections/home.js). It sits under the two doors,
  // so the title stays the largest paint of the first screen and the call-to-actions stay where they were.
  function heroReel(lang) {
    const p = PITCH[lang];
    const pos = { "talk-network": "30% 58%", "talk-llm": "40% 52%", "stage-pyfac": "50% 80%" };
    const slides = p.slides.map(([file, tag, line, alt], n) => {
      const big = file === "stage-pyfac" ? 720 : 1280;
      const small = file === "stage-pyfac" ? [640, 1138] : [640, 853];
      return `<figure class="reel-slide" data-tag="${esc(tag)}" data-line="${esc(line)}">
              <img src="/founder/${file}-640.webp" srcset="/founder/${file}-640.webp 640w, /founder/${file}.webp ${big}w" sizes="(max-width: 760px) 84vw, 46vw" alt="${esc(alt)}" width="${small[0]}" height="${small[1]}" style="object-position:${pos[file]}"${n ? ' loading="lazy"' : ""} decoding="async" />
            </figure>`;
    }).join("\n            ");
    const [first] = p.slides;
    return `        <div class="shell">
          <section class="hero-reel" aria-roledescription="carousel" aria-label="${esc(p.kicker)}">
            <div class="reel-stage">
            ${slides}
            </div>
            <div class="reel-bar">
              <p class="reel-cap" aria-live="off"><span class="reel-tag">${esc(first[1])}</span><span class="reel-line">${esc(first[2])}</span></p>
              <div class="reel-ctrl">
                <button class="reel-btn" type="button" data-reel="prev" aria-label="${lang === "fr" ? "Photo précédente" : "Previous photo"}">←</button>
                <span class="reel-dots" aria-hidden="true"><i data-on="true"></i><i></i><i></i></span>
                <button class="reel-btn" type="button" data-reel="next" aria-label="${lang === "fr" ? "Photo suivante" : "Next photo"}">→</button>
              </div>
              <a class="tlink reel-more" href="${PATHS.founder[idx(lang)]}"><span class="tlink-label">${esc(p.more)}</span><span class="tlink-arrow" aria-hidden="true">→</span></a>
            </div>
          </section>
        </div>`;
  }

  function home(lang) {
    const h = site[lang].home; const d = h.doors; const i = idx(lang);
    const e = h.engineering.hero;
    const engHome = PATHS.engineering[i];
    const engAudit = `${engHome}contact/?need=devops-audit#project-form`;
    const engContact = `${engHome}contact/`;
    const work = art.filter((p) => p.featured).slice(0, 4);
    const pillars = h.points.map(([a, b], n) => `            <li data-line><span class="pillar-num">(${pad(n + 1)})</span><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join("\n");
    const main = `      <section class="home-doors">
        <div class="shell doors-head">
          <p class="lift-kicker"><i aria-hidden="true"></i>${esc(h.eyebrow)}</p>
          <h1 class="doors-h1" data-focus>${esc(d.h1)}</h1>
        </div>
        <div class="shell doors">
          <article class="door door-web" aria-labelledby="door-web-h">
            <p class="lift-kicker"><i aria-hidden="true"></i>${esc(d.web.kicker)}</p>
            <h2 class="door-h" id="door-web-h">${esc(d.web.h)}</h2>
            <p class="door-lede">${esc(h.sub)}</p>
            <div class="lift-actions">${btn(PATHS.contact[i], h.cta_primary, ev("quote-cta", "hero") + " data-focus")}${link(PATHS.services[i], h.cta_secondary, ev("services-cta", "hero"))}</div>
            <p class="lift-note">${esc(d.web.note)}</p>
          </article>
          <article class="door door-eng" aria-labelledby="door-eng-h">
            <p class="lift-kicker"><i aria-hidden="true"></i>${esc(d.eng.kicker)}</p>
            <h2 class="door-h" id="door-eng-h">${esc(d.eng.h)}</h2>
            <p class="door-lede">${esc(e.lead)}</p>
            <div class="lift-actions">${btn(engAudit, d.eng.cta, ev("eng-audit-cta", "home-door") + " data-barba-prevent data-focus", "btn-ink btn-light")}${link(engHome, e.cta, ev("home-door") + ' data-track-to="engineering" data-barba-prevent')}</div>
            <p class="lift-note">${esc(d.eng.note)}</p>
          </article>
        </div>
${heroReel(lang)}
        <div class="shell">
          <ul class="lift-proof">${d.proof.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </section>

      <section class="services-home" id="services">
        <div class="shell">
          <div class="label-row" data-line><span>${esc(h.services_kicker)} (${pad(h.cards.length)})</span><span class="label-lead">${esc(h.services_lead)}</span></div>
          <h2 class="visually-hidden">${esc(h.services_outline)} ${esc(h.services_bold)}</h2>
${serviceList(lang, h.cards, PATHS.services[i], h.cards.length, h.cards_more)}
        </div>
      </section>

${engineeringTeaser(lang)}

      <section class="home-work" id="work" aria-labelledby="work-h">
        <div class="shell">
          <div class="label-row" data-line><span>${esc(h.art_kicker)} (${pad(art.length)})</span><span class="label-lead">${esc(d.work_lead)}</span></div>
          <h2 class="work-h" id="work-h">${esc(d.work_h)}</h2>
          <div class="work-grid">
${work.map((p) => `            ${workFigure(lang, p, "home-work")}`).join("\n")}
          </div>
          <p class="svc-more">${link(PATHS.mesh[i], site[lang].ui.nav.mesh)}</p>
        </div>
      </section>

      <section class="statement" id="why">
        <div class="shell">
          <h2 class="visually-hidden">${esc(h.why_h)}</h2>
          <p class="statement-text">${inline(h.lead)}</p>
          <div class="statement-foot">
            <div class="statement-copy">${h.about.map((x) => `<p>${esc(x)}</p>`).join("")}</div>
            <ul class="link-list">
              <li data-line>${link(PATHS.services[i], site[lang].ui.nav.services)}</li>
              <li data-line>${link(PATHS.contact[i], site[lang].ui.nav.contact)}</li>
            </ul>
          </div>
          <ol class="pillars">
${pillars}
          </ol>${h.facts ? `
          <div class="facts">
            <h3 class="facts-h">${esc(h.facts_h)}</h3>
            <dl class="facts-list">
${h.facts.map(([k, v]) => `              <div data-line><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("\n")}
            </dl>
          </div>` : ""}
        </div>
      </section>

${processSection(lang, h.process_h, h.process)}
${h.choose ? `\n${chooseSection(h.choose)}\n` : ""}
${faqSection(h.faq_h, h.faq)}

      <section class="cta home-pick" id="contact-cta" aria-labelledby="pick-h">
        <div class="shell">
          <p class="cta-kicker">${esc(h.cta_sub)}</p>
          <h2 class="pick-h" id="pick-h">${esc(d.pick_h)}</h2>
          <ul class="pick-list">
            <li><a class="pick-row" href="${PATHS.contact[i]}"${ev("quote-cta", "home-pick")}><span class="pick-label">${esc(d.pick_web)}</span><span class="pick-go" aria-hidden="true">→</span></a></li>
            <li><a class="pick-row pick-eng" href="${engContact}"${ev("eng-contact-cta", "home-pick")} data-barba-prevent><span class="pick-label">${esc(d.pick_eng)}</span><span class="pick-go" aria-hidden="true">→</span></a></li>
          </ul>
          <div class="cta-links">
            ${link(waUrl(lang), site[lang].ui.wa_label, WA_OUT + ev("whatsapp", "cta"))}
            ${link("tel:" + G.phone, G.phoneDisplay, ev("phone", "cta"))}
          </div>
          <h2 class="visually-hidden">${esc(h.cta_h)}</h2>
        </div>
      </section>`;
    return page({ head: pageHead(lang, "home"), lang, ns: "home", pageKey: "home", main });
  }

  function services(lang) {
    const s = site[lang].services; const i = idx(lang);
    const blocks = s.blocks.map(([a, b], n) => {
      const own = serviceHref(lang, n, null);
      return `          <article class="svc-block" data-line data-gl="${SHAPES[n % SHAPES.length]}" data-gl-dim="0.9">
            <span class="svc-block-num">(${pad(n + 1)})</span>
            <h3 class="svc-block-title" data-split>${esc(a)}</h3>
            <div class="svc-block-text"><p>${esc(b)}</p>${own ? `<p class="svc-block-more">${link(own, site[lang].home.cards_more)}</p>` : ""}</div>
          </article>`;
    }).join("\n");
    const main = `${liftHero({
      kicker: `${site[lang].ui.nav.services} · Web · Branding · SEO`,
      h1: s.h1,
      sub: s.sub,
      cta: [PATHS.contact[i], s.cta, ev("quote-cta", "hero")],
      secondary: [PATHS.mesh[i], site[lang].ui.nav.mesh],
      note: s.hero_note,
      proof: site[lang].home.doors.proof,
      visual: workFigure(lang, piece(HERO_PIECE.services)),
    })}

      <section class="svc-detail" aria-labelledby="svc-h">
        <div class="shell">
          ${sectionHead(s.h2, s.blocks.length, "svc-h")}
${blocks}
        </div>
      </section>

${processSection(lang, s.process_h, s.process)}

${ctaSection(lang, { h: s.cta_h, button: s.cta })}`;
    return page({ head: pageHead(lang, "services"), lang, ns: "services", pageKey: "services", main });
  }

  // service landing page: one search intent, long-form copy, method, concept examples, FAQ
  function landing(lang, key) {
    const l = site[lang][key]; const ui = site[lang].ui; const i = idx(lang); const c = CURSOR[lang];
    const own = PATHS[key][i];
    const other = lang === "fr" ? "en" : "fr";
    // a page can send its quote buttons to the form with a need already picked (the outsourcing pages:
    // /contact?topic=agency); scripts/sections/common.js checks the chip with that data-topic
    const contact = PATHS.contact[i] + (l.contact_topic ? `?topic=${encodeURIComponent(l.contact_topic)}` : "");
    // the Engineering site is a separate app: links to it load the page for real
    const body = l.sections.map(([h, t]) => `          <h2>${esc(h)}</h2>\n          ${bodyHtml(t)}`).join("\n")
      .replace(/<a href="(\/engineering\/[^"]*)"/g, '<a href="$1" data-barba-prevent');
    const pieces = l.examples.map((slug) => art.find((p) => p.slug === slug)).filter(Boolean);
    // concepts as pictures where the work is judged by eye (the logo pages: examples_view "grid"), else as text
    // rows; both still labelled as concepts. A string, not a boolean: the CMS only accepts text, lists and objects
    const examples = l.examples_view === "grid"
      ? `          <div class="work-grid work-grid-all work-grid-thumbs">
${pieces.map((p) => `            ${workFigure(lang, p, "service-examples")}`).join("\n")}
          </div>`
      : `          <ol class="svc-list">
${pieces.map((p, n) => `            <li data-line><a class="svc-row" href="/art-de-la-difference/${p.slug}/" target="_blank" rel="noopener" data-barba-prevent data-track="concept-open" data-track-project="${esc(p.slug)}" data-track-place="service-examples" data-cursor="${c.enter}"><span class="svc-num">${pad(n + 1)}</span><span class="svc-name">${esc(p.client)}</span><span class="svc-desc">${esc(p[lang].sector)} · ${esc(p[lang].line)}</span></a></li>`).join("\n")}
          </ol>`;
    const others = Object.keys(LANDINGS).filter((k) => k !== key && site[lang][k]).map((k) => [PATHS[k][i], site[lang][k].label]);
    const posts = l.posts.map((id) => blog[lang].find((a) => a.id === id)).filter(Boolean).map((a) => [artPath(lang, a), a.title]);
    // "read next": the other service pages and the linked articles, unless the page lists its own route keys
    // ("twin" = the same page in the other language). The outsourcing pages, written for clients abroad, point
    // away from the Tunisia-local service pages
    const relatedItems = l.related
      ? l.related.map((k) => (k === "twin" ? [PATHS[key][idx(other)], l.twin_label, ` hreflang="${other}"`] : [k === "contact" ? contact : PATHS[k][i], ui.nav[k]]))
      : [...others, ...posts, [PATHS.services[i], ui.nav.services], [PATHS.art[i], ui.nav.art]];
    const related = relatedItems.map(([href, label, extra = ""]) => `              <li data-line>${link(href, label, extra)}</li>`).join("\n");
    const ld = graph(
      org(lang),
      {
        "@type": "Service", name: l.h1, serviceType: l.label, description: l.desc, url: SITE + own, inLanguage: lang,
        provider: { "@id": SITE + "/#organization" }, areaServed: (l.area || ["Tunisia"]).map((name) => ({ "@type": "Country", name })),
      },
      faqLd([...(l.faq_agency || []), ...l.faq]),
      crumbs([ui.nav.home, url("home", lang)], [ui.nav.services, url("services", lang)], [l.label, SITE + own]),
    );
    const main = `${liftHero({
      kicker: l.label,
      h1: l.h1,
      sub: l.sub,
      cta: [contact, l.cta, ev("quote-cta", "hero")],
      secondary: ["#examples", l.examples_h],
      note: l.hero_note || ui.hero_note,
      proof: [...ui.proof, ...(l.proof_extra || [])],
      visual: workFigure(lang, piece(HERO_PIECE[key]) || pieces[0]),
    })}
${l.facts ? `\n${factsCard(l.facts_h, l.facts)}\n` : ""}
      <section class="landing-copy" data-gl="off">
        <div class="article-body">
          <p class="article-intro">${rich(l.intro)}</p>
${body}
        </div>
      </section>
${l.faq_agency ? `\n${faqSection(l.faq_agency_h, l.faq_agency, "faq-agency")}\n` : ""}
${processSection(lang, l.process_h, l.process)}

      <section class="services-home" id="examples" data-gl="constellation" data-gl-dim="0.22">
        <div class="shell">
          ${sectionHead(l.examples_h, pieces.length, "examples-h")}
          <p class="hero-sub" data-line>${esc(l.examples_lead)}</p>
${examples}
          <p class="svc-more">${link(PATHS.art[i], ui.nav.art)}</p>
        </div>
      </section>

${faqSection(l.faq_h, l.faq)}

      <section class="table-sec" id="related" aria-labelledby="related-h">
        <div class="shell">
          ${sectionHead(l.related_h, relatedItems.length, "related-h")}
          <ul class="link-list">
${related}
          </ul>
        </div>
      </section>

${ctaSection(lang, { h: l.cta_h, button: l.cta, topic: l.label, href: contact })}`;
    // pages written for clients abroad default to English for searchers in other languages
    const head = headTag({ lang, title: l.title, desc: l.desc, canon: own, altFr: PATHS[key][0], altEn: PATHS[key][1], xDefault: EN_DEFAULT.has(key) ? PATHS[key][1] : null, ld });
    return page({ head, lang, ns: "services", pageKey: "services", switchTo: PATHS[key][idx(other)], main, contact });
  }

  // the founder's page: a dark, cinematic portrait driven by scripts/sections/founder.js
  function founder(lang) {
    const f = site[lang].founder; const ui = site[lang].ui; const i = idx(lang);
    const own = PATHS.founder[i];
    const alt = Object.fromEntries(f.photos);
    const [hero] = f.photos;
    const reel = f.photos.filter(([file]) => file !== hero[0] && !f.stage_photos.includes(file));
    // every photo ships at 1280 px and 640 px (stage-pyfac only exists at 720): the browser picks
    const fimg = (file, a, sizes, extra = "") => {
      const big = file === "stage-pyfac" ? 720 : 1280;
      return `<img src="/founder/${esc(file)}.webp" srcset="/founder/${esc(file)}-640.webp 640w, /founder/${esc(file)}.webp ${big}w" sizes="${sizes}" alt="${esc(a)}"${extra} />`;
    };
    const handle = (href) => "@" + href.replace(/\/+$/, "").split("/").pop().replace(/^@/, "");
    const words = f.manifesto.split(" ").map((w) => `<span class="fw">${esc(w)}</span>`).join(" ");
    const name = f.h1.split(" ").map((w) => `<span class="fh-word">${esc(w)}</span>`).join(" ");
    const ld = graph(
      {
        "@type": "ProfilePage", name: f.title, url: SITE + own, inLanguage: lang,
        mainEntity: {
          "@type": "Person", "@id": SITE + "/medalydridi#person", name: f.h1, alternateName: ["Med Ali Dridi", "Medaly Dridi"],
          givenName: "Mohamed Ali", familyName: "Dridi", url: SITE + PATHS.founder[0],
          jobTitle: f.job_titles || f.role.split(" · ")[1] || f.role, description: f.desc, image: SITE + `/founder/${hero[0]}.webp`,
          worksFor: { "@id": SITE + "/#organization" }, founder: { "@id": SITE + "/#organization" },
          homeLocation: { "@type": "Place", name: "Tunis, Tunisia" },
          knowsAbout: f.topics, sameAs: [...f.links.map(([, href]) => href), ...(f.profiles || [])],
        },
      },
      crumbs([ui.nav.home, url("home", lang)], [f.h1, SITE + own]),
      // past talks: CreativeWork, not Event. Google's event markup is for pages about one bookable event;
      // Event nodes here made Search Console count the talks as event rich-result items
      ...(f.talks || []).map(([, ev, what, href, iso]) => ({ "@type": "CreativeWork", name: what, description: ev, creator: { "@id": SITE + "/medalydridi#person" }, ...(iso ? { dateCreated: iso } : {}), ...(href ? { url: href } : {}) })),
    );
    const marquee = (dir) => `<div class="fm-row" data-dir="${dir}"><div class="fm-track">${[0, 1].map(() => f.topics.map((t) => `<span>${esc(t)}</span><i aria-hidden="true">✳</i>`).join("")).join("")}</div></div>`;
    const main = `      <section class="fh" data-gl="off" data-cursor="Hey">
        <div class="fh-meta shell" aria-hidden="true">
          <span>${esc(G.latitude)}° N / ${esc(G.longitude)}° E</span>
          <span>${esc(G.locality)}</span>
        </div>
        <figure class="fh-portrait">${fimg(hero[0], hero[1], "(max-width: 960px) 70vw, 36vw", ' width="1280" height="1280" fetchpriority="high"')}</figure>
        <div class="fh-foot shell">
          <p class="fh-kicker">${stamp(G.name, f.label)} <span class="fh-ticker" aria-label="${esc(f.ticker.join(", "))}"><span class="fh-ticker-track" aria-hidden="true">${f.ticker.map((t) => `<span>${esc(t)}</span>`).join("")}</span></span></p>
          <h1 class="fh-name">${name}</h1>
          <div class="fh-aside">
            <p class="fh-intro">${esc(f.intro)}</p>
            <p class="fh-cue" aria-hidden="true">${esc(site[lang].home.scroll_hint)} ↓</p>
          </div>
        </div>
      </section>

      <section class="fmani shell" data-gl="off">
        <h2 class="visually-hidden">${esc(f.label)}</h2>
        <p class="fmani-text">${words}</p>
      </section>

      <section class="fstats shell" data-gl="off" aria-label="${esc(f.label)}">
${f.stats.map(([v, l]) => `        <div class="fstat" data-line><strong class="fstat-n" data-count="${esc(v)}">${esc(v)}</strong><span>${esc(l)}</span></div>`).join("\n")}
      </section>

      <section class="freel" data-gl="off" aria-labelledby="reel-h">
        <div class="freel-head shell"><h2 class="sec-title" id="reel-h">${esc(f.reel_h)}</h2><p class="freel-count" aria-hidden="true"><span class="freel-n">01</span> / ${pad(reel.length)}</p></div>
        <div class="freel-stage">
          <ol class="freel-track">
${reel.map(([file, a], n) => `            <li class="freel-item"><figure><div class="freel-frame">${fimg(file, a, "(max-width: 960px) 70vw, 32vw", ' loading="lazy" decoding="async"')}</div><figcaption><span>${pad(n + 1)}</span> ${esc(a)}</figcaption></figure></li>`).join("\n")}
          </ol>
        </div>
      </section>

      <section class="fmarq" data-gl="off" aria-hidden="true">
        ${marquee(1)}
        ${marquee(-1)}
      </section>

      <section class="fchap shell" data-gl="off" aria-labelledby="chap-h">
        <h2 class="visually-hidden" id="chap-h">${esc(f.chapters_h)}</h2>
        <div class="fchap-side" aria-hidden="true">
          <p class="fchap-label">${esc(f.chapters_h)}</p>
          <p class="fchap-num"><span class="fchap-roll">${f.chapters.map((_, n) => `<span>${pad(n + 1)}</span>`).join("")}</span></p>
        </div>
        <div class="fchap-list">
${f.chapters.map(([h, t], n) => `          <article class="fchap-item" data-index="${n}"><h3 data-split><span class="fchap-mini">${pad(n + 1)}</span> ${esc(h)}</h3>${bodyHtml(t)}</article>`).join("\n")}
        </div>
      </section>

      <section class="ftime shell" data-gl="off" aria-labelledby="time-h">
        ${sectionHead(f.timeline_h, f.timeline.length, "time-h")}
        <ol class="ftime-list">
${f.timeline.map(([y, t]) => `          <li data-line><span class="ftime-y">${esc(y)}</span><p>${esc(t)}</p></li>`).join("\n")}
        </ol>
      </section>

      <section class="fstage" data-gl="off" aria-labelledby="stage-h">
        <div class="fstage-media">${fimg(f.stage_photos[0], alt[f.stage_photos[0]] || "", "100vw", ' loading="lazy" decoding="async"')}</div>
        <div class="fstage-copy shell">
          <p class="fstage-kicker" id="stage-h">${esc(f.stage_h)}</p>
          <h2 class="fstage-title">${esc(f.stage_title)}</h2>
          <p class="fstage-text">${esc(f.stage_text)}</p>
${f.talks ? `          <ol class="fstage-talks">
${f.talks.map(([when, ev, what, href]) => `            <li><span class="fstage-when">${esc(when)}</span><p><strong>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(ev)}</a>` : esc(ev)}</strong> <span>${esc(what)}</span></p></li>`).join("\n")}
          </ol>${f.talks_link ? `
          <p class="fstage-more"><a href="${esc(f.talks_link[1])}" target="_blank" rel="noopener">${esc(f.talks_link[0])} ↗</a></p>` : ""}
` : ""}          ${f.stage_photos[1] ? `<figure class="fstage-second">${fimg(f.stage_photos[1], alt[f.stage_photos[1]] || "", "(max-width: 960px) 90vw, 24rem", ' loading="lazy" decoding="async"')}</figure>` : ""}
        </div>
      </section>

      <section class="ffollow shell" data-gl="off" aria-labelledby="follow-h">
        <p class="fstage-kicker" id="follow-h">${esc(f.links_h)}</p>
        <ul class="ffollow-list">
${f.links.map(([label, href], n) => `          <li data-line><a href="${esc(href)}" target="_blank" rel="noopener noreferrer" data-cursor="Follow"><span class="ffollow-n">${pad(n + 1)}</span><span class="ffollow-name">${esc(label)}</span><span class="ffollow-handle">${esc(handle(href))} ↗</span></a></li>`).join("\n")}
        </ul>
      </section>

${ctaSection(lang, { h: f.cta_h, button: f.cta })}`;
    const head = headTag({ lang, title: f.title, desc: f.desc, canon: own, altFr: PATHS.founder[0], altEn: PATHS.founder[1], ld, ogType: "profile", theme: "#0b0b0b", htmlClass: "is-founder" });
    return page({ head, lang, ns: "founder", pageKey: "founder", main });
  }

  function contact(lang) {
    const c = site[lang].contact; const h = site[lang].home;
    const types = h.cards.map(([a]) => `<label class="chip"><input type="checkbox" name="type" value="${esc(a)}" /><span>${esc(a)}</span></label>`).join("")
      // outsourcing / white label: already checked when the visitor comes from /contact?topic=agency
      + `<label class="chip"><input type="checkbox" name="type" value="${esc(c.f_outsource)}" data-topic="agency" /><span>${esc(c.f_outsource)}</span></label>`
      + `<label class="chip chip-art"><input type="checkbox" name="type" value="${esc(c.f_art)}" /><span><i class="chip-dot" aria-hidden="true"></i>${esc(c.f_art)}</span></label>`
      + `<label class="chip"><input type="checkbox" name="type" value="${esc(c.f_other)}" data-other /><span>${esc(c.f_other)}</span></label>`;
    // the form comes before the address block in the DOM, so keyboard and screen-reader users reach it first;
    // css/pages.css keeps the address in the left column on wide screens
    const main = `${liftHero({ kicker: c.love, h1: c.h1, sub: c.sub, note: c.f_note, cls: "contact" })}
      <section class="contact-body">
        <div class="shell contact-grid">
          <form class="contact-form" action="${esc(G.formEndpoint)}" method="post" data-endpoint="${esc(G.formEndpoint)}" data-lang="${lang}" data-email="${esc(G.email)}" data-wa="${esc(waUrl(lang))}" data-done="${esc(c.f_done)}" data-error="${esc(c.f_error)}" data-sending="${esc(c.f_sending)}" data-nda-tag="${esc(c.f_nda_tag)}">
            <h2 class="form-h">${esc(c.form_h)}</h2>
            <label class="field" data-line><span>${esc(c.f_name)}</span><input name="name" autocomplete="name" required /></label>
            <label class="field" data-line><span>${esc(c.f_email)}</span><input name="email" type="email" autocomplete="email" required /></label>
            <fieldset class="chips" data-line><legend>${esc(c.f_type)}</legend>${types}</fieldset>
            <label class="field other-field" data-line hidden><span>${esc(c.f_other_label)}</span><input name="other" maxlength="200" /></label>
            <label class="field" data-line><span>${esc(c.f_msg)}</span><textarea name="message" rows="4" required></textarea></label>
            <label class="consent" data-line><input type="checkbox" name="nda" value="yes" /><span class="consent-box" aria-hidden="true"><svg viewBox="0 0 40 40"><path pathLength="1" d="M9 21l7 7 15-16" /></svg></span><span>${esc(c.f_nda)}</span></label>
            <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="form-foot">
              <button class="send" type="submit" data-cursor="${CURSOR[lang].write}"><span>${esc(c.f_send)}</span> ${GLYPH.arrow}</button>
              <p class="form-note">${esc(c.f_note)}</p>
            </div>
            <p class="form-done" role="status" aria-live="polite"></p>
          </form>
          <div class="contact-info">
            ${addressLockup(lang, "address")}
            <a class="wa-btn" href="${esc(waUrl(lang))}"${WA_OUT}${ev("whatsapp", "contact")}>${WA_ICON}<span>${esc(site[lang].ui.wa_label)}</span></a>
            <p class="contact-social"><a href="${esc(G.instagram)}" target="_blank" rel="noopener noreferrer">Instagram</a>, <a href="${esc(G.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>, <a href="${esc(G.maps)}" target="_blank" rel="noopener noreferrer">Google Maps</a></p>
          </div>
        </div>
      </section>

${processSection(lang, c.process_h, c.process)}

${faqSection(c.faq_h, c.faq)}`;
    return page({ head: pageHead(lang, "contact"), lang, ns: "contact", pageKey: "contact", main });
  }

  // careers: the two arms, how we work, the process, then the application form (CV upload to the VPS API)
  function careers(lang) {
    const c = site[lang].careers; const i = idx(lang); const cur = CURSOR[lang];
    const opt = (label) => `${esc(label)} <em>(${esc(c.f_optional)})</em>`;
    const poles = c.poles.map((p, n) => `            <article class="pole" data-pole="${esc(p.key)}" data-pole-shape="${esc(p.shape)}" data-line>
              <p class="pole-kicker"><span class="svc-num">${pad(n + 1)}</span> ${esc(p.kicker)}</p>
              <h3 class="pole-name">${esc(p.name)}</h3>
              <p class="pole-pitch">${esc(p.pitch)}</p>
              <p class="pole-disc">${esc(p.disciplines)}</p>
              <div class="pole-roles">
                <p class="pole-roles-h">${esc(c.roles_label)}</p>
                <ul>${p.roles.map(([, r], k) => `<li style="--i:${k}">${esc(r)}</li>`).join("")}</ul>
              </div>
              <a class="pole-cta" href="#postuler" data-pick-pole="${esc(p.key)}" data-cursor="${cur.write}"><span>${esc(p.cta)}</span> ${GLYPH.arrow}</a>
            </article>`).join("\n");
    const poleSwitch = c.poles.map((p, n) => `<label class="ps-opt"><input type="radio" name="pole" value="${esc(p.key)}"${n ? "" : " checked"} required /><span><i class="ps-num">${pad(n + 1)}</i>${esc(p.name)}</span></label>`).join("");
    const roleSets = c.poles.map((p, n) => `<div class="role-set" data-for="${esc(p.key)}"${n ? " hidden" : ""}>${p.roles.map(([k, r]) => `<label class="chip"><input type="radio" name="role" value="${esc(k)}" required${n ? " disabled" : ""} /><span>${esc(r)}</span></label>`).join("")}<label class="chip"><input type="radio" name="role" value="other" data-other required${n ? " disabled" : ""} /><span>${esc(c.f_other)}</span></label></div>`).join("");
    const contracts = c.contracts.map(([k, l]) => `<label class="chip"><input type="radio" name="contract" value="${esc(k)}" required /><span>${esc(l)}</span></label>`).join("");
    const values = c.values.map(([a, b], n) => `            <li class="row" data-line><span class="row-num">${pad(n + 1)}</span><h3 class="row-title">${esc(a)}</h3><p class="row-text">${esc(b)}</p></li>`).join("\n");
    const [mailUser, mailHost] = String(G.careersEmail).split("@");
    const main = `      <section class="careers page-hero" data-gl="orbit" data-gl-dim="0.25">
        <div class="shell">
          <p class="lockup-brand">${stamp("Join", c.drop)} <span>${esc(c.love)}</span></p>
          <h1 class="lockup-h1 page-title" data-split>${esc(c.h1)}</h1>
          <div class="page-hero-foot" data-line><p class="hero-sub">${esc(c.sub)}</p>${link("#postuler", c.form_h, ' data-pick-pole=""')}</div>
        </div>
      </section>

      <section class="poles-sec" id="poles" data-gl="constellation" data-gl-dim="0.3">
        <div class="shell">
          ${sectionHead(c.poles_h, c.poles.length, "poles-h")}
          <div class="poles">
${poles}
          </div>
        </div>
      </section>

      <section class="table-sec" id="values" data-gl="dunes" data-gl-dim="0.25">
        <div class="shell">
          ${sectionHead(c.values_h, c.values.length, "values-h")}
          <ol class="rows">
${values}
          </ol>
        </div>
      </section>

${processSection(lang, c.process_h, c.process)}

      <section class="apply" id="postuler" data-gl="orbit" data-gl-dim="0.18">
        <div class="shell apply-grid">
          <div class="apply-aside">
            <h2 class="apply-h" data-split>${esc(c.form_h)}</h2>
            <p class="apply-lead">${esc(c.form_lead)}</p>
            <p class="apply-pole" aria-hidden="true"><span class="apply-pole-word">${esc(c.poles[0].name)}</span></p>
            <a class="apply-mail" href="mailto:${esc(G.careersEmail)}">${esc(mailUser)}${GLYPH.loop}<span class="visually-hidden">@</span>${esc(mailHost)}</a>
          </div>
          <div class="apply-box">
          <form class="apply-form" action="${esc(G.careersEndpoint)}" method="post" enctype="multipart/form-data" data-endpoint="${esc(G.careersEndpoint)}" data-lang="${lang}" data-sending="${esc(c.f_sending)}" data-error="${esc(c.f_error)}" data-limit="${esc(c.f_limit)}" data-captcha="${esc(c.f_captcha)}" data-verify="${esc(c.f_verify)}" data-invalid="${esc(c.f_invalid)}" data-bad-email="${esc(c.f_bad_email)}" data-cv-bad="${esc(c.f_cv_bad)}" data-cv-big="${esc(c.f_cv_big)}" data-cv-missing="${esc(c.f_cv_missing)}">
            <fieldset class="pole-switch" data-line><legend>${esc(c.f_pole)}</legend><div class="ps-track"><i class="ps-ink" aria-hidden="true"></i>${poleSwitch}</div></fieldset>
            <fieldset class="chips role-chips" data-line><legend>${esc(c.f_role)}</legend>${roleSets}</fieldset>
            <label class="field other-field" data-line hidden><span>${esc(c.f_other_label)}</span><input name="other" maxlength="160" /></label>
            <fieldset class="chips" data-line><legend>${esc(c.f_contract)}</legend>${contracts}</fieldset>
            <div class="field-pair">
              <label class="field" data-line><span>${esc(c.f_name)}</span><input name="name" autocomplete="name" maxlength="120" required /></label>
              <label class="field" data-line><span>${esc(c.f_email)}</span><input name="email" type="email" autocomplete="email" maxlength="200" required /></label>
            </div>
            <div class="field-pair">
              <label class="field" data-line><span>${opt(c.f_phone)}</span><input name="phone" type="tel" autocomplete="tel" maxlength="40" /></label>
              <label class="field" data-line><span>${opt(c.f_link)}</span><input name="link" type="text" inputmode="url" autocomplete="url" maxlength="300" placeholder="linkedin.com/in/…" /></label>
            </div>
            <label class="field" data-line><span>${opt(c.f_msg)}</span><textarea name="message" rows="3" maxlength="3000"></textarea></label>
            <div class="drop" data-line>
              <p class="drop-label">${esc(c.f_cv)}</p>
              <label class="drop-zone" data-cursor="${cur.view}">
                <input class="drop-input" type="file" name="cv" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required />
                <svg class="drop-frame" aria-hidden="true" focusable="false"><rect width="100%" height="100%" rx="18" ry="18" /></svg>
                <span class="drop-icon" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M20 28V8M12 15l8-8 8 8M7 26v6h26v-6" /></svg></span>
                <span class="drop-hint">${esc(c.f_cv_hint)}</span>
                <span class="drop-types">${esc(c.f_cv_types)}</span>
              </label>
              <div class="drop-file" hidden><svg class="drop-check" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path pathLength="1" d="M9 21l7 7 15-16" /></svg><span class="drop-name"></span><span class="drop-size"></span><button class="drop-remove" type="button" aria-label="${esc(c.f_cv_remove)}">×</button></div>
              <p class="drop-error" role="alert"></p>
            </div>
            <label class="consent" data-line><input type="checkbox" name="consent" value="yes" required /><span class="consent-box" aria-hidden="true"><svg viewBox="0 0 40 40"><path pathLength="1" d="M9 21l7 7 15-16" /></svg></span><span>${esc(c.f_consent)}</span></label>
            <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <input type="hidden" name="lang" value="${lang}" />
            ${G.turnstileSiteKey ? `<div class="ts-slot" data-sitekey="${esc(G.turnstileSiteKey)}"></div>` : ""}
            <div class="form-foot">
              <button class="send apply-send" type="submit" data-cursor="${cur.write}" data-magnetic><span class="send-fill" aria-hidden="true"></span><span class="send-label">${esc(c.f_send)}</span> ${GLYPH.arrow}</button>
              <p class="form-note">${esc(c.f_note)}</p>
            </div>
            <p class="form-done" role="status" aria-live="polite"></p>
          </form>
          <div class="apply-done" hidden tabindex="-1">
            <svg class="apply-done-mark" viewBox="0 0 80 80" aria-hidden="true" focusable="false"><circle pathLength="1" cx="40" cy="40" r="36" /><path pathLength="1" d="M24 41l11 11 22-24" /></svg>
            <h3 class="apply-done-h">${esc(c.f_done_h)}</h3>
            <p class="apply-done-text">${esc(c.f_done)}</p>
            <button class="tlink apply-again" type="button"><span class="tlink-label">${esc(c.f_again)}</span><span class="tlink-arrow" aria-hidden="true">→</span></button>
          </div>
          </div>
        </div>
      </section>

${faqSection(c.faq_h, c.faq)}

${ctaSection(lang, { kicker: c.cta_kicker, h: c.cta_kicker, giant: c.cta_giant, button: site[lang].ui.nav.contact })}`;
    return page({ head: pageHead(lang, "careers"), lang, ns: "careers", pageKey: "careers", main });
  }

  // the exhibition: every showcase piece as a framed card that opens its live concept in a viewer
  function artPage(lang) {
    const a = site[lang].art; const i = idx(lang); const c = CURSOR[lang];
    const n = pad(art.length);
    const pieces = art.map((p, k) => {
      const t = p[lang];
      const href = `/art-de-la-difference/${p.slug}/`;
      const prev = `/art/previews/${p.slug}`;
      return `            <li class="art-piece" data-kind="${esc(p.kind)}" style="--accent:${esc(p.accent)}">
              <a class="art-card" href="${href}" target="_blank" rel="noopener" data-barba-prevent data-slug="${esc(p.slug)}"${hasCase(lang, p) ? ` data-case="${casePath(lang, p)}"` : ""} data-cursor="${c.enter}">
                <span class="art-frame">
                  <img class="art-poster" src="${prev}.webp" alt="${esc(`${a.piece} ${pad(k + 1)} : ${p.client}, ${t.sector}`)}" width="1440" height="900" loading="lazy" decoding="async" />
                  <video class="art-video" muted loop playsinline preload="none" aria-hidden="true" data-webm="${prev}.webm" data-mp4="${prev}.mp4"></video>
                </span>
                <span class="art-meta"><span class="art-num">${esc(a.piece)} ${pad(k + 1)}<i>/${n}</i></span><span class="art-kind">${esc(a["kind_" + p.kind])}</span></span>
                <span class="art-client">${esc(p.client)}</span>
                <span class="art-sector">${esc(t.sector)} · ${esc(p.year)}</span>
                <span class="art-line">${esc(t.line)}</span>
              </a>
${hasCase(lang, p) ? `              <a class="art-case-link" href="${casePath(lang, p)}" data-barba-prevent data-track="case-open" data-track-project="${esc(p.slug)}">${esc(a.case_link)} →</a>
` : ""}            </li>`;
    }).join("\n");
    const filters = [["all", a.all], ["entreprise", a.business], ["personal", a.personal]]
      .map(([k, label], j) => `<button class="art-filter" type="button" data-filter="${k}" aria-pressed="${j === 0}">${esc(label)} <sup>${pad(k === "all" ? art.length : art.filter((p) => p.kind === k).length)}</sup></button>`)
      .join("");
    const letters = [...a.word].map((ch) => `<span class="art-l">${esc(ch)}</span>`).join("");
    const ld = graph(
      org(lang),
      {
        "@type": "CollectionPage", name: a.h1, description: a.desc, url: url("art", lang), inLanguage: lang,
        hasPart: art.map((p) => ({ "@type": "CreativeWork", name: `${p.client} — ${p[lang].sector}`, url: SITE + (hasCase(lang, p) ? casePath(lang, p) : `/art-de-la-difference/${p.slug}/`), creator: { "@id": SITE + "/#organization" } })),
      },
      crumbs([site[lang].ui.nav.home, url("home", lang)], [a.h1, url("art", lang)]),
    );
    const main = `      <section class="art-hero" data-gl="off">
        <div class="shell">
          <p class="lockup-brand art-brand">${stamp(a.kicker, n)} <span>${esc(a.note)}</span></p>
          <h1 class="art-title"><span class="art-title-a">${esc(a.h1.slice(0, a.h1.lastIndexOf(" ")))}</span> <span class="art-word" aria-label="${esc(a.word)}"><span aria-hidden="true">${letters}</span></span></h1>
          <div class="art-hero-foot" data-line>
            <p class="hero-sub">${esc(a.lead)}</p>
            <p class="art-count" aria-hidden="true"><span>${n}</span> ${esc(a.count_a)} <i>/</i> <span>${n}</span> ${esc(a.count_b)}</p>
          </div>
        </div>
        <p class="scroll-cue art-cue" aria-hidden="true">${esc(a.scroll)} →</p>
      </section>

      <section class="art-expo" aria-label="${esc(a.h1)}" data-gl="off">
        <div class="art-bar shell">
          <div class="art-filters" role="group" aria-label="${esc(a.kicker)}">${filters}</div>
          <a class="art-mesh-link" href="${PATHS.mesh[i]}"><i class="nav-art-dot" aria-hidden="true"></i>${esc(site[lang].mesh.from_art)} →</a>
          <p class="art-progress" aria-hidden="true"><span class="art-progress-n">01</span> / ${n}</p>
        </div>
        <div class="art-stage">
          <ol class="art-track">
${pieces}
          </ol>
        </div>
      </section>

      <dialog class="art-viewer" aria-label="${esc(a.h1)}" data-label-piece="${esc(a.piece)}">
        <div class="art-viewer-bar">
          <p class="art-viewer-title"><span class="art-viewer-num"></span> <span class="art-viewer-client"></span> <span class="art-viewer-sector"></span></p>
          <div class="art-viewer-actions">
            <button type="button" class="art-viewer-btn" data-step="-1" aria-label="${esc(a.prev)}">←</button>
            <button type="button" class="art-viewer-btn" data-step="1" aria-label="${esc(a.next)}">→</button>
            <a class="art-viewer-btn art-viewer-case" href="#" data-barba-prevent hidden>${esc(a.case_link)}</a>
            <a class="art-viewer-btn art-viewer-open" href="#" target="_blank" rel="noopener" data-barba-prevent>${esc(a.open)} ↗</a>
            <button type="button" class="art-viewer-btn art-viewer-close">${esc(a.close)} ✕</button>
          </div>
        </div>
        <div class="art-viewer-screen"><iframe title="${esc(a.h1)}" loading="lazy" referrerpolicy="same-origin"></iframe></div>
      </dialog>

${ctaSection(lang, { h: a.cta_h, button: a.cta })}`;
    const head = headTag({ lang, title: a.title, desc: a.desc, canon: PATHS.art[i], altFr: PATHS.art[0], altEn: PATHS.art[1], ld, theme: "#0d0d0d", htmlClass: "is-art" });
    return page({ head, lang, ns: "art", pageKey: "art", main });
  }

  // the index as a mesh: every showcase piece is a node on a living WebGL surface
  // (scripts/webgl/projectMesh.js); hovering a node names it, clicking opens it.
  // The same pieces are listed below as plain links, for keyboards, crawlers and no-WebGL.
  // projects: every concept as a real preview on a grid (it used to be a 3D mesh to hover), each opening
  // its case study or the live concept
  function meshPage(lang) {
    const m = site[lang].mesh; const a = site[lang].art; const i = idx(lang);
    const d = site[lang].home.doors;
    const grid = art.map((p, k) => {
      const t = p[lang];
      const cs = hasCase(lang, p) ? casePath(lang, p) : "";
      const own = cs || `/art-de-la-difference/${p.slug}/`;
      return `            <figure class="lift-work" data-kind="${esc(p.kind)}"><a href="${own}"${cs ? "" : ' target="_blank" rel="noopener" data-barba-prevent'}${ev("concept-open", "projects")} data-track-project="${esc(p.slug)}"><img src="/art/previews/${p.slug}.webp" alt="${esc(`${p.client}, ${t.sector}`)}" width="1440" height="900" decoding="async"${k > 3 ? ' loading="lazy"' : ""} /></a><figcaption><span class="lift-work-tag">${pad(k + 1)} · ${esc(a["kind_" + p.kind])}</span> ${esc(p.client)} · ${esc(t.sector)} <span class="lift-work-go">${esc(cs ? m.open_case : m.open_live)} ${cs ? "→" : "↗"}</span></figcaption></figure>`;
    }).join("\n");
    const ld = graph(
      org(lang),
      {
        "@type": "CollectionPage", name: m.title, description: m.desc, url: url("mesh", lang), inLanguage: lang,
        hasPart: art.map((p) => ({ "@type": "CreativeWork", name: `${p.client} — ${p[lang].sector}`, url: SITE + (hasCase(lang, p) ? casePath(lang, p) : `/art-de-la-difference/${p.slug}/`), creator: { "@id": SITE + "/#organization" } })),
      },
      crumbs([site[lang].ui.nav.home, url("home", lang)], [a.h1, url("art", lang)], [m.h1, url("mesh", lang)]),
    );
    const main = `${liftHero({
      kicker: `${a.note} ${pad(art.length)}`,
      h1: m.h1,
      sub: d.work_lead,
      cta: [PATHS.contact[i], a.cta, ev("quote-cta", "hero")],
      secondary: [PATHS.art[i], m.to_art],
    })}

      <section class="work-index" id="index" aria-labelledby="mesh-index-h">
        <div class="shell">
          <h2 class="visually-hidden" id="mesh-index-h">${esc(m.index_h)}</h2>
          <div class="work-grid work-grid-all">
${grid}
          </div>
        </div>
      </section>

${ctaSection(lang, { h: a.cta_h, button: a.cta })}`;
    const head = headTag({ lang, title: m.title, desc: m.desc, canon: PATHS.mesh[i], altFr: PATHS.mesh[0], altEn: PATHS.mesh[1], ld });
    return page({ head, lang, ns: "mesh", pageKey: "mesh", main });
  }

  // case study: the story behind one showcase piece, its art direction and a link to the live concept
  function caseStudy(lang, p, k) {
    const a = site[lang].art; const ui = site[lang].ui; const i = idx(lang);
    const t = p[lang]; const cs = t.case;
    const own = casePath(lang, p);
    const other = lang === "fr" ? "en" : "fr";
    const prev = `/art/previews/${p.slug}`;
    const live = `/art-de-la-difference/${p.slug}/`;
    const body = cs.sections.map(([h, x]) => `          <h2>${esc(h)}</h2>\n          ${bodyHtml(x)}`).join("\n");
    const listed = art.filter((q) => hasCase(lang, q));
    const at = listed.indexOf(p);
    const [before, after] = [listed[(at - 1 + listed.length) % listed.length], listed[(at + 1) % listed.length]];
    const service = PATHS[p.service] && site[lang][p.service] ? [PATHS[p.service][i], site[lang][p.service].label] : [PATHS.services[i], ui.nav.services];
    const spec = [
      [a.case_sector, esc(t.sector)], [a.case_year, esc(p.year)], [a.case_kind, esc(a["kind_" + p.kind])],
      [a.case_type, p.type.map(esc).join(", ")],
      [a.case_palette, p.palette.map((h) => `<span class="case-swatch" style="--sw:${esc(h)}" title="${esc(h)}"></span>`).join("") + ` <span class="case-hex">${p.palette.map(esc).join(" · ")}</span>`],
    ].map(([dt, dd]) => `            <div data-line><dt>${esc(dt)}</dt><dd>${dd}</dd></div>`).join("\n");
    const ld = graph(
      {
        "@type": "CreativeWork", name: `${p.client} — ${t.sector}`, headline: cs.title, description: cs.desc, inLanguage: lang,
        url: SITE + own, image: SITE + prev + ".webp", dateCreated: p.year, genre: a.case_kicker,
        creator: { "@id": SITE + "/#organization" }, isPartOf: { "@type": "CollectionPage", name: a.h1, url: url("art", lang) },
      },
      crumbs([ui.nav.home, url("home", lang)], [a.h1, url("art", lang)], [p.client, SITE + own]),
    );
    const main = `      <div class="read-progress" aria-hidden="true"></div>
      <article class="article case" data-gl="off" style="--accent:${esc(p.accent)}">
        <header class="article-head shell">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="${PATHS.home[i]}">${esc(ui.nav.home)}</a>, <a href="${PATHS.art[i]}">${esc(a.h1)}</a></nav>
          <p class="lockup-brand">${stamp(a.case_kicker, `${pad(k + 1)}/${pad(art.length)}`)} <span>${esc(t.sector)}</span></p>
          <h1 class="article-title" data-split>${esc(p.client)}</h1>
          <p class="case-line" data-line>${esc(t.line)}</p>
        </header>
        <figure class="case-frame shell">
          <video muted loop playsinline autoplay preload="metadata" poster="${prev}.webp" width="1440" height="900" aria-label="${esc(`${p.client}, ${t.sector}`)}"><source src="${prev}.webm" type="video/webm" /><source src="${prev}.mp4" type="video/mp4" /></video>
          <figcaption><a class="tlink" href="${live}" target="_blank" rel="noopener" data-barba-prevent><span class="tlink-label">${esc(a.case_open)}</span><span class="tlink-arrow" aria-hidden="true">↗</span></a></figcaption>
        </figure>
        <div class="article-body">
          <p class="article-intro">${esc(cs.intro)}</p>
${body}
          <p class="case-note">${esc(a.case_note)}</p>
        </div>
        <section class="case-spec shell" aria-labelledby="spec-h">
          <h2 class="footer-h" id="spec-h">${esc(a.case_spec)}</h2>
          <dl>
${spec}
          </dl>
        </section>
        <nav class="case-pager shell" aria-label="${esc(a.h1)}">
          <a href="${casePath(lang, before)}"><span>← ${esc(a.case_prev)}</span><strong>${esc(before.client)}</strong></a>
          <a href="${PATHS.art[i]}"><span>${esc(a.case_back)}</span></a>
          <a href="${casePath(lang, after)}"><span>${esc(a.case_next)} →</span><strong>${esc(after.client)}</strong></a>
        </nav>
        <aside class="article-cta shell">
          <h2>${esc(a.case_cta_h)}</h2>
          <div class="cta-links">${link(PATHS.contact[i], a.cta)} ${link(service[0], service[1])}</div>
        </aside>
      </article>`;
    const head = headTag({
      lang, title: cs.title, desc: cs.desc, canon: own, ld, ogType: "article",
      altFr: hasCase("fr", p) ? casePath("fr", p) : null, altEn: hasCase("en", p) ? casePath("en", p) : null,
    });
    return page({ head, lang, ns: "article", pageKey: "art", switchTo: hasCase(other, p) ? casePath(other, p) : PATHS.art[idx(other)], main });
  }

  function blogIndex(lang) {
    const b = site[lang].blog; const i = idx(lang);
    const list = blog[lang];
    const rows = list.map((a, n) => `          <li data-line><a class="post-row" href="${artPath(lang, a)}" data-cursor="${CURSOR[lang].read}">
            <span class="post-num">${pad(n + 1)}</span>
            <span class="post-title">${esc(a.title)}</span>
            <span class="post-desc">${esc(a.desc)}</span>
            <span class="post-meta"><time datetime="${esc(a.date)}">${esc(a.date)}</time> ${b.read ? `· ${esc(b.read)} →` : ""}</span>
          </a></li>`).join("\n");
    const ld = {
      "@context": "https://schema.org", "@type": "Blog", name: b.h1, url: SITE + PATHS.blog[i],
      publisher: { "@id": SITE + "/#organization" }, inLanguage: lang,
      blogPost: list.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: SITE + artPath(lang, a), datePublished: a.date })),
    };
    const main = `      <section class="page-hero blog-head" data-gl="off">
        <div class="shell">
          <p class="lockup-brand">${stamp("Blog", b.kicker)} <span>${esc(b.by)}</span></p>
          <h1 class="lockup-h1 page-title" data-split>${esc(b.h1)}</h1>
          <div class="page-hero-foot" data-line><p class="hero-sub">${esc(b.lead)}</p><span class="sec-count" aria-hidden="true">(${pad(list.length)})</span></div>
        </div>
      </section>
      <section class="shell blog-list" aria-label="${esc(b.h1)}">
        <ol class="post-rows">
${rows}
        </ol>
      </section>`;
    const head = headTag({ lang, title: b.title, desc: b.desc, canon: PATHS.blog[i], altFr: PATHS.blog[0], altEn: PATHS.blog[1], ld });
    return page({ head, lang, ns: "blog", pageKey: "blog", main });
  }

  // "2 décembre 2026" / "2 December 2026"
  const longDate = (lang, iso) =>
    new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
  // price guides: the short answer right under the headline (starting price, reply time, the proof row) and one
  // real button to the form, tracked like every other quote button. It sits after </header>, in its own section:
  // the automatic funnel-click (scripts/sections/common.js funnelPlace) reads any header as "nav"
  const answerBox = (lang, x) => `        <section class="answer-wrap shell" id="guide-answer" aria-labelledby="guide-answer-h">
          <div class="answer-box">
            <p class="lift-kicker" id="guide-answer-h"><i aria-hidden="true"></i>${esc(x.kicker)}</p>
            <p class="answer-text">${esc(x.text)}</p>
            <ul class="lift-proof">${site[lang].ui.proof.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            <div class="lift-actions">${btn(PATHS.contact[idx(lang)], x.button, ev("quote-cta", "guide-answer"))}</div>
          </div>
        </section>`;

  // landing pages that list this article among their related posts
  const landingsFor = (lang, a) =>
    Object.keys(LANDINGS).filter((k) => site[lang][k]?.posts.includes(a.id)).map((k) => [PATHS[k][idx(lang)], site[lang][k].label]);

  function article(lang, a) {
    const t = site[lang]; const b = t.blog; const i = idx(lang);
    const sib = partner(lang, a);
    const own = artPath(lang, a);
    const altFr = lang === "fr" ? own : sib ? artPath("fr", sib) : null;
    const altEn = lang === "en" ? own : sib ? artPath("en", sib) : null;
    const body = a.sections.map(([h, c]) => `          <h2>${esc(h)}</h2>\n          ${bodyHtml(c)}`).join("\n")
      + (a.faq ? `\n          <h2>${esc(a.faq_h || "FAQ")}</h2>\n` + a.faq.map(([q, r]) => `          <h3 class="article-q">${esc(q)}</h3>\n          ${bodyHtml(r)}`).join("\n") : "");
    // analytics: which articles send readers to Engineering (pilots, contact)
    const artEv = ` data-track="article-to-engineering" data-track-article="${esc(a.slug)}"`;
    const bodyTracked = body.replace(/<a href="(\/engineering[^"]*)"/g, (_, h) => `<a href="${h}"${artEv}`);
    const ctaEv = (href) => ` data-track="article-cta" data-track-article="${esc(a.slug)}" data-track-href="${esc(href)}"`;
    const modified = a.updated || a.date;
    const ld = graph(
      {
        "@type": "BlogPosting", headline: a.title, description: a.desc, inLanguage: lang,
        datePublished: a.date, dateModified: modified, mainEntityOfPage: SITE + own, image: SITE + G.ogImage,
        author: { "@id": SITE + "/#organization" }, publisher: { "@id": SITE + "/#organization" },
      },
      crumbs([b.home, SITE + PATHS.home[i]], ["Blog", SITE + PATHS.blog[i]], [a.title, SITE + own]),
      ...(a.faq ? [faqLd(a.faq.map(([q, r]) => [q, r.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")]))] : []),
    );
    const switchTo = lang === "fr" ? (altEn || PATHS.blog[1]) : (altFr || PATHS.blog[0]);
    const main = `      <div class="read-progress" aria-hidden="true"></div>
      <article class="article" data-gl="off">
        <header class="article-head shell">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="${PATHS.home[i]}">${esc(b.home)}</a>, <a href="${PATHS.blog[i]}">Blog</a></nav>
          <h1 class="article-title" data-split>${esc(a.h1)}</h1>
          <p class="meta" data-line><time datetime="${esc(a.date)}">${esc(a.date)}</time>${a.updated ? `<span>${esc(b.updated)} <time datetime="${esc(a.updated)}">${esc(longDate(lang, a.updated))}</time></span>` : ""}<span>${esc(b.by)}</span></p>
        </header>${a.answer ? `
${answerBox(lang, a.answer)}` : ""}
        <div class="article-body">
          <p class="article-intro">${esc(a.intro)}</p>
${bodyTracked}
        </div>
        <aside class="article-cta shell">
          <h2>${esc(a.cta_h || b.cta_h)}</h2>
          <div class="cta-links">${a.cta_links
            ? a.cta_links.map(([href, label]) => link(href, label, (/^https:/.test(href) ? ' target="_blank" rel="noopener"' : "") + ctaEv(href))).join(" ")
            : `${link(PATHS.contact[i], b.cta)} ${landingsFor(lang, a).map(([href, label]) => link(href, label)).join(" ") || link(PATHS.services[i], t.ui.nav.services)}`}</div>
        </aside>
      </article>`;
    const head = headTag({ lang, title: a.seo_title || `${a.title} – ${G.name}`, desc: a.desc, canon: own, altFr, altEn, ld, ogType: "article" });
    return page({ head, lang, ns: "article", pageKey: "blog", switchTo, main });
  }

  // last change of a generated file: today if this run rewrites it, else its last commit
  const today = new Date().toISOString().slice(0, 10);
  function lastmod(files, file) {
    if (!file) return today;
    const abs = join(root, file);
    if (files[file] !== undefined && (!existsSync(abs) || readFileSync(abs, "utf8") !== files[file])) return today;
    try {
      return execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { cwd: root, encoding: "utf8" }).trim() || today;
    } catch {
      return today;
    }
  }
  // route -> generated file (the engineering app is prebuilt into public/engineering)
  const fileOf = (files, u) => {
    const p = u.slice(1);
    if (u.startsWith("/engineering/")) return `public/${p}index.html`;
    return [`${p}.html`, `${p}index.html`, `${p}/index.html`].find((f) => files[f] !== undefined);
  };

  function sitemap(files) {
    const entries = [];
    for (const page of ["home", "services", ...Object.keys(LANDINGS).filter((k) => site.fr[k] && site.en[k]), "art", "mesh", "blog", "contact", "careers", "founder"]) {
      entries.push({ fr: PATHS[page][0], en: PATHS[page][1], ...(EN_DEFAULT.has(page) && { xdef: "en" }) });
    }
    for (const p of art) {
      if (hasCase("fr", p) || hasCase("en", p)) entries.push({ fr: hasCase("fr", p) ? casePath("fr", p) : null, en: hasCase("en", p) ? casePath("en", p) : null });
    }
    for (const r of ENGINEERING_ROUTES) {
      // Engineering sells worldwide in English: its x-default is the English page (agency pages keep French)
      entries.push({ fr: PATHS.engineering[0] + (r && `${r}/`), en: PATHS.engineering[1] + (r && `${engEn(r)}/`), xdef: "en" });
    }
    const seen = new Set();
    for (const lang of LANGS) {
      for (const a of blog[lang]) {
        if (seen.has(a.id)) continue;
        seen.add(a.id);
        const sib = partner(lang, a);
        const fa = lang === "fr" ? a : sib; const ea = lang === "en" ? a : sib;
        entries.push({
          fr: fa ? artPath("fr", fa) : null, en: ea ? artPath("en", ea) : null,
          lastmod: (fa || ea).updated || (fa || ea).date,
        });
      }
    }
    let x = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
    for (const e of entries) {
      for (const u of [e.fr, e.en]) {
        if (!u) continue;
        x += `  <url>\n    <loc>${esc(SITE + u)}</loc>\n    <lastmod>${esc(e.lastmod || lastmod(files, fileOf(files, u)))}</lastmod>\n`;
        if (e.fr) x += `    <xhtml:link rel="alternate" hreflang="fr" href="${esc(SITE + e.fr)}"/>\n`;
        if (e.en) x += `    <xhtml:link rel="alternate" hreflang="en" href="${esc(SITE + e.en)}"/>\n`;
        x += `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(SITE + (e.xdef === "en" && e.en ? e.en : e.fr || e.en))}"/>\n  </url>\n`;
      }
    }
    return x + "</urlset>\n";
  }

  // ---------- llms.txt: plain-text map of the site for AI assistants (llmstxt.org) ----------
  const plain = (s) => String(s).replace(/\[\[(.+?)\]\]/g, "$1").replace(/\s+\n/g, "\n").trim();
  const shortTitle = (s) => plain(s).replace(/\s*[–|]\s*KOYOTEC$/, "");
  const landingKeys = (lang) => Object.keys(LANDINGS).filter((k) => site[lang][k]);
  const LLMS = {
    en: { pages: "Pages", services: "Services", blog: "Articles", concepts: "Concept work" },
    fr: { pages: "Pages", services: "Services", blog: "Articles", concepts: "Concepts" },
  };

  // engineering pages listed in llms.txt next to the engineering home
  const ENG_LLMS = {
    fr: [
      ["/engineering/cloud/", "Cloud Tunisie & France", "Consultant AWS en Tunisie, migration cloud et équipe AWS nearshore pour la France, expliqués simplement."],
      ["/engineering/cloud-costs/aws-cost-audit/", "Audit des coûts AWS", "Audit des coûts AWS en 2 semaines, à partir de votre Cost and Usage Report : économies classées par effort, risque et montant mensuel. Prix fixe."],
      ["/engineering/medalydridi/", "Med Ali Dridi, fondateur", "Fondateur de KOYOTEC, ingénieur cloud et DevOps, stratège business IA et cloud : parcours, conférences et profils."],
    ],
    en: [
      ["/engineering/en/cloud/", "Cloud in Tunisia & France", "AWS consulting, cloud migration in Tunisia and a nearshore AWS team for France, explained plainly."],
      ["/engineering/en/cloud-costs/aws-cost-audit/", "AWS cost optimization audit", "A 2-week AWS cost optimization audit from your Cost and Usage Report: savings ranked by effort, risk and monthly amount. Read-only access, fixed price."],
      ["/engineering/en/medalydridi/", "Med Ali Dridi, founder", "Founder of KOYOTEC, cloud & DevOps engineer and AI/cloud business strategist: path, talks and public profiles."],
    ],
  };

  function llmsTxt() {
    const e = site.en; const f = e.founder;
    const facts = [
      ...(G.founded ? [`Founded: ${G.founded}`] : []),
      `Address: ${G.addressLine || [G.street, G.city, G.postalCode].filter(Boolean).join(", ")}, Tunisia`,
      `Founder: ${plain(f.h1)}, ${plain(f.role)} (${url("founder", "en")})`,
      ...f.stats.filter(([, l]) => /project|startup/i.test(l)).map(([n, l]) => `${n} ${l}`),
      "Languages: French, Arabic, English",
      ...(G.priceFrom ? [`Pricing: websites from ${G.priceFrom} TND in Tunisia${G.priceFromUsd ? `, from $${G.priceFromUsd} for clients abroad` : ""}, free quote within 24 hours`] : []),
      `Services: ${e.home.cards.map(([n]) => n).join(", ")}`,
      `Engineering arm (Koyotec Engineering): ${e.home.engineering.items.map(([n]) => n).join(", ")}`,
      `Contact: ${G.email}, ${G.phoneDisplay}, ${url("contact", "en")}`,
      `Careers: spontaneous applications for both arms at ${url("careers", "en")} (${G.careersEmail})`,
    ];
    const item = (href, title, desc) => `- [${shortTitle(title)}](${href}): ${plain(desc)}`;
    const section = (lang) => {
      const t = site[lang]; const L = LLMS[lang];
      return [
        `## ${L.pages} (${lang === "fr" ? "français" : "English"})`, "",
        item(url("home", lang), t.home.title, t.home.desc),
        item(url("services", lang), t.services.title, t.services.desc),
        item(url("founder", lang), t.founder.title, t.founder.desc),
        item(url("contact", lang), t.contact.title, t.contact.desc),
        item(url("careers", lang), t.careers.title, t.careers.desc),
        item(url("engineering", lang), t.home.engineering.kicker, t.home.engineering.lead),
        ...ENG_LLMS[lang].map(([path, title, desc]) => item(SITE + path, title, desc)),
        "", `### ${L.services}`, "",
        ...landingKeys(lang).map((k) => item(url(k, lang), t[k].title, t[k].desc)),
        "", `### ${L.blog}`, "",
        ...blog[lang].map((a) => item(SITE + artPath(lang, a), a.title, a.desc)),
        "", `### ${L.concepts}`, "",
        item(url("art", lang), t.art.title, t.art.desc),
        "",
      ].join("\n");
    };
    return [
      `# ${G.name}`, "",
      `> ${plain(e.home.org_desc || e.home.desc)}`, "",
      plain(e.home.lead), "",
      ...facts.map((x) => `- ${x}`), "",
      `Full text of the main pages: ${SITE}/llms-full.txt`, "",
      section("en"),
      section("fr"),
    ].join("\n");
  }

  function llmsFull() {
    const facts = (t) => (t.home.facts ? [`### ${plain(t.home.facts_h)}`, "", ...t.home.facts.map(([k, v]) => `- ${plain(k)}: ${plain(v)}`), ""] : []);
    const choose = (x) => (x ? [`### ${plain(x.h)}`, "", plain(x.lead), "", ...x.items.map(([a, b]) => `- ${plain(a)}: ${plain(b)}`), "", ...(x.outro ? [plain(x.outro), ""] : [])] : []);
    const qa = (items) => items.map(([q, a]) => `**${plain(q)}**\n${plain(a)}`).join("\n\n");
    const out = [`# ${G.name}: full text`, "", `> ${plain(site.en.home.org_desc || site.en.home.desc)}`, ""];
    for (const lang of LANGS) {
      const t = site[lang];
      out.push(
        `## ${shortTitle(t.home.title)}`, `URL: ${url("home", lang)}`, "",
        plain(t.home.lead), "", ...t.home.about.map(plain).flatMap((p) => [p, ""]),
        ...t.home.points.map(([a, b]) => `- ${plain(a)}: ${plain(b)}`), "",
        ...facts(t),
        ...choose(t.home.choose),
        `### ${plain(t.home.faq_h)}`, "", qa(t.home.faq), "",
      );
      for (const k of landingKeys(lang)) {
        const l = t[k];
        out.push(
          `## ${shortTitle(l.title)}`, `URL: ${url(k, lang)}`, "",
          plain(l.intro), "",
          ...l.sections.flatMap(([h, b]) => [`### ${plain(h)}`, "", plain(b), ""]),
          ...(l.faq_agency ? [`### ${plain(l.faq_agency_h)}`, "", qa(l.faq_agency), ""] : []),
          `### ${plain(l.faq_h)}`, "", qa(l.faq), "",
        );
      }
      for (const a of blog[lang]) {
        out.push(
          `## ${plain(a.title)}`, `URL: ${SITE + artPath(lang, a)}`, `Date: ${a.updated || a.date}`, "",
          plain(a.intro), "",
          ...a.sections.flatMap(([h, b]) => [`### ${plain(h)}`, "", plain(b), ""]),
        );
      }
    }
    return out.join("\n");
  }

  // ---------- assemble ----------
  const files = {
    "index.html": home("fr"), "en/index.html": home("en"),
    "services.html": services("fr"), "en/services.html": services("en"),
    "contact.html": contact("fr"), "en/contact.html": contact("en"),
    "carrieres.html": careers("fr"), "en/careers.html": careers("en"),
    "art-de-la-difference.html": artPage("fr"), "en/art-of-difference.html": artPage("en"),
    "projets.html": meshPage("fr"), "en/projects.html": meshPage("en"),
    "blog/index.html": blogIndex("fr"), "en/blog/index.html": blogIndex("en"),
    "medalydridi.html": founder("fr"), "en/medalydridi.html": founder("en"),
  };
  for (const lang of LANGS) {
    for (const k of Object.keys(LANDINGS)) {
      if (site[lang][k]) files[PATHS[k][idx(lang)].slice(1) + ".html"] = landing(lang, k);
    }
    art.forEach((p, k) => {
      if (hasCase(lang, p)) files[casePath(lang, p).slice(1) + ".html"] = caseStudy(lang, p, k);
    });
    for (const a of blog[lang]) {
      files[`${lang === "fr" ? "blog" : "en/blog"}/${a.slug}.html`] = article(lang, a);
    }
  }

  files["public/llms.txt"] = llmsTxt();
  files["public/llms-full.txt"] = llmsFull();
  files["public/sitemap.xml"] = sitemap(files);

  if (!write) return { files, removed: [] };

  // write atomically, then drop article files that no longer exist in the content
  for (const [path, html] of Object.entries(files)) {
    const full = join(root, path);
    mkdirSync(dirname(full), { recursive: true });
    const tmp = full + ".tmp";
    writeFileSync(tmp, html);
    renameSync(tmp, full);
  }
  const removed = [];
  for (const dir of ["blog", "en/blog", ...CASE_BASE.map((b) => b.slice(1, -1))]) {
    const abs = join(root, dir);
    if (!existsSync(abs)) continue;
    for (const f of readdirSync(abs)) {
      if (f.endsWith(".html") && !files[`${dir}/${f}`]) {
        unlinkSync(join(abs, f));
        removed.push(`${dir}/${f}`);
      }
    }
  }
  return { files, removed };
}

// CLI: node cms/generate.mjs
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { files, removed } = generate();
  console.log(`generated ${Object.keys(files).length} files` + (removed.length ? `, removed ${removed.join(", ")}` : ""));
}
