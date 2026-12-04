// Builds every variant folder (A, B, C, ...) into _site/<folder>/ and copies the
// landing page with links to them. Run: node build-pages.mjs
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const out = path.join(root, "_site");
const variants = fs
  .readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^[A-Z][0-9]?$/.test(d.name))
  .filter((d) => fs.existsSync(path.join(root, d.name, "package.json")))
  .map((d) => d.name)
  .sort();

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const v of variants) {
  const dir = path.join(root, v);
  console.log(`\n=== Variant ${v} ===`);
  if (!fs.existsSync(path.join(dir, "node_modules"))) {
    execSync("npm install --no-audit --no-fund", { cwd: dir, stdio: "inherit" });
  }
  execSync(`npx vite build --base ./ --outDir "${path.join(out, v)}" --emptyOutDir`, {
    cwd: dir,
    stdio: "inherit",
  });
}

fs.copyFileSync(path.join(root, "pages-index.html"), path.join(out, "index.html"));
fs.writeFileSync(path.join(out, ".nojekyll"), "");
console.log(`\nDone: ${variants.join(", ")} -> _site/`);
