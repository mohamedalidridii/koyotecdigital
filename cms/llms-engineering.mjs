// llms-full.txt: plain text of the Engineering pages whose copy lives in engineering/src/content instead of
// content/site.json (today the custom-software and mobile-app pages). The text is the page copy, unchanged:
// to change a claim, change the page, then run `npm run generate`.
//
// Those files are data-only ES modules in a package.json without "type", and generate.mjs is also loaded by
// vite.config.js. Importing them would print a Node warning on every run and fail on older Node versions, so
// they are evaluated here instead.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

function loadCopy(root, file) {
  const path = join(root, "engineering/src/content", file);
  const src = readFileSync(path, "utf8");
  const exportLine = /^export default (\w+);\s*$/m;
  if (!exportLine.test(src)) throw new Error(`llms-engineering: ${file} no longer ends with "export default <name>;"`);
  const sandbox = { exports: {} };
  vm.runInNewContext(src.replace(exportLine, "exports.default = $1;"), sandbox, { filename: path });
  return sandbox.exports.default;
}

// the French copy uses non-breaking spaces; a plain-text file gets ordinary ones
const t = (s) => String(s).replace(/[  ]/g, " ").replace(/\s+/g, " ").trim();

// lines for llms-full.txt: one section per page. `urls` maps a page key ("software", "mobile") to its address
// in this language, in the order the pages should appear.
export function softwareLlmsSections(root, lang, urls) {
  const copy = loadCopy(root, `software.${lang}.js`).software;
  const out = [];
  for (const [key, url] of Object.entries(urls)) {
    const p = copy.pages[key];
    const c = p.compare;
    out.push(
      `## ${t(p.metaTitle).replace(/\s*\|\s*Koyotec$/i, "")}`, `URL: ${url}`, "",
      t(p.lead), "", t(copy.common.reassure), "",
      `### ${t(p.services.title)}`, "", ...p.services.items.map((i) => `- ${t(i.title)}: ${t(i.copy)}`), "",
      `### ${t(p.when.title)}`, "", ...p.when.paras.flatMap((x) => [t(x), ""]),
      `### ${t(c.title)}`, "", t(c.intro), "",
      ...c.rows.flatMap((r) => [`- ${t(r.label)}`, `  - ${t(c.columns[0])}: ${t(r.cells[0])}`, `  - ${t(c.columns[1])}: ${t(r.cells[1])}`]),
      "", t(c.note), "",
      `### ${t(p.process.processTitle)}`, "", t(p.process.processCopy), "",
      ...p.process.process.map((s, i) => `${i + 1}. ${t(s.title)}: ${t(s.copy)}`), "",
      `### ${t(p.faq.title)}`, "",
      p.faq.items.map((q) => `**${t(q.question)}**\n${q.answer.map(t).join("\n")}`).join("\n\n"), "",
    );
  }
  return out;
}
