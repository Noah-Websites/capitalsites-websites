/**
 * End-to-end check of the site, in installed Chrome unless BROWSER says otherwise. Sends nothing: every request that leaves localhost is
 * blocked, and the enquiry form's request is answered here. Usage (release-check.sh runs it for you):
 *   NODE_PATH=<toolkit>/node_modules node scripts/qa/ai-first-e2e.cjs http://localhost:3100 <screenshot folder>
 */
const playwright = require("playwright");
const fs = require("fs");
const founder = require("../../src/data/founder.json");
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
  // With the Mac's display off, WebKit sends every mouse click to the wrong place, and good pages look broken.
  {
    const p = await browser.newPage();
    await p.setContent("<script>addEventListener('mousedown', (e) => (document.title = `${e.clientX},${e.clientY}`))</script>");
    await p.mouse.click(200, 100);
    if ((await p.title()) !== "200,100") {
      console.log(`FAIL test browser: a click at 200,100 arrived at ${await p.title()}. Turn the display on and run this again.`);
      await browser.close();
      process.exit(1);
    }
    await p.close();
  }
  // Second lock in Chrome: anything that got past the blocking below would hit a dead proxy (localhost skips it).
  const outside = [];
  const posts = [];
  const paths = [];
  let sendMode = "held";
  let lastKeys = [];
  const open = async (width, height = 900, extra = {}) => {
    const ctx = await browser.newContext({ viewport: { width, height }, ...extra });
    await ctx.route("**/*", async (route) => {
      const url = route.request().url();
      if (new URL(url).origin === new URL(BASE).origin || url.startsWith("data:")) return route.continue();
      if (new URL(url).hostname === "formsubmit.co") {
        const sent = new URLSearchParams(route.request().postData() || "");
        posts.push(Object.fromEntries(sent));
        paths.push(new URL(url).pathname);
        lastKeys = [...sent.keys()]; // in order, repeats included
        if (sendMode === "slow-thanks") await new Promise((r) => setTimeout(r, 1500));
        if (sendMode === "slow-fail") {
          await new Promise((r) => setTimeout(r, 1200));
          return route.abort("connectionreset").catch(() => {}); // the visitor may have left already
        }
        if (sendMode === "fail") return route.abort("connectionreset");
        if (sendMode === "hang") return; // never answers
        // What a visitor met on December 28, 2026: Cloudflare's own error page instead of the form service.
        if (sendMode === "host-error") return route.fulfill({ status: 522, contentType: "text/html", body: "<title>Host Error</title>" });
        // The answers seen from the real service that day. "held" is a refusal, so the visitor stays on the form.
        const success = String(sendMode.endsWith("thanks"));
        return route.fulfill({ status: 200, headers: { "content-type": "text/html; charset=UTF-8", "access-control-allow-origin": "*" }, body: JSON.stringify({ success, message: "" }) });
      }
      outside.push(url);
      return route.abort();
    });
    const p = await ctx.newPage();
    // Pages arrive prebuilt, and a form becomes live a moment later. Reading it before that gives random results.
    const goto = p.goto.bind(p);
    p.gotoEarly = goto; // without the wait
    p.goto = async (url, options) => {
      const response = await goto(url, options);
      await p.waitForFunction(() => {
        const form = document.querySelector("form[data-lead-form]");
        return !form || Object.keys(form).some((k) => k.startsWith("__reactProps"));
      });
      await p.waitForTimeout(100); // the service in the link, and anything kept from a failed send
      return response;
    };
    return p;
  };

  // A visitor sees the send fail before going anywhere. Moving on while it is still under way makes two page loads collide.
  const failSend = async (p, press) => {
    sendMode = "fail";
    posts.length = 0;
    const failed = p.waitForEvent("requestfailed", { predicate: (r) => r.method() === "POST", timeout: 15000 });
    await press();
    await failed;
    ok(posts.length === 1, `${posts.length} sends before the failure`);
    await p.getByTestId("email-instead").waitFor();
  };

  const page = await open(1440);
  const xml = await (await page.request.get(`${BASE}/sitemap.xml`)).text();
  const routes = [...xml.matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname).filter((p) => !p.startsWith("/demos/"));

  if (routes.length < 13) throw new Error(`only ${routes.length} pages in the sitemap`);

  await check(`${routes.length} pages load without script errors, overflow or accessibility violations at 320, 375, 768 and 1440`, async () => {
    const bad = [];
    for (const width of [320, 375, 768, 1440]) {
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
    const moved = {
      "/services": ["/custom-ai", "/hvac-automation", "/products", "/products/ai-lead-manager", "/solutions/contractors", "/custom-ai/reduce-admin-work", "/custom-ai/industries/contractors"],
      "/how-it-works": ["/custom-ai/how-we-work", "/faq", "/custom-ai/connect-your-software"],
      "/contact": ["/assessment"],
      "/": ["/demo"],
      "/resources/hvac-office-work-to-automate": ["/resources"],
      "/resources/stop-missing-customer-enquiries": ["/custom-ai/capture-every-enquiry"],
      "/websites": ["/services/website-repair", "/services/small-business-websites", "/services/online-booking", "/pricing", "/audit", "/portfolio", "/portfolio/ironhill", "/demos/ironhill/index.html", "/demos/maison-noir/index.html",
        "/silentstack", "/silentstack/x", "/solutions", "/solutions/automotive", "/resources/contact-form-not-sending-email", "/resources/online-booking-with-google-calendar", "/resources/small-business-website-checklist"],
    };
    for (const [from, to] of Object.entries(moved).flatMap(([to, list]) => list.map((from) => [from, to]))) {
      const first = await page.request.get(`${BASE}${from}?utm_source=qa`, { maxRedirects: 0 });
      ok(first.status() === 308, `${from} answered ${first.status()}`);
      await page.goto(`${BASE}${from}?utm_source=qa`);
      const now = new URL(page.url());
      ok(now.pathname === to && now.searchParams.get("utm_source") === "qa", `${from} went to ${page.url()}`);
    }
  });

  await check("the example works by keyboard, keeps focus and can start again", async () => {
    await page.goto(BASE);
    await page.getByRole("button", { name: "Approve for quoting" }).focus();
    await page.keyboard.press("Enter");
    ok((await page.getByTestId("decision").innerText()).startsWith("Approved"), "no result shown");
    ok((await page.evaluate(() => document.activeElement.textContent.trim())) === "Start again", "focus was lost");
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: "Not now" }).click();
    ok((await page.getByTestId("decision").innerText()).startsWith("Not quoted"), "the second choice did nothing");
  });

  await check("the home page says what we build, the example is labelled, and the price is the approved sentence", async () => {
    await page.goto(BASE);
    const text = (await page.locator("main").innerText()).replace(/\s+/g, " ");
    ok(text.includes("We build custom AI and automation software for contractors, designed around how your office works."), "the offer line is missing");
    ok(text.includes("One example of what we can build, with made-up details."), "the example isn't labelled");
    ok(text.includes("From $750 CAD setup. Running costs and any ongoing support are quoted before you agree."), "the price wording changed");
    ok((text.match(/\$/g) || []).length === 1, "another price is on the home page");
  });

  await check("the questions open by keyboard, and links to them land on them", async () => {
    await page.goto(`${BASE}/faq`);
    ok(page.url().endsWith("/how-it-works#questions"), page.url());
    const first = page.locator("details").first();
    await first.locator("summary").focus();
    await page.keyboard.press("Enter");
    ok(await first.locator("p").isVisible(), "the answer didn't open");
  });

  const sendState = (p) => p.evaluate(() => {
    const b = document.querySelector("form[data-lead-form] button[type=submit]");
    return { button: b.textContent, busy: b.getAttribute("aria-disabled"), disabled: b.disabled, focused: document.activeElement === b, status: document.querySelector("[data-testid=send-status]").textContent };
  });
  const ORDER = "_captcha,_subject,_template,_next,_honey,service,package,name,business_name,email,current_website,message";
  const person = { "#name": "TEST - QA", "#business": "Test business", "#email": "test@example.com", "#message": "Held locally" };
  const sendHeld = async (p) => {
    sendMode = "held";
    const before = posts.length;
    await p.locator("form[data-lead-form] button[type=submit]").click();
    await p.getByTestId("email-instead").waitFor();
    ok(posts.length === before + 1 && paths.at(-1) === "/ajax/capitalsitesottawa@gmail.com", `sent ${posts.length - before} times, to ${paths.at(-1)}`);
    return posts.at(-1);
  };

  await check("from Services to an enquiry: phone, trade, software and campaign tags arrive, in the agreed order", async () => {
    const p = await open(1280);
    await p.goto(`${BASE}/services?utm_source=meta&utm_medium=social&utm_campaign=qa`);
    await p.locator("main").getByRole("link", { name: "Send a message" }).first().click();
    await p.waitForURL("**/contact?service=custom-ai");
    for (const [k, v] of Object.entries(person)) await p.fill(k, v);
    await p.fill("#phone", "613-555-0142 | call");
    await p.selectOption("#trade", "HVAC");
    await p.fill("#software", "Jobber | QuickBooks");
    const sent = await sendHeld(p);
    ok(sent.service === "custom-ai" && sent.package === "Custom AI consultation" && sent.phone?.trim() === "613-555-0142" && sent.industry === "HVAC" && sent.current_software === "Jobber / QuickBooks", JSON.stringify(sent));
    ok(sent.utm_source === "meta" && sent.utm_campaign === "qa", "campaign tags missing");
    ok(lastKeys.join().startsWith(`${ORDER},phone,industry,current_software,utm_source`), `fields: ${lastKeys}`);
    await p.context().close();
  });

  await check("the contractor questions are optional, and never travel with another service", async () => {
    const p = await open(1280);
    await p.goto(`${BASE}/contact?service=custom-ai`);
    for (const [k, v] of Object.entries(person)) await p.fill(k, v);
    await p.fill("#software", "   ");
    await sendHeld(p);
    ok(lastKeys.join() === ORDER, `blank answers were sent: ${lastKeys}`);
    await p.goto(`${BASE}/contact?service=custom-ai`);
    await p.selectOption("#trade", "Plumbing");
    await p.selectOption("#package", "Website Fix");
    ok(!(await p.getByTestId("contractor-questions").count()), "still shown for a website fix");
    for (const [k, v] of Object.entries(person)) await p.fill(k, v);
    await sendHeld(p);
    ok(lastKeys.join() === ORDER, `fields: ${lastKeys}`);
    await p.context().close();
  });

  await check("the contractor answers survive a failed send", async () => {
    const p = await open(375);
    await p.goto(`${BASE}/contact?service=fix`);
    await p.selectOption("#package", "Custom AI consultation");
    for (const [k, v] of Object.entries(person)) await p.fill(k, v);
    await p.selectOption("#trade", "Electrical");
    await p.fill("#software", "Excel");
    await p.fill("#phone", "613-555-0142");
    await failSend(p, () => p.evaluate(() => document.querySelector("form[data-lead-form]").requestSubmit()));
    await p.goto(`${BASE}/contact?service=fix`);
    await p.waitForFunction(() => document.querySelector("#trade")?.value === "Electrical" && document.querySelector("#software").value === "Excel");
    const sent = await sendHeld(p);
    ok(sent.phone === "613-555-0142" && sent.industry === "Electrical" && sent.current_software === "Excel" && sent.message === "Held locally", JSON.stringify(sent));
    await p.context().close();
  });

  await check("Back and Forward: pages, the link's service and the kept text stay right", async () => {
    const p = await open(1280);
    await p.goto(`${BASE}/services`);
    await p.locator("main").getByRole("link", { name: "Send a message" }).first().click();
    await p.waitForURL("**/contact?service=custom-ai");
    await p.waitForFunction(() => document.querySelector("#package").value === "Custom AI consultation");
    await p.goBack();
    await p.waitForURL("**/services");
    ok((await p.locator("h1").innerText()).includes("Office work"), "Back showed another page");
    await p.goForward();
    await p.waitForURL("**/contact?service=custom-ai");
    await p.waitForFunction(() => document.querySelector("#package")?.value === "Custom AI consultation");
    for (const [k, v] of Object.entries(person)) await p.fill(k, v);
    await p.selectOption("#trade", "HVAC");
    await failSend(p, () => p.evaluate(() => document.querySelector("form[data-lead-form]").requestSubmit()));
    // Straight to another page, then Back and Forward over it.
    await p.goto(`${BASE}/contact?service=custom-ai`);
    await p.goto(`${BASE}/about`);
    await p.goBack();
    await p.waitForFunction(() => document.querySelector("#message")?.value === "Held locally" && document.querySelector("#trade")?.value === "HVAC");
    ok((await sendState(p)).busy === null, "the button stayed locked");
    await p.goForward();
    await p.waitForURL("**/about");
    await p.goBack();
    await p.waitForFunction(() => document.querySelector("#message")?.value === "Held locally");
    await p.context().close();
  });

  await check("no AI product is listed, and an old product link still works", async () => {
    const p = await open(1280);
    const listed = () => p.locator("#package option").allTextContents();
    await p.goto(`${BASE}/contact`);
    ok(!(await listed()).some((x) => /AI (Lead|Receptionist|Admin|Document|Sales|Business|Customer|Workforce)/.test(x)), (await listed()).join());
    await p.goto(`${BASE}/contact?service=ai-lead-manager`);
    await p.waitForFunction(() => document.querySelector("#package").value === "AI Lead Manager");
    const info = await p.locator("#service-info").innerText();
    ok(/ready-made product/.test(info) && !/building|in development|for sale/i.test(info), info);
    for (const [k, v] of Object.entries(person)) await p.fill(k, v);
    const sent = await sendHeld(p);
    ok(sent.service === "ai-lead-manager" && sent.package === "AI Lead Manager", JSON.stringify(sent));
    ok(lastKeys.join() === ORDER, `fields: ${lastKeys}`);
    await p.context().close();
  });

  await check("the form keeps typed text, refuses blanks and lists only what we offer; the free call stays beside it", async () => {
    await page.goto(`${BASE}/contact?service=fix`);
    await page.fill("#message", "Keep me");
    await page.evaluate(() => window.next.router.push("/contact?service=custom-ai")); // as a link inside the site does
    await page.waitForURL("**/contact?service=custom-ai");
    await page.waitForFunction(() => document.querySelector("#package").value === "Custom AI consultation");
    ok((await page.inputValue("#message")) === "Keep me", "typed text was lost");
    await page.fill("#name", "   ");
    ok(await page.$eval("#name", (e) => !e.checkValidity()), "a blank name was accepted");
    for (const q of ["", "?service=fix", "?service=custom-ai"]) {
      await page.goto(`${BASE}/contact${q}`);
      const values = await page.locator("#package option").evaluateAll((o) => o.map((x) => x.value).filter(Boolean));
      ok(values.join() === "Custom AI consultation,Website Fix,Website Plan,Not sure yet", values.join());
      const call = page.locator('main a[href*="calendly"]');
      ok((await call.count()) === 1 && (await call.getAttribute("href")) === founder.booking.url, `wrong booking link at /contact${q}`);
    }
  });

  await check("every button to book a call opens our contractor call, safely", async () => {
    for (const r of routes) {
      await page.goto(BASE + r);
      const links = await page.locator('a[href*="calendly"]').evaluateAll((a) => a.map((x) => [x.href, x.rel, x.target]));
      ok(links.length >= 1 && links.every(([h, rel, t]) => h.split("?")[0] === founder.booking.url && rel.includes("noopener") && t === "_blank"), `${r}: ${JSON.stringify(links)}`);
    }
  });

  // The enquiry form: one send per message, clear feedback, and a button that always comes back.
  const FORMS = [
    // Arrives for one service and picks another: the choice must survive a failed send.
    { path: "/contact?service=fix", pick: "Custom AI consultation", button: "Request my free call", fill: { "#name": "TEST - QA", "#business": "Test business", "#email": "test@example.com", "#message": "Held locally" } },
  ];
  const fillForm = async (p, f) => {
    if (f.pick) await p.selectOption("#package", f.pick);
    for (const [k, v] of Object.entries(f.fill)) await p.fill(k, v);
    for (const [k, v] of Object.entries(f.fill)) ok((await p.inputValue(k)) === v, `${k} didn't take the typed text`);
  };

  for (const f of FORMS) {
    const name = f.path.split("?")[0];
    for (const width of [375, 1440]) {
      await check(`${name} at ${width}: repeat clicks send once, and the button comes back when the wait is over`, async () => {
        const p = await open(width);
        await p.clock.install();
        await p.goto(BASE + f.path);
        await fillForm(p, f);
        sendMode = "hang";
        posts.length = 0;
        const button = p.locator("form[data-lead-form] button[type=submit]");
        ok((await button.textContent()) === f.button, "unexpected button text");
        await button.focus();
        await p.keyboard.press("Enter");
        await p.waitForFunction(() => document.querySelector("[data-testid=send-status]").textContent.startsWith("Sending"));
        await p.evaluate(() => { const b = document.querySelector("form[data-lead-form] button[type=submit]"); b.click(); b.click(); b.form.requestSubmit(); });
        const during = await sendState(p);
        ok(during.busy === "true" && !during.disabled && during.focused, `while sending: ${JSON.stringify(during)}`);
        await p.evaluate(AXE);
        const v = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ["violations"] })).violations.map((x) => x.id));
        ok(!v.length, `accessibility while sending: ${v}`);
        await p.clock.fastForward(16000);
        ok((await sendState(p)).status.startsWith("Still sending"), "no slow notice");
        ok(posts.length === 1, `${posts.length} messages sent`);
        await p.clock.fastForward(86000);
        const after = await sendState(p);
        ok(after.busy === null && after.button === f.button && after.status.includes("send it again"), `after the wait: ${JSON.stringify(after)}`);
        for (const [k, val] of Object.entries(f.fill)) ok((await p.inputValue(k)).endsWith(val), `${k} was lost`);
        ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "overflow");
        await p.evaluate(() => document.querySelector("form[data-lead-form]").requestSubmit());
        for (let i = 0; i < 50 && posts.length < 2; i++) await new Promise((done) => setTimeout(done, 100));
        ok(posts.length === 2, "couldn't send again after the wait");
        await p.context().close();
      });
    }

    await check(`${name}: rapid presses put one request on the network, five times over`, async () => {
      for (let round = 1; round <= 5; round++) {
        const p = await open(375);
        await p.goto(BASE + f.path);
        await p.waitForTimeout(300);
        await fillForm(p, f);
        sendMode = "slow-thanks";
        posts.length = 0;
        await p.evaluate(() => {
          const b = document.querySelector("form[data-lead-form] button[type=submit]");
          for (const ms of [0, 0, 100, 400, 900]) setTimeout(() => b.click(), ms);
        });
        const arrived = await p.waitForURL("**/thanks").then(() => true, () => false);
        ok(arrived, `round ${round}: no thank-you page after ${posts.length} requests, at ${p.url()}`);
        ok(posts.length === 1, `round ${round}: ${posts.length} requests`);
        await p.context().close();
      }
    });

    await check(`${name}: a failed send can be repeated, and coming back after a real one says so`, async () => {
      const p = await open(1280);
      await p.goto(BASE + f.path);
      await p.waitForTimeout(300);
      await fillForm(p, f);
      await failSend(p, () => p.locator("form[data-lead-form] button[type=submit]").click({ noWaitAfter: true }));
      await p.reload();
      await p.waitForFunction(() => /couldn.t confirm/.test(document.querySelector("[data-testid=send-status]").textContent));
      ok((await sendState(p)).busy === null, "the button stayed locked");
      await p.waitForFunction((k) => document.querySelector(k).value, Object.keys(f.fill).at(-1));
      for (const [k, val] of Object.entries(f.fill)) ok((await p.inputValue(k)).endsWith(val), `${k} was lost after a failed send`);
      if (f.path.startsWith("/contact")) ok((await p.inputValue("#package")) === "Custom AI consultation" && (await p.getByTestId("service-slug").inputValue()) === "custom-ai", "the chosen service was lost");
      await fillForm(p, f);
      sendMode = "thanks";
      posts.length = 0;
      await p.locator("form[data-lead-form] button[type=submit]").click();
      await p.waitForURL("**/thanks");
      await p.waitForFunction(() => JSON.parse(sessionStorage.getItem("cs-form-sent-v1")).confirmed);
      ok(posts.length === 1, `${posts.length} messages sent`);
      const note = await p.evaluate(() => sessionStorage.getItem("cs-form-sent-v1"));
      ok(!/test@|TEST|Held/.test(note), "the note holds typed text");
      await p.goto(BASE + f.path);
      await p.waitForFunction(() => document.querySelector("[data-testid=send-status]").textContent.startsWith("Your last message was sent"));
      await p.context().close();
    });
  }

  await check("text typed before the page's scripts arrive is kept, and so is a service picked by then", async () => {
    for (const f of [...FORMS, { ...FORMS[0], early: true }, { ...FORMS[0], path: "/contact", early: true }]) {
      const p = await open(375);
      await p.route("**/*.js", async (route) => {
        await new Promise((r) => setTimeout(r, 1500));
        await route.fallback();
      });
      const live = () => Object.keys(document.querySelector("form[data-lead-form]")).some((k) => k.startsWith("__reactProps"));
      await p.gotoEarly(BASE + f.path, { waitUntil: "commit" });
      await p.waitForSelector("form[data-lead-form] button[type=submit]");
      for (const [k, val] of Object.entries(f.fill)) await p.fill(k, val);
      if (f.early) await p.selectOption("#package", f.pick);
      ok(!(await p.evaluate(live)), `${f.path}: the page was live too soon to test this`);
      await p.waitForFunction(live);
      await p.waitForTimeout(400);
      for (const [k, val] of Object.entries(f.fill)) ok((await p.inputValue(k)) === val, `${f.path}: ${k} was wiped`);
      if (f.path.startsWith("/contact")) ok((await p.getByTestId("service-slug").inputValue()) === (f.early ? "custom-ai" : "fix"), `${f.path}: ${f.early ? "the early choice was lost" : "the link's service wasn't applied"}`);
      await p.context().close();
    }
  });

  await check("leaving while a send is under way, then coming back, keeps the text", async () => {
    for (const f of FORMS)
      for (const ms of [0, 150, 600]) {
        const p = await open(1280);
        await p.goto(BASE + f.path);
        await fillForm(p, f);
        sendMode = "slow-fail";
        await p.evaluate((wait) => {
          document.querySelector("form[data-lead-form]").requestSubmit();
          setTimeout(() => (location.href = "/about"), wait);
        }, ms);
        // Leaving cancels the send's own page load, which waitForURL would report as an error.
        for (let i = 0; i < 100 && new URL(p.url()).pathname !== "/about"; i++) await p.waitForTimeout(100);
        ok(new URL(p.url()).pathname === "/about", `${f.path} after ${ms} ms: never left the page`);
        await p.waitForLoadState();
        await p.goto(BASE + f.path);
        await p.waitForFunction(() => /couldn.t confirm/.test(document.querySelector("[data-testid=send-status]").textContent));
        ok((await sendState(p)).busy === null, `${f.path} after ${ms} ms: the button stayed locked`);
        for (const [k, val] of Object.entries(f.fill)) ok((await p.inputValue(k)).endsWith(val), `${f.path} after ${ms} ms: ${k} was lost`);
        if (f.pick) ok((await p.inputValue("#package")) === f.pick, `${f.path} after ${ms} ms: the chosen service was lost`);
        await p.context().close();
      }
  });

  await check("Back to a page kept exactly as it was mid-send: the button is unlocked and it says so", async () => {
    const p = await open(375);
    await p.goto(`${BASE}${FORMS[0].path}`);
    await p.waitForTimeout(300);
    await fillForm(p, FORMS[0]);
    sendMode = "hang";
    await p.evaluate(() => document.querySelector("form[data-lead-form]").requestSubmit());
    await p.waitForFunction(() => document.querySelector("[data-testid=send-status]").textContent.startsWith("Sending"));
    // Playwright turns off the browser's own back/forward cache, so this is the event that cache fires.
    await p.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })));
    await p.waitForFunction(() => /couldn.t confirm/.test(document.querySelector("[data-testid=send-status]").textContent));
    ok((await sendState(p)).busy === null && (await p.inputValue("#name")) === "TEST - QA", "still locked, or the text was lost");
    await p.context().close();
  });

  await check("after a failed send, a link to another service wins over the old choice", async () => {
    const p = await open(1280);
    await p.goto(`${BASE}/contact?service=fix`);
    await p.waitForTimeout(300);
    await fillForm(p, { fill: FORMS[0].fill });
    await failSend(p, () => p.evaluate(() => document.querySelector("form[data-lead-form]").requestSubmit()));
    await p.goto(`${BASE}/contact?service=custom-ai`);
    await p.waitForFunction(() => document.querySelector("#message").value === "Held locally");
    ok((await p.inputValue("#package")) === "Custom AI consultation" && (await p.getByTestId("service-slug").inputValue()) === "custom-ai", "the old service came back");
    await p.context().close();
  });

  await check("the form service shows a Host Error: the visitor stays here, keeps the text, and can email it instead", async () => {
    for (const width of [320, 1440]) {
      const p = await open(width);
      await p.goto(`${BASE}/contact?service=custom-ai`);
      for (const [k, v] of Object.entries({ ...person, "#message": "Notes & quotes, 50% done?" })) await p.fill(k, v);
      await p.selectOption("#trade", "HVAC");
      sendMode = "host-error";
      await p.locator("form[data-lead-form] button[type=submit]").click();
      const mail = p.getByTestId("email-instead");
      await mail.waitFor();
      const now = await sendState(p);
      ok(p.url() === `${BASE}/contact?service=custom-ai` && now.busy === null && /couldn.t confirm/.test(now.status), JSON.stringify(now));
      ok((await p.inputValue("#message")) === "Notes & quotes, 50% done?" && (await p.inputValue("#trade")) === "HVAC", "typed text was lost");
      const to = new URL(await mail.getAttribute("href"));
      const body = to.searchParams.get("body");
      ok(to.pathname === "capitalsitesottawa@gmail.com" && ["TEST - QA", "Test business", "test@example.com", "Notes & quotes, 50% done?", "HVAC"].every((x) => body.includes(x)), body);
      await p.evaluate(AXE);
      const v = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ["violations"] })).violations.map((x) => x.id));
      ok(!v.length && (await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)), `accessibility or overflow: ${v}`);
      await p.screenshot({ path: `${SHOTS}/form-failed-${width}.png` });
      sendMode = "thanks";
      posts.length = 0;
      await p.locator("form[data-lead-form] button[type=submit]").click();
      await p.waitForURL("**/thanks");
      ok(posts.length === 1, `${posts.length} sends on the second try`);
      await p.context().close();
    }
  });

  // Holds every answer until the test gives it.
  const heldAnswers = async (p) => {
    const answers = [];
    await p.route("https://formsubmit.co/**", async (route) => {
      const success = await new Promise((done) => answers.push(done));
      await route.fulfill({ status: 200, headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ success: String(success) }) }).catch(() => {});
    });
    return async (n) => {
      for (let i = 0; i < 50 && answers.length <= n; i++) await new Promise((done) => setTimeout(done, 100));
      ok(answers.length === n + 1, `${answers.length} sends, not ${n + 1}`);
      return answers[n];
    };
  };

  await check("a very late confirmation still reaches the thank-you page, even after the visitor sent it again", async () => {
    for (const again of [false, true]) {
      const p = await open(375);
      await p.clock.install();
      await p.goto(`${BASE}/contact?service=fix`);
      await fillForm(p, { fill: FORMS[0].fill });
      const answer = await heldAnswers(p);
      const button = p.locator("form[data-lead-form] button[type=submit]");
      await button.click();
      const first = await answer(0);
      await p.clock.fastForward(101000);
      await p.getByTestId("email-instead").waitFor();
      await p.fill("#message", "Edited afterwards");
      await p.waitForFunction(() => decodeURIComponent(document.querySelector("[data-testid=email-instead]").href).includes("Edited afterwards"));
      if (again) {
        await button.click();
        await answer(1);
      }
      first(true);
      await p.waitForURL("**/thanks");
      await p.context().close();
    }
  });

  await check("a send that finishes after the visitor moved on doesn't move them, and the form knows it was sent", async () => {
    const p = await open(1280);
    await p.goto(`${BASE}/contact?service=fix`);
    await fillForm(p, { fill: FORMS[0].fill });
    const answer = await heldAnswers(p);
    await p.locator("form[data-lead-form] button[type=submit]").click();
    const first = await answer(0);
    await p.evaluate(() => window.next.router.push("/about"));
    await p.waitForURL("**/about");
    await p.evaluate(() => window.next.router.push("/contact?service=fix"));
    await p.waitForURL("**/contact?service=fix");
    await p.waitForFunction(() => /couldn.t confirm/.test(document.querySelector("[data-testid=send-status]")?.textContent));
    first(true);
    await p.waitForFunction(() => document.querySelector("[data-testid=send-status]").textContent.startsWith("Your last message was sent"));
    ok(p.url().endsWith("/contact?service=fix"), "the visitor was moved");
    await p.context().close();
  });

  await check("without JavaScript the form still posts straight to the form service", async () => {
    const p = await open(375, 900, { javaScriptEnabled: false });
    await p.gotoEarly(`${BASE}/contact`);
    for (const [k, v] of Object.entries(person)) await p.locator(k).fill(v);
    await p.locator("#package").selectOption("Website Fix");
    sendMode = "thanks";
    posts.length = 0;
    await p.locator("form[data-lead-form] button[type=submit]").click();
    for (let i = 0; i < 50 && !posts.length; i++) await new Promise((done) => setTimeout(done, 100));
    ok(posts.length === 1 && paths.at(-1) === "/capitalsitesottawa@gmail.com" && posts[0].message === "Held locally" && posts[0]._next === "https://www.capitalsites.ca/thanks", `${paths.at(-1)} ${JSON.stringify(posts)}`);
    await p.context().close();
  });

  await check("offline: nothing is sent, the text stays, and it sends once the connection is back", async () => {
    const p = await open(375);
    await p.goto(`${BASE}/contact?service=fix`);
    await p.waitForTimeout(300);
    await fillForm(p, { fill: FORMS[0].fill });
    await p.evaluate(() => Object.defineProperty(navigator, "onLine", { value: false, configurable: true }));
    posts.length = 0;
    sendMode = "held";
    await p.getByRole("button", { name: "Send message" }).click();
    ok((await sendState(p)).status.includes("nothing was sent") && !posts.length, "sent while offline");
    ok((await p.inputValue("#message")) === "Held locally", "typed text was lost");
    await p.evaluate(() => Object.defineProperty(navigator, "onLine", { value: true, configurable: true }));
    await p.getByRole("button", { name: "Send message" }).click();
    await p.getByTestId("email-instead").waitFor();
    ok(posts.length === 1, "didn't send afterwards");
    await p.context().close();
  });

  await check("the About page shows exactly the photo, background and booking link that founder.json holds", async () => {
    await page.goto(`${BASE}/about`);
    const main = page.locator("main");
    const text = await main.innerText();
    for (const b of founder.background) ok(text.includes(b), "a background paragraph is missing");
    ok((await main.locator("img").count()) === (founder.photo ? 1 : 0), "wrong number of pictures");
    if (founder.photo) {
      const img = main.locator("img");
      await img.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector("main img").naturalWidth > 0);
      ok((await img.getAttribute("alt")) === founder.photo.alt, "wrong photo description");
    }
    const booking = main.locator('a[href*="calendly"]');
    ok((await booking.count()) === (founder.booking ? 1 : 0), "wrong number of booking links");
    if (founder.booking) {
      ok((await booking.getAttribute("href")) === founder.booking.url && (await booking.innerText()) === founder.booking.label, "wrong booking link");
      ok((await booking.getAttribute("rel")).includes("noopener"), "booking link opens unsafely");
    }
  });

  await check("prices appear only on Home, How it works, Contact and Websites, and no page takes a payment", async () => {
    for (const r of routes) {
      await page.goto(BASE + r);
      const main = page.locator("main");
      if (/^\/(services|about|privacy)$/.test(r)) ok(!/\$\d/.test(await main.innerText()), `${r} shows a price`);
      ok(!(await main.locator('a[href*="stripe"], a[href*="paypal"]').count()), `${r} links to a payment`);
    }
  });

  await check("withdrawn offers stay withdrawn, and old links still work", async () => {
    // The form applies the link's service just after the page loads.
    const preset = async (service, want, message) => {
      await page.goto(`${BASE}/contact?service=${service}`);
      await page.waitForFunction((v) => document.querySelector("#package").value === v, want, { timeout: 5000 }).catch(() => ok(false, message));
    };
    await preset("ai-assistant", "Not sure yet", "old AI Assistant Setup link");
    await preset("ai-workforce", "Custom AI consultation", "old AI Workforce link");
    await preset("integration", "Software Integration (discovery enquiry)", "old Software Integration link");
    await preset("booking", "Online Booking (setups from December 23)", "booking value changed");
    for (const [service, want] of [["premium", "Premium Website"], ["care", "Digital Care (waitlist)"], ["estimate-requests", "Estimate Request Setup (pilot application)"], ["quote-follow-up", "Quote Follow-up (pilot application)"], ["integration", "Software Integration (discovery enquiry)"], ["booking", "Online Booking (setups from December 23)"]]) {
      await preset(service, want, `old ${service} link`);
      const info = await page.locator("#service-info").innerText();
      ok(/no longer offered to new customers/.test(info) && /quote still stands/.test(info) && !/\$/.test(info), `${service}: ${info}`);
      ok(!/December 23/.test(await page.locator("main").innerText()), "the old booking date is visible");
    }
  });

  await check("the Website Plan states its commitment, cancelling and ownership terms", async () => {
    await page.goto(`${BASE}/websites`);
    const text = (await page.locator("#website-plan").innerText()).replace(/\s+/g, " ");
    for (const t of ["12 months.", "$1,188", "with 30 days notice, and we'll help you move your site wherever you want", "Cancelling during the first 12 months: terms confirmed", "yours once your first 12 months are paid"]) ok(text.includes(t), `missing: ${t}`);
  });

  await check("on a first visit the analytics box waits for a scroll on Home, and loads nothing before a yes", async () => {
    // The box shows only on the live address, so that address is served from this build here. Nothing goes out.
    const p = await open(390, 664);
    const live = "https://www.capitalsites.ca";
    await p.context().route(`${live}/**`, async (route) => {
      const u = new URL(route.request().url());
      const r = await page.request.get(BASE + u.pathname + u.search);
      await route.fulfill({ status: r.status(), headers: { "content-type": r.headers()["content-type"] || "text/plain" }, body: await r.body() });
    });
    const box = p.getByRole("region", { name: "Analytics choice" });
    await p.goto(live);
    await p.waitForTimeout(1200);
    ok(!(await box.count()), "the box covers the first screen");
    await p.evaluate(() => window.scrollTo(0, 400));
    await box.waitFor({ timeout: 5000 });
    // On a phone: a slim bar, and both answers the same size and big enough to tap.
    for (const width of [320, 390]) {
      await p.setViewportSize({ width, height: 664 });
      const [bar, yes, no] = await Promise.all([box, box.getByRole("button", { name: "Allow", exact: true }), box.getByRole("button", { name: "Don't allow" })].map((x) => x.boundingBox()));
      ok(bar.height <= (width < 360 ? 112 : 76) && yes.height >= 44 && yes.width === no.width && yes.height === no.height && yes.y === no.y && bar.x >= 0 && bar.x + bar.width <= width, JSON.stringify({ width, bar, yes, no }));
      await p.screenshot({ path: `${SHOTS}/cookie-bar-${width}.png` });
    }
    ok(!(await p.locator('script[src*="googletagmanager"]').count()), "Google was loaded before a yes");
    await box.getByRole("button", { name: "Don't allow" }).click();
    ok(!(await box.count()), "the box stayed after a no");
    await p.goto(`${live}/about`);
    await p.waitForTimeout(600);
    ok(!(await box.count()), "the no was forgotten");
    await p.context().close();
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

  for (const [w, h, name] of [[1440, 900, "desktop"], [820, 1180, "tablet"], [390, 844, "mobile"]]) {
    const p = await open(w, h, { reducedMotion: "reduce" });
    for (const r of [...routes, "/contact?service=custom-ai", "/thanks"]) {
      await p.goto(BASE + r);
      await p.waitForFunction(() => [...document.images].every((i) => i.naturalWidth > 0));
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
