/**
 * Release control for AI products. Reads the built pages and makes sure that none offers a product that the product
 * registry doesn't call released. Run after `npm run build`; exits 1 on any problem.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { PRODUCT_IDS, resolveProduct } from "../src/lib/lifecycle.ts";

const registry = JSON.parse(readFileSync("src/data/registry/products.json", "utf8"));
const problems = [];
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
const main = (html) => html.slice(html.indexOf("<main"), html.indexOf("</main>"));

const say = (m) => problems.push(m);

// Since the site serves contractors, no product has a page. A page may come back only with a release (see the registry README).
try {
  if (readdirSync(".next/server/app/products").length) say("a product page was built, but no product is released");
} catch {
  // no folder: as intended
}
const redirects = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8")).redirects;
for (const source of ["/products", "/products/:slug"]) if (!redirects.some((r) => r.source === source && r.destination === "/custom-ai")) say(`${source} doesn't redirect to /custom-ai`);

// The enquiry form's public list names no product.
const contact = readFileSync(".next/server/app/contact.html", "utf8");
for (const id of PRODUCT_IDS) if (contact.includes(`<option value="${resolveProduct(registry, id).name}"`)) say(`contact form lists ${id}`);

// Withdrawn by the founder, so no page may show them again.
const WITHDRAWN = [/AI Assistant Setup/i, /(book|setup)[^.]{0,80}(December|Dec\.?) 23|(December|Dec\.?) 23(?!, 2026)/i];

// Nowhere on the site may an unreleased product be called available.
const pages = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) pages.push(p);
  }
})(".next/server/app");
const unreleased = PRODUCT_IDS.map((id) => resolveProduct(registry, id)).filter((p) => p.state !== "commercially-released");
for (const file of pages) {
  const raw = readFileSync(file, "utf8").replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, " ");
  // The booking option still submits its old value; only that attribute may carry the date.
  const shown = raw.replace(/value="Online Booking \(setups from December 23\)"/g, "");
  for (const w of WITHDRAWN) if (w.test(shown)) problems.push(`${file}: withdrawn wording "${shown.match(w)[0]}"`);
  const words = text(main(raw));
  if (/"@type":"(Product|Offer|SoftwareApplication)"/.test(raw)) say(`${file}: product or offer structured data`);
  for (const p of unreleased) {
    const m = words.match(new RegExp(`${p.name} (is|are) (now )?(available|live|ready|released)|${p.name}[^.]{0,40}\\$\\s?\\d`, "i"));
    if (m) problems.push(`${file}: "${m[0]}"`);
  }
}

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join("\n"));
  process.exit(1);
}
console.log(`PASS: no product page or option is public (registry revision ${registry.revision}); ${pages.length} pages checked for early claims.`);
