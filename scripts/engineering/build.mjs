// Builds the Koyotec Engineering site (engineering/, Next static export) into public/engineering/.
// The app is configured for its sub-path (basePath "/engineering" in engineering/next.config.mjs),
// so unlike the showcase pieces its output needs no rebasing.
// Usage: node scripts/engineering/build.mjs
import { execSync } from "node:child_process";
import { existsSync, rmSync, cpSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = join(ROOT, "engineering");
const DEST = join(ROOT, "public/engineering");

const sh = (cmd) => execSync(cmd, { cwd: SRC, stdio: "inherit", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } });

if (!existsSync(join(SRC, "node_modules"))) sh("npm install --no-audit --no-fund --loglevel=error");
sh("npx next build");

rmSync(DEST, { recursive: true, force: true });
cpSync(join(SRC, "out"), DEST, { recursive: true, filter: (f) => !f.endsWith(".DS_Store") });
// The static export has a single root layout, which renders <html lang="fr">. English pages only fix it
// in the browser (HtmlLang), so crawlers would read French: set lang="en" in the shipped HTML of /en/.
let relang = 0;
const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) {
      const html = readFileSync(p, "utf8");
      const fixed = html.replace(/<html lang="fr"/, '<html lang="en"');
      if (fixed !== html) { writeFileSync(p, fixed); relang++; }
    }
  }
};
walk(join(DEST, "en"));
console.log(`✓ engineering -> ${relative(ROOT, DEST)} (lang="en" set on ${relang} English pages)`);
