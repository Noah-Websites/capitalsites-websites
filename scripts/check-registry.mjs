/**
 * Release control for AI products. Reads the built pages and compares them with the product registry, so a page can
 * never say more than the registry allows. Run after `npm run build`; exits 1 on any problem.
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

/** Words that would sell, promise or commit. Never allowed while a product is unreleased. */
const SELLING = /\b(buy|order now|add to cart|checkout|purchase(?! orders?\b)|subscribe|sign up|free trial|start (your )?trial|get started|pay now|available now|in stock|book a demo)\b/i;

for (const id of PRODUCT_IDS) {
  const p = resolveProduct(registry, id);
  const file = `.next/server/app/products/${id}.html`;
  let html;
  try {
    html = main(readFileSync(file, "utf8"));
  } catch {
    problems.push(`${id}: page not built`);
    continue;
  }
  const say = (m) => problems.push(`${id}: ${m}`);
  const words = text(html);
  if (!html.includes(`data-lifecycle="${p.state}"`)) say(`page doesn't carry state ${p.state}`);
  if (!words.includes(p.policy.label)) say(`label "${p.policy.label}" missing`);
  if (!words.includes(p.policy.statement)) say("status statement missing");
  if (!p.policy.mayShowPrice && /\$\s?\d/.test(words)) say("shows a price");
  if (!p.policy.mayShowValidated && !words.includes("Validated so far: nothing yet")) say("doesn't say that nothing is validated");
  if (p.state !== "commercially-released" && SELLING.test(words)) say(`selling words: "${words.match(SELLING)[0]}"`);
  if (/"@type":"(Product|Offer|SoftwareApplication)"/.test(html)) say("has product or offer structured data");
  if (/<form|calendly\.com|stripe\.com|paypal\.com/i.test(html)) say("has a form, booking or payment link");
  const ctas = [...html.matchAll(/href="([^"]+)"[^>]*data-cta="primary"|data-cta="primary"[^>]*href="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
  // The registry marks internal prototypes "Not offered": their page has no enquiry button at all.
  const notOffered = /^not offered/i.test(registry.products.find((x) => x.id === id)?.intendedCustomer ?? "");
  if (notOffered && !words.includes("We don't offer this to customers")) say("doesn't say that it isn't offered");
  if (notOffered && ctas.length) say("invites an enquiry although it isn't offered");
  if (notOffered) continue;
  const allowed = p.state === "temporarily-suspended" ? ["/contact?service=custom-ai"] : [`/contact?service=${id}`, "/contact?service=custom-ai"];
  if (!ctas.length) say("no enquiry button");
  for (const c of ctas) if (!allowed.includes(c)) say(`button goes to ${c}`);
}

// Withdrawn by the founder, so no page may show them again.
const WITHDRAWN = [/AI Assistant Setup/i, /(December|Dec\.?) 23/i];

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
  for (const p of unreleased) {
    const m = words.match(new RegExp(`${p.name} (is|are) (now )?(available|live|ready|released)|${p.name}[^.]{0,40}\\$\\s?\\d`, "i"));
    if (m) problems.push(`${file}: "${m[0]}"`);
  }
}

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join("\n"));
  process.exit(1);
}
console.log(`PASS: ${PRODUCT_IDS.length} product pages match registry revision ${registry.revision}; ${pages.length} pages checked for early claims.`);
