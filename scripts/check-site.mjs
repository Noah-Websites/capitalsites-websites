#!/usr/bin/env node
/**
 * Search, link and wording check of the built site. No browser or network needed.
 *
 *   npm run build && node scripts/check-site.mjs
 *
 * Every prerendered page: one h1, no skipped heading levels, title and description present, unique and within
 * length, canonical matches the path, share image exists, JSON-LD parses (and has no price, rating, address or FAQ
 * markup), images have alt text, labels and ids are sound, and every internal link and #anchor resolves.
 * Sitemap: exactly the indexable pages. Wording: claims the company rules don't allow (CLAUDE.md).
 * Unpublished concept pages must not be linked or listed.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const app = join(root, ".next/server/app");
const ORIGIN = "https://www.capitalsites.ca";
const problems = [];
const bad = (page, msg) => problems.push(`${page}: ${msg}`);

const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
const decode = (s) =>
  s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const attr = (tag, name) => decode(tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "");

const pages = new Map();
for (const f of walk(app).filter((f) => f.endsWith(".html"))) {
  const rel = relative(app, f).replace(/\.html$/, "");
  if (rel.startsWith("_")) continue;
  pages.set(rel === "index" ? "/" : `/${rel}`, readFileSync(f, "utf8"));
}

const BANNED = [
  [/AI[- ]powered/i, "“AI-powered”"],
  [/\bguaranteed?\b/i, "a guarantee"],
  // The founder approved one wording, as an aim and never a promise: "We aim to reply/answer ... within two business days".
  [/24 hours|(?<!\bWe aim to (?:reply|answer)[^.]{0,30} )within (one|two|1|2) business days?/i, "a response-time promise"],
  [/free website(?! audit| (&|&amp;|and) business technology assessment)/i, "a “free website”"],
  [/\b(trusted by|award-winning|#1|industry[- ]leading|world-class)\b/i, "an unsupported claim"],
  [/\b\d+(\.\d+)?% of (customers|businesses|people|contractors|leads|calls)/i, "an unsourced statistic"],
];
// The founder's cleanup of December 28, 2026: said once, on How it works, and nowhere else.
const RETIRED = [/where we are today/i, /\bcertif(ied|ication)/i, /no (contractor )?customers? yet/i, /haven.t tested/i, /prototype/i, /Premium Website|Digital Care|Quote Follow-up|Estimate Request Setup|\bpilot\b/i];
const NO_SCHEMA = /"(Offer|Product|FAQPage|AggregateRating|Review|PostalAddress|SearchAction|price|telephone|streetAddress|geo|sameAs)"/;

// The founder's own details: real values or nothing, a photo without hidden data, and only our own booking page.
const founder = JSON.parse(readFileSync(join(root, "src/data/founder.json"), "utf8"));
const given = Object.values(founder).flatMap((v) => (v ? Object.values(v) : []));
if (given.some((v) => (typeof v === "string" ? !v.trim() : !(v > 0)))) bad("founder.json", "an empty value");
if (/\[|\]|\bSAMPLE\b|TODO|TBD|XXX|lorem|placeholder|coming soon|goes here|example\.(com|org)/.test(given.join("\n")) || /lorem|placeholder|coming soon|goes here/i.test(given.join("\n")))
  bad("founder.json", "placeholder text");
if (founder.photo) {
  // Compared with the folder's own list, because a Mac ignores upper and lower case and the live server doesn't.
  const name = founder.photo.src.replace(/^\//, "");
  if (!/^\/[\w-]+\.(jpg|png|webp)$/.test(founder.photo.src) || !readdirSync(join(root, "public")).includes(name)) bad("founder.json", "the photo is not a file in public/");
  else {
    const bytes = readFileSync(join(root, "public", name));
    if (["Exif\0\0", "eXIf", "EXIF", "ns.adobe.com/xap", "XML:com.adobe.xmp", "Photoshop 3.0"].some((m) => bytes.includes(m, 0, "latin1"))) bad(name, "hidden photo data, which can include a location");
  }
}
if (founder.booking) {
  if (!/^https:\/\/calendly\.com\/capitalsitesottawa\/[\w-]+$/.test(founder.booking.url)) bad("founder.json", "not our own booking page");
  if (/\/website-consult$/.test(founder.booking.url)) bad("founder.json", "that is the 15-minute website call, not a contractor call");
}

const titles = new Map();
const descriptions = new Map();
const idsOf = new Map([...pages].map(([p, h]) => [p, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const linked = new Map();
const indexable = new Set();

for (const [path, html] of pages) {
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
  const metas = [...html.matchAll(/<meta\s[^>]*>/g)].map((m) => m[0]);
  const meta = (key) => attr(metas.find((m) => attr(m, "name") === key || attr(m, "property") === key) ?? "", "content");
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const description = meta("description");
  const noindex = /noindex/.test(meta("robots"));
  const gone = /<html id="__next_error__"/.test(html) || body.includes("This page could not be found");
  if (gone) continue; // an unpublished concept: a 404
  if (!noindex) indexable.add(path);

  if (!title) bad(path, "no title");
  if (title.length > 60) bad(path, `title is ${title.length} characters: ${title}`);
  if (!description) bad(path, "no description");
  if (description.length > 155) bad(path, `description is ${description.length} characters`);
  if (titles.has(title)) bad(path, `same title as ${titles.get(title)}`);
  if (descriptions.has(description)) bad(path, `same description as ${descriptions.get(description)}`);
  titles.set(title, path);
  descriptions.set(description, path);

  const canonical = attr(html.match(/<link rel="canonical"[^>]*>/)?.[0] ?? "", "href").replace(/\/$/, "");
  if (canonical !== `${ORIGIN}${path}`.replace(/\/$/, "")) bad(path, `canonical is ${canonical || "missing"}`);
  const image = meta("og:image");
  if (!image.startsWith(ORIGIN) || !existsSync(join(root, "public", new URL(image).pathname))) bad(path, `share image missing: ${image}`);

  const heads = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  if (heads.filter((h) => h === 1).length !== 1) bad(path, `${heads.filter((h) => h === 1).length} h1 elements`);
  heads.forEach((h, i) => i > 0 && h > heads[i - 1] + 1 && bad(path, `heading jumps from h${heads[i - 1]} to h${h}`));

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      bad(path, "JSON-LD does not parse");
    }
    if (NO_SCHEMA.test(m[1])) bad(path, `JSON-LD has markup we don't use: ${m[1].match(NO_SCHEMA)[0]}`);
  }

  for (const m of body.matchAll(/<img\s[^>]*>/g)) if (!/\salt="/.test(m[0])) bad(path, "image without alt");
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  new Set(ids.filter((id, i) => ids.indexOf(id) !== i)).forEach((id) => bad(path, `duplicate id ${id}`));
  for (const m of body.matchAll(/<(?:input|textarea|select)\s[^>]*>/g)) {
    const t = m[0];
    if (/type="(hidden|radio|checkbox)"/.test(t) || /name="_honey"/.test(t)) continue;
    const id = attr(t, "id");
    if (!(id && body.includes(`for="${id}"`)) && !/aria-label/.test(t)) bad(path, `field without a label: ${attr(t, "name") || id}`);
  }

  for (const m of body.matchAll(/<a\s[^>]*>/g)) {
    const href = attr(m[0], "href");
    if (!href) bad(path, "link without an address");
    if (/calendly\.com\/.*website-consult/.test(href)) bad(path, "links to the website call, which is no longer offered");
    if (/^https?:/.test(href) && /target="_blank"/.test(m[0]) && !/noopener/.test(m[0])) bad(path, `new-tab link without noopener: ${href}`);
    if (!/^[/#]/.test(href)) continue;
    const [rest, hash] = href.split("#");
    const target = rest.split("?")[0] || path;
    if (target.startsWith("/demos/")) {
      if (!existsSync(join(root, "public", target))) bad(path, `dead link ${href}`);
      continue;
    }
    if (!pages.has(target)) bad(path, `dead link ${href}`);
    else if (hash && !idsOf.get(target).has(hash)) bad(path, `dead anchor ${href}`);
    if (target !== path) linked.set(target, (linked.get(target) ?? new Set()).add(path));
  }

  const text = decode(body.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ") + ` ${title} ${description}`;
  // The one answer about experience and connections may say it, once.
  const rest = path === "/how-it-works" ? text.replace(/haven.t tested a connection/i, "") : text;
  for (const re of RETIRED) if (re.test(rest)) bad(path, `retired wording: “${rest.match(re)[0]}”`);
  for (const [re, what] of BANNED) if (re.test(text)) bad(path, `wording: ${what}: “${text.slice(Math.max(0, text.search(re) - 40), text.search(re) + 50)}”`);
}

const sitemap = [...readFileSync(join(app, "sitemap.xml.body"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const p of sitemap) if (!p.startsWith("/demos/") && !indexable.has(p)) bad("sitemap", `${p} isn't an indexable page`);
for (const p of indexable) if (!sitemap.includes(p)) bad("sitemap", `${p} is missing`);
if (new Set(sitemap).size !== sitemap.length) bad("sitemap", "lists a page twice");
for (const p of indexable) if (p !== "/" && !linked.get(p)?.size) bad(p, "no page links here");

console.log(`Pages checked: ${pages.size} (${indexable.size} indexable). Sitemap entries: ${sitemap.length}. Titles: ${titles.size} unique.`);
if (problems.length) {
  console.error(`FAIL: ${problems.length} problem(s)`);
  problems.forEach((p) => console.error(`  ${p}`));
  process.exit(1);
}
console.log("PASS");
