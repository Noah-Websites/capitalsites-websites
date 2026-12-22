/**
 * End-to-end check of the AI-first site in installed Chrome. Sends nothing: every request that leaves localhost is
 * blocked, and the enquiry form's request is answered here. Usage (release-check.sh runs it for you):
 *   NODE_PATH=<toolkit>/node_modules node scripts/qa/ai-first-e2e.cjs http://localhost:3100 <screenshot folder>
 */
const playwright = require("playwright");
const fs = require("fs");
const BASE = process.argv[2] || "http://localhost:3100";
const SHOTS = process.argv[3] || "reports/shots";
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
fs.mkdirSync(SHOTS, { recursive: true });

const results = [];
async function check(name, fn) {
  try {
    await fn();
    results.push(true);
    console.log(`PASS ${name}`);
  } catch (e) {
    results.push(false);
    console.log(`FAIL ${name}: ${String(e.message).split("\n")[0]}`);
  }
}
const ok = (v, m) => {
  if (!v) throw new Error(m);
};

(async () => {
  // BROWSER=firefox or webkit runs the same checks in that engine, once Playwright has it installed.
  const engine = process.env.BROWSER || "chrome";
  const browser = engine === "chrome" ? await playwright.chromium.launch({ channel: "chrome", args: ["--proxy-server=http://127.0.0.1:9"] }) : await playwright[engine].launch();
  console.log(`Browser: ${engine} ${browser.version()}`);
  // Second lock in Chrome: anything that got past the blocking below would hit a dead proxy (localhost skips it).
  const outside = [];
  const posts = [];
  const open = async (width, height = 900, extra = {}) => {
    const ctx = await browser.newContext({ viewport: { width, height }, ...extra });
    await ctx.route("**/*", (route) => {
      const url = route.request().url();
      if (new URL(url).origin === new URL(BASE).origin || url.startsWith("data:")) return route.continue();
      if (url.includes("formsubmit.co")) {
        posts.push(Object.fromEntries(new URLSearchParams(route.request().postData() || "")));
        return route.fulfill({ status: 200, contentType: "text/html", body: "<title>held</title>held" });
      }
      outside.push(url);
      return route.abort();
    });
    return ctx.newPage();
  };

  const page = await open(1440);
  const xml = await (await page.request.get(`${BASE}/sitemap.xml`)).text();
  const routes = [...xml.matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname).filter((p) => !p.startsWith("/demos/"));

  if (routes.length < 35) throw new Error(`only ${routes.length} pages in the sitemap`);

  await check(`${routes.length} pages load without script errors, overflow or accessibility violations at 375 and 1440`, async () => {
    const bad = [];
    for (const width of [375, 1440]) {
      const p = await open(width);
      p.on("pageerror", (e) => bad.push(`${p.url()} ${e.message}`));
      for (const r of routes) {
        const res = await p.goto(BASE + r, { waitUntil: "load" });
        if (!res.ok()) bad.push(`${r} ${res.status()}`);
        if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) bad.push(`${r} overflows at ${width}`);
        await p.evaluate(AXE);
        const v = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ["violations"] })).violations.map((x) => x.id));
        if (v.length) bad.push(`${r} at ${width}: ${v}`);
      }
      await p.context().close();
    }
    ok(!bad.length, bad.join("; "));
  });

  await check("old addresses still work", async () => {
    for (const [from, to] of [["/silentstack", "/services"], ["/silentstack/x", "/services"], ["/portfolio/ironhill", "/demos/ironhill/index.html"]]) {
      await page.goto(BASE + from);
      ok(new URL(page.url()).pathname === to, `${from} went to ${page.url()}`);
    }
  });

  await check("the example works by keyboard and sends nothing", async () => {
    await page.goto(BASE);
    const approve = page.getByRole("button", { name: "Approve the reply" });
    await approve.focus();
    await page.keyboard.press("Enter");
    ok((await page.getByTestId("verdict").innerText()).startsWith("Approved"), "no result shown");
    ok(await page.evaluate(() => document.activeElement !== document.body), "focus was lost");
    await page.getByRole("button", { name: "Supplier invoice" }).click();
    ok(await page.getByRole("button", { name: "Approve without a PO" }).isVisible(), "example didn't switch");
  });

  await check("product page to enquiry keeps the product and the campaign tags", async () => {
    await page.goto(`${BASE}/products/ai-lead-manager?utm_source=meta&utm_medium=paid&utm_campaign=qa`);
    await page.getByRole("link", { name: "Register interest" }).first().click();
    await page.waitForURL("**/contact?service=ai-lead-manager");
    await page.fill("#name", "TEST - QA");
    await page.fill("#business", "Test business");
    await page.fill("#email", "test@example.com");
    await page.fill("#message", "Held locally");
    await page.getByRole("button", { name: "Send message" }).click();
    await page.waitForFunction(() => document.title === "held");
    const p = posts.at(-1);
    ok(p.service === "ai-lead-manager" && p.package === "AI Lead Manager", JSON.stringify(p));
    ok(p.utm_source === "meta" && p.utm_campaign === "qa", "campaign tags missing");
  });

  await check("the form keeps typed text, refuses blanks and offers no booking beside a product", async () => {
    await page.goto(`${BASE}/contact?service=fix`);
    await page.fill("#message", "Keep me");
    await page.getByRole("banner").getByRole("link", { name: "Request a consultation" }).click();
    await page.waitForURL("**/contact?service=custom-ai");
    ok((await page.inputValue("#message")) === "Keep me", "typed text was lost");
    await page.fill("#name", "   ");
    ok(await page.$eval("#name", (e) => !e.checkValidity()), "a blank name was accepted");
    await page.goto(`${BASE}/contact?service=ai-receptionist`);
    ok(!(await page.locator('main a[href*="calendly"]').count()), "booking link beside a product");
  });

  await check("no product page offers a price, booking or payment", async () => {
    for (const r of routes.filter((x) => /^\/products\/./.test(x))) {
      await page.goto(BASE + r);
      const main = page.locator("main");
      ok(!/\$\d/.test(await main.innerText()), `${r} shows a price`);
      const links = await main.locator("a").evaluateAll((a) => a.map((x) => x.getAttribute("href")));
      ok(!links.some((h) => /calendly|stripe|paypal/.test(h)), `${r} links to booking or payment`);
    }
  });

  await check("withdrawn offers stay withdrawn, and old links still work", async () => {
    await page.goto(`${BASE}/contact?service=ai-assistant`);
    ok((await page.inputValue("#package")) === "Not sure yet", "old AI Assistant Setup link");
    await page.goto(`${BASE}/contact?service=ai-workforce`);
    ok((await page.inputValue("#package")) === "Custom AI consultation", "old AI Workforce link");
    await page.goto(`${BASE}/contact?service=booking`);
    ok((await page.inputValue("#package")) === "Online Booking (setups from December 23)", "booking value changed");
    ok(!/December 23/.test(await page.locator("main").innerText()), "the old booking date is visible");
    await page.goto(`${BASE}/products/ai-workforce`);
    ok(!(await page.locator('main a[href^="/contact"]').count()), "AI Workforce invites an enquiry");
  });

  await check("the phone menu opens, closes with Escape and returns focus", async () => {
    const p = await open(375, 667);
    await p.goto(BASE);
    await p.getByRole("button", { name: "Open menu" }).click();
    ok(await p.locator("#mobile-menu").isVisible(), "menu didn't open");
    await p.keyboard.press("Escape");
    ok(!(await p.locator("#mobile-menu").isVisible()), "menu stayed open");
    ok((await p.evaluate(() => document.activeElement.getAttribute("aria-label"))) === "Open menu", "focus not returned");
    await p.context().close();
  });

  for (const [w, h, name] of [[1440, 900, "desktop"], [390, 844, "mobile"]]) {
    const p = await open(w, h, { reducedMotion: "reduce" });
    for (const r of ["/", "/custom-ai", "/custom-ai/industries/contractors", "/products", "/products/ai-document-processor", "/services", "/pricing", "/about", "/contact?service=custom-ai"]) {
      await p.goto(BASE + r);
      await p.screenshot({ path: `${SHOTS}/${name}-${r.replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "") || "home"}.png`, fullPage: true });
    }
    await p.context().close();
  }

  await check("nothing outside this computer was contacted", async () => ok(!outside.length, [...new Set(outside)].join(", ")));
  await browser.close();
  const failed = results.filter((r) => !r).length;
  console.log(`${results.length - failed} passed, ${failed} failed. Screenshots: ${SHOTS}`);
  process.exit(failed ? 1 : 0);
})();
