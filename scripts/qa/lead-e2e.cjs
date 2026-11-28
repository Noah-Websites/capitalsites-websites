/**
 * ONE real contact-form submission on production (owner-approved TEST), with analytics allowed, to confirm:
 * FormSubmit delivery (check Gmail afterwards), the /thanks page, and that generate_lead fires with no personal
 * data. Google Analytics hits are intercepted and answered locally, so the test lead never reaches GA4.
 *
 *   NODE_PATH=<playwright node_modules> node scripts/qa/lead-e2e.cjs https://www.capitalsites.ca
 */
const { chromium } = require("playwright");

const BASE = (process.argv[2] || "").replace(/\/$/, "");
if (!/^https:\/\//.test(BASE)) {
  console.error("Usage: node scripts/qa/lead-e2e.cjs <https-base-url>");
  process.exit(2);
}
const stamp = new Date().toISOString().replace(/\.\d+Z$/, "Z");
const TEST = {
  name: "TEST - CapitalSites GA4 deploy check",
  business: "TEST (please ignore)",
  email: "capitalsitesottawa@gmail.com",
  message: `TEST ONLY: post-deploy check of the contact form and lead tracking, sent ${stamp} from ${BASE}. No action needed.`,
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
  const page = await ctx.newPage();
  await page.goto(`${BASE}/contact?service=fix`, { waitUntil: "load" });
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  await page.fill("#name", TEST.name);
  await page.fill("#business", TEST.business);
  await page.fill("#email", TEST.email);
  await page.fill("#message", TEST.message);
  const sentAt = new Date();
  await page.locator("form button[type=submit]").first().click(); // the one real submission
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
    sentAtUtc: sentAt.toISOString(),
    landedOn: page.url(),
    heading: await page.locator("h1").first().textContent().catch(() => null),
    generateLead: !!lead,
    leadParams: params,
    hitsIntercepted: hits.length,
    personalDataInHits: pii,
  }, null, 1));
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
