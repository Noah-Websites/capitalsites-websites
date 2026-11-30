/**
 * ONE real contact-form submission on production (owner-approved TEST), with analytics allowed, to confirm:
 * FormSubmit delivery (check Gmail afterwards), the /thanks page, and that generate_lead fires with no personal
 * data. Google Analytics hits are intercepted and answered locally, so the test lead never reaches GA4.
 *
 *   NODE_PATH=<playwright node_modules> node scripts/qa/lead-e2e.cjs https://www.capitalsites.ca [landing-url] [--dry-run]
 *
 * landing-url: where the visitor arrives, such as the Meta ad's destination with its campaign tags (fill in
 * Meta's {{...}} parameters first). Only its path and query are used, on the base URL. Default
 * /contact?service=fix. From another page the script clicks through to the contact form like a visitor. It
 * prints the campaign tags the form picked up; they arrive as the last rows of the email.
 * --dry-run: everything but the send. The POST to FormSubmit is caught in the browser and printed instead.
 */
const { chromium } = require("playwright");

const BASE = (process.argv[2] || "").replace(/\/$/, "");
const args = process.argv.slice(3);
const DRY = args.includes("--dry-run");
if (!/^https:\/\//.test(BASE) && !(DRY && /^http:\/\/localhost(:\d+)?$/.test(BASE))) {
  console.error("Usage: node scripts/qa/lead-e2e.cjs <https-base-url> [landing-url] [--dry-run]");
  process.exit(2);
}
const target = new URL(args.find((a) => !a.startsWith("--")) || "/contact?service=fix", BASE);
const LANDING = BASE + target.pathname + target.search;
const stamp = new Date().toISOString().replace(/\.\d+Z$/, "Z");
const TEST = {
  name: "TEST - CapitalSites lead tracking check",
  business: "TEST (please ignore)",
  email: "capitalsitesottawa@gmail.com",
  message: `TEST ONLY: post-deploy check of the contact form and lead tracking, sent ${stamp} from ${BASE}. Not a customer: exclude from all lead, revenue and conversion reporting. No action needed.`,
};

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => localStorage.setItem("cs-analytics-consent-v1", "granted"));
  const hits = [];
  await ctx.route(/^https:\/\/([a-z0-9-]+\.)*(google-analytics\.com|analytics\.google\.com)\/g\/collect/, (route) => {
    const r = route.request();
    hits.push(`${r.url()}\n${r.postData() || ""}`);
    return route.fulfill({ status: 204, body: "" });
  });
  let posted = null;
  if (DRY)
    await ctx.route(/^https:\/\/formsubmit\.co\//, (route) => {
      posted = [...new URLSearchParams(route.request().postData() || "")];
      // Stand in for FormSubmit's redirect to _next, so /thanks and generate_lead are still exercised.
      return route.fulfill({ status: 200, contentType: "text/html", body: `<script>location.replace(${JSON.stringify(BASE + "/thanks")})</script>` });
    });
  const page = await ctx.newPage();
  await page.goto(LANDING, { waitUntil: "load" });
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  if (!/^\/contact\/?$/.test(new URL(page.url()).pathname)) {
    await page.locator('main a[href^="/contact"]').first().click();
    await page.waitForURL(/\/contact/);
    await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  }
  if (/[?&]utm_/.test(LANDING)) await page.waitForSelector("[data-testid=attribution-field]", { state: "attached", timeout: 8000 }).catch(() => {});
  const campaignTags = await page.$$eval("[data-testid=attribution-field]", (els) => Object.fromEntries(els.map((e) => [e.name, e.value])));
  if (!(await page.$eval("#package", (el) => el.value))) await page.selectOption("#package", { index: 1 });
  await page.fill("#name", TEST.name);
  await page.fill("#business", TEST.business);
  await page.fill("#email", TEST.email);
  await page.fill("#message", TEST.message);
  const sentAt = new Date();
  await page.locator("form button[type=submit]").first().click(); // the one real submission (caught in a dry run)
  await page.waitForURL(/\/thanks(\?|$)/, { timeout: 60000 }).catch(() => null);
  await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
  const t0 = Date.now();
  const leadHit = () => hits.find((h) => /en=generate_lead/.test(h));
  while (!leadHit() && Date.now() - t0 < 15000) await new Promise((r) => setTimeout(r, 250));
  const lead = leadHit();
  const line = lead ? lead.split("\n").find((l) => /en=generate_lead/.test(l)) || lead.split("\n")[0] : "";
  const params = Object.fromEntries([...new URLSearchParams(line.includes("?") ? line.split("?")[1] : line)].filter(([k]) => /^ep\./.test(k)));
  const all = hits.join("\n");
  const pii = [TEST.name, TEST.email, "TEST ONLY", "%40", "@"].filter((t) => all.includes(t) || all.includes(encodeURIComponent(t)));
  console.log(JSON.stringify({
    dryRun: DRY,
    landing: LANDING,
    campaignTagsOnForm: campaignTags,
    ...(DRY ? { postedFields: posted && posted.map(([k, v]) => (/^utm_|^_|^service$|^package$/.test(k) ? `${k}=${v}` : k)) } : { sentAtUtc: sentAt.toISOString() }),
    landedOn: page.url(),
    heading: await page.locator("h1").first().textContent().catch(() => null),
    generateLead: !!lead,
    leadParams: params,
    hitsIntercepted: hits.length,
    personalDataInHits: pii,
  }, null, 1));
  if (DRY) console.log("\nDry run: the POST to FormSubmit was caught in the browser. Nothing was sent.");
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
